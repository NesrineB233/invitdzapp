export type EventCategory =
  | 'wedding'
  | 'housewarming'
  | 'shower'
  | 'birthday'
  | 'birth'
  | 'engagement'
  | 'graduation'
  | 'ramadan'
  | 'traditional';

export type FoilFinish = 'gold' | 'rose-gold' | 'silver' | 'matte-black';

export type FontPairing = 'cormorant' | 'didot' | 'modern';

export interface EventScheduleItem {
  time: string;
  title: string;
  location?: string;
  description?: string;
}

export interface StoryItem {
  date: string;
  title: string;
  description: string;
  image?: string;
}

export interface GalleryItem {
  src: string;
  caption: string;
}

export interface WishItem {
  id: string;
  name: string;
  tag: string;
  text: string;
  likes: number;
}

export interface PheraItem {
  step: number;
  title: string;
  desc: string;
  sanskrit?: string;
}

export interface InvitationData {
  id: string;
  title: string;
  subtitle: string;
  hosts: string;
  category: EventCategory;
  categoryTag: string; // "Classique", "Algérien", "Romantique", "Moderne", "Royal", etc.
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  venueName: string;
  venueAddress: string;
  venueCity: string;
  message: string;
  dressCode: string;
  dressCodeColors: string[];
  foilFinish: FoilFinish;
  fontPairing: FontPairing;
  envelopeColor: string;
  sealColor: string;
  sealMonogram: string;
  imageUrl?: string;
  schedule: EventScheduleItem[];
  enableRsvp: boolean;
  enableCountdown: boolean;
  enableMusic: boolean;
  musicUrl?: string;
  musicTitle?: string;
  musicSource?: 'preset' | 'upload' | 'url';
  enableGiftRegistry: boolean;
  giftRegistryUrl?: string;
  enableDressCode: boolean;
  pageCount?: number;
  features?: string[];
  isFavorite?: boolean;
  // Rich extensions from user templates
  story?: StoryItem[];
  gallery?: GalleryItem[];
  wishes?: WishItem[];
  pherases?: PheraItem[];
  themePreset?: 'champagne' | 'rose' | 'emerald' | 'midnight';
  hasCardFlip?: boolean;
  hasFallingPetals?: boolean;
  hasCube3D?: boolean;
  age?: number | string;
}

export interface GuestResponse {
  id: string;
  name: string;
  email: string;
  status: 'confirmed' | 'declined' | 'pending';
  guestsCount: number;
  dietaryPreference: 'standard' | 'vegetarian' | 'halal' | 'vegan' | 'gluten_free';
  dietaryDetails?: string;
  note?: string;
  respondedAt?: string;
  ticketCode?: string;
  tableNumber?: string;
}
