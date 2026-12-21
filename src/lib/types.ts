export interface Keepsake {
  id: number;
  tag: string;
  text: string;
}

export interface CapsuleContent {
  partnerName: string;
  toName?: string;
  fromName?: string;
  heroPhotoCaption?: string;
  mini1Caption?: string;
  mini2Caption?: string;
  birthDateISO: string;
  anniversaryISO: string;
  letterTitle: string;
  letterParagraphs: string[];
  letterSignature: string;
  homeAppUrl: string;
  keepsakes: Keepsake[];
}

export type PhotoSlot = "hero" | "mini1" | "mini2";

export interface DecryptedPhotos {
  hero: string | null;
  mini1: string | null;
  mini2: string | null;
}

export interface EncryptedPayload {
  salt: string;
  iv: string;
  data: string;
}
