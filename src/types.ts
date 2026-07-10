export interface Sticker {
  id: string;
  name: string; // e.g. 'rose', 'heart-sketch', 'sparkles', 'stamp-kiss', 'retro-camera', 'cat-doodle'
  x: number; // percentage from left (0 to 100)
  y: number; // percentage from top (0 to 100)
  rotation: number; // degrees
  scale: number; // multiplier
}

export type PaperThemeId =
  | 'parchment'
  | 'vintage-typewriter'
  | 'lined-notebook'
  | 'grid-sketch'
  | 'cosmic-sky'
  | 'pastel-pink'
  | 'sage-forest'
  | 'midnight-blue';

export type FontStyleId =
  | 'serif-elegant'
  | 'cursive-sweet'
  | 'typewriter-retro'
  | 'handwriting-cozy'
  | 'sans-modern';

export type EnvelopeColorId =
  | 'blush-pink'
  | 'sage-green'
  | 'cream-beige'
  | 'royal-burgundy'
  | 'midnight-navy'
  | 'charcoal-black';

export type StampId =
  | 'cupid-arrow'
  | 'vintage-rose'
  | 'cassette-tape'
  | 'double-hearts'
  | 'cozy-cat'
  | 'wax-logo';

export type WaxSealDesignId =
  | 'heart-carving'
  | 'tree-of-life'
  | 'compass-star'
  | 'cat-paw'
  | 'crescent-moon';

export type MusicTrackId =
  | 'silence'
  | 'lofi-rain'
  | 'acoustic-guitar'
  | 'vintage-piano'
  | 'dreamy-synthwave'
  | 'forest-brook';

export interface DigitalLetter {
  id: string;
  to: string;
  from: string;
  date: string;
  content: string;
  fontStyle: FontStyleId;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  align: 'left' | 'center' | 'right';
  paperTheme: PaperThemeId;
  envelopeColor: EnvelopeColorId;
  stamp: StampId;
  waxSeal: WaxSealDesignId;
  waxColor: string; // hex
  musicTrack: MusicTrackId;
  stickers: Sticker[];
  createdAt?: string;
}

export interface PinterestPin {
  id: string;
  title: string;
  description: string;
  author: string;
  likes: number;
  letterData: Partial<DigitalLetter>;
  imageUrl: string; // visual card simulation representing the vibe
  vibe: string; // Category like Romantic, Cozy, Vintage, Cosmic
}
