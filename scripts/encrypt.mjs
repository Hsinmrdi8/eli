import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const PBKDF2_ITERATIONS = 150_000;
const SALT_BYTES = 16;
const IV_BYTES = 12;
const KEY_BYTES = 32;
const PHOTO_SLOTS = ["hero", "mini1", "mini2"];
const PHOTO_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

function parseArgs(argv) {
  const args = argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--pass" && args[i + 1]) {
      return args[i + 1];
    }
    if (args[i].startsWith("--pass=")) {
      return args[i].slice("--pass=".length);
    }
  }
  return null;
}

function readEnvLocalPassphrase(rootDir) {
  const envPath = path.join(rootDir, ".env.local");
  if (!fs.existsSync(envPath)) return null;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    if (key !== "GIFT_PASSPHRASE") continue;
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    return value;
  }
  return null;
}

function normalizePassphrase(passphrase) {
  return passphrase
    .trim()
    .toLowerCase()
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u064A\u0649\u06D2]/g, "ی")
    .replace(/\u0643/g, "ک");
}

function resolvePassphrase(rootDir) {
  const cliPass = parseArgs(process.argv);
  const rawPass =
    cliPass ?? process.env.GIFT_PASSPHRASE ?? readEnvLocalPassphrase(rootDir);

  if (!rawPass || !rawPass.trim()) {
    console.error(
      "Error: Missing passphrase. Set GIFT_PASSPHRASE in .env.local or pass --pass \"...\""
    );
    process.exit(1);
  }

  return normalizePassphrase(rawPass);
}

function deriveKey(passphrase, salt) {
  return crypto.pbkdf2Sync(
    Buffer.from(passphrase, "utf8"),
    salt,
    PBKDF2_ITERATIONS,
    KEY_BYTES,
    "sha256"
  );
}

function encryptBuffer(plaintextBuffer, passphrase) {
  const salt = crypto.randomBytes(SALT_BYTES);
  const iv = crypto.randomBytes(IV_BYTES);
  const key = deriveKey(passphrase, salt);

  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([
    cipher.update(plaintextBuffer),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  // Web Crypto API expects authTag (16B) appended to the end of ciphertext
  const combined = Buffer.concat([ciphertext, authTag]);

  return { salt, iv, combined };
}

function findPhotoFile(photosDir, slot) {
  if (!fs.existsSync(photosDir)) return null;
  const entries = fs.readdirSync(photosDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    const base = path.basename(entry.name, path.extname(entry.name)).toLowerCase();
    if (base === slot && PHOTO_EXTENSIONS.includes(ext)) {
      return path.join(photosDir, entry.name);
    }
  }
  return null;
}

function main() {
  const rootDir = process.cwd();
  const passphrase = resolvePassphrase(rootDir);

  const rawDir = path.join(rootDir, "raw");
  const photosDir = path.join(rawDir, "photos");
  const outDir = path.join(rootDir, "public", "data");
  const contentPath = path.join(rawDir, "content.json");
  const voicePath = path.join(rawDir, "voice.mp3");

  if (!fs.existsSync(contentPath)) {
    console.error(`Error: Missing ${contentPath}`);
    process.exit(1);
  }

  // Validate JSON before encrypting
  const contentRaw = fs.readFileSync(contentPath, "utf8");
  JSON.parse(contentRaw);

  fs.mkdirSync(outDir, { recursive: true });

  // 1. Encrypt content.json -> public/data/content.enc
  const contentEnc = encryptBuffer(Buffer.from(contentRaw, "utf8"), passphrase);
  const contentPayload = {
    salt: contentEnc.salt.toString("base64"),
    iv: contentEnc.iv.toString("base64"),
    data: contentEnc.combined.toString("base64"),
  };
  const contentOutPath = path.join(outDir, "content.enc");
  fs.writeFileSync(
    contentOutPath,
    JSON.stringify(contentPayload, null, 2),
    "utf8"
  );
  console.log(`Encrypted content -> ${path.relative(rootDir, contentOutPath)}`);

  // 2. Encrypt optional voice.mp3 -> public/data/voice.enc
  const voiceOutPath = path.join(outDir, "voice.enc");
  if (fs.existsSync(voicePath)) {
    const voiceRaw = fs.readFileSync(voicePath);
    const voiceEnc = encryptBuffer(voiceRaw, passphrase);
    const binaryPayload = Buffer.concat([
      voiceEnc.salt,
      voiceEnc.iv,
      voiceEnc.combined,
    ]);
    fs.writeFileSync(voiceOutPath, binaryPayload);
    console.log(`Encrypted voice   -> ${path.relative(rootDir, voiceOutPath)}`);
  } else {
    if (fs.existsSync(voiceOutPath)) {
      fs.unlinkSync(voiceOutPath);
    }
    console.log("No raw/voice.mp3 found — skipped voice encryption.");
  }

  // 3. Encrypt optional photos -> public/data/photo-{hero,mini1,mini2}.enc
  for (const slot of PHOTO_SLOTS) {
    const photoPath = findPhotoFile(photosDir, slot);
    const photoOutPath = path.join(outDir, `photo-${slot}.enc`);

    if (photoPath) {
      const photoRaw = fs.readFileSync(photoPath);
      const photoEnc = encryptBuffer(photoRaw, passphrase);
      const binaryPayload = Buffer.concat([
        photoEnc.salt,
        photoEnc.iv,
        photoEnc.combined,
      ]);
      fs.writeFileSync(photoOutPath, binaryPayload);
      console.log(
        `Encrypted photo   -> ${path.relative(rootDir, photoOutPath)} (${path.basename(photoPath)})`
      );
    } else {
      if (fs.existsSync(photoOutPath)) {
        fs.unlinkSync(photoOutPath);
      }
      console.log(`No raw/photos/${slot}.{jpg,jpeg,png,webp} found — skipped.`);
    }
  }
}

main();
