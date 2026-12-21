import type {
  CapsuleContent,
  DecryptedPhotos,
  EncryptedPayload,
  PhotoSlot,
} from "./types";

const PBKDF2_ITERATIONS = 150_000;
const SALT_BYTES = 16;
const IV_BYTES = 12;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function normalizePassphrase(passphrase: string): string {
  return passphrase
    .trim()
    .toLowerCase()
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u064A\u0649\u06D2]/g, "ی")
    .replace(/\u0643/g, "ک");
}

function base64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toArrayBuffer(view: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(view.byteLength);
  copy.set(view);
  return copy.buffer;
}

async function deriveAesKey(
  passphrase: string,
  salt: Uint8Array
): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const normalized = normalizePassphrase(passphrase);
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    encoder.encode(normalized),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  return window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: toArrayBuffer(salt),
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
}

async function decryptBytes(
  ciphertextWithTag: Uint8Array,
  salt: Uint8Array,
  iv: Uint8Array,
  passphrase: string
): Promise<ArrayBuffer> {
  const key = await deriveAesKey(passphrase, salt);
  return window.crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: toArrayBuffer(iv),
    },
    key,
    toArrayBuffer(ciphertextWithTag)
  );
}

async function fetchAndDecryptBinary(
  url: string,
  passphrase: string
): Promise<ArrayBuffer | null> {
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      return null;
    }

    const buffer = await response.arrayBuffer();
    if (buffer.byteLength <= SALT_BYTES + IV_BYTES) {
      return null;
    }

    const bytes = new Uint8Array(buffer);
    const salt = bytes.slice(0, SALT_BYTES);
    const iv = bytes.slice(SALT_BYTES, SALT_BYTES + IV_BYTES);
    const ciphertextWithTag = bytes.slice(SALT_BYTES + IV_BYTES);

    return await decryptBytes(ciphertextWithTag, salt, iv, passphrase);
  } catch {
    return null;
  }
}

function sniffImageMime(buffer: ArrayBuffer): string {
  const header = new Uint8Array(buffer, 0, Math.min(12, buffer.byteLength));
  if (header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47) {
    return "image/png";
  }
  if (
    header[0] === 0x52 &&
    header[1] === 0x49 &&
    header[2] === 0x46 &&
    header[3] === 0x46 &&
    header[8] === 0x57 &&
    header[9] === 0x45 &&
    header[10] === 0x42 &&
    header[11] === 0x50
  ) {
    return "image/webp";
  }
  return "image/jpeg";
}

export async function decryptCapsuleContent(
  passphrase: string
): Promise<CapsuleContent> {
  const response = await fetch(`${basePath}/data/content.enc`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Could not load encrypted capsule content.");
  }

  const payload = (await response.json()) as EncryptedPayload;
  const salt = base64ToUint8Array(payload.salt);
  const iv = base64ToUint8Array(payload.iv);
  const ciphertextWithTag = base64ToUint8Array(payload.data);

  const decryptedBuffer = await decryptBytes(
    ciphertextWithTag,
    salt,
    iv,
    passphrase
  );

  const jsonText = new TextDecoder().decode(decryptedBuffer);
  return JSON.parse(jsonText) as CapsuleContent;
}

export async function decryptVoiceNote(
  passphrase: string
): Promise<string | null> {
  const decryptedBuffer = await fetchAndDecryptBinary(
    `${basePath}/data/voice.enc`,
    passphrase
  );
  if (!decryptedBuffer) return null;

  const blob = new Blob([decryptedBuffer], { type: "audio/mpeg" });
  return URL.createObjectURL(blob);
}

export async function decryptPhoto(
  slot: PhotoSlot,
  passphrase: string
): Promise<string | null> {
  const decryptedBuffer = await fetchAndDecryptBinary(
    `${basePath}/data/photo-${slot}.enc`,
    passphrase
  );
  if (!decryptedBuffer) return null;

  const mime = sniffImageMime(decryptedBuffer);
  const blob = new Blob([decryptedBuffer], { type: mime });
  return URL.createObjectURL(blob);
}

export async function decryptAllPhotos(
  passphrase: string
): Promise<DecryptedPhotos> {
  const [hero, mini1, mini2] = await Promise.all([
    decryptPhoto("hero", passphrase),
    decryptPhoto("mini1", passphrase),
    decryptPhoto("mini2", passphrase),
  ]);

  return { hero, mini1, mini2 };
}
