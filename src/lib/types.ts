export interface Keepsake {
  id: number;
  tag: string;
  text: string;
}

export interface JourneyStep {
  badge: string;
  title: string;
  body: string;
  buttonLabel?: string;
  isEnvelopeTrigger?: boolean;
}

export interface BridgeContent {
  eyebrow: string;
  title: string;
  note: string;
  buttonLabel: string;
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
  journeySteps?: JourneyStep[];
  bridge?: BridgeContent;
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
