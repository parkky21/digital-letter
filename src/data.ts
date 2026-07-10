import {
  PaperThemeId,
  FontStyleId,
  EnvelopeColorId,
  StampId,
  WaxSealDesignId,
  MusicTrackId,
  PinterestPin,
  Sticker
} from "./types";

export interface PaperThemeConfig {
  id: PaperThemeId;
  name: string;
  containerClass: string;
  bodyClass: string;
  stickerBgClass: string;
  description: string;
}

export interface FontStyleConfig {
  id: FontStyleId;
  name: string;
  fontClass: string;
  style: string;
}

export interface EnvelopeColorConfig {
  id: EnvelopeColorId;
  name: string;
  bgHex: string;
  bgClass: string;
  flapClass: string;
  shadowClass: string;
}

export interface StampConfig {
  id: StampId;
  name: string;
  emoji: string;
  svgName: string;
}

export interface WaxSealConfig {
  id: WaxSealDesignId;
  name: string;
  emoji: string;
  description: string;
}

export interface MusicTrackConfig {
  id: MusicTrackId;
  name: string;
  description: string;
  url: string; // fallback streaming asset url
  notes: number[]; // frequency sequence for Web Audio API custom synthesizer!
}

// 1. Paper Themes Mapping
export const PAPER_THEMES: PaperThemeConfig[] = [
  {
    id: 'parchment',
    name: 'Antique Parchment',
    containerClass: 'bg-[#FAF3E0] border-[#E8DCC4] shadow-md relative overflow-hidden',
    bodyClass: 'text-[#3E2723]',
    stickerBgClass: 'bg-amber-900/5',
    description: 'A warm, classical organic texture with rich history.'
  },
  {
    id: 'vintage-typewriter',
    name: 'Retro Typewriter Card',
    containerClass: 'bg-[#F9F7F5] border-[#E2DFDC] shadow-md border-t-8 border-t-stone-400',
    bodyClass: 'text-stone-800 font-mono',
    stickerBgClass: 'bg-stone-500/5',
    description: 'Crisp mechanical feel of raw typewriter cardstock.'
  },
  {
    id: 'lined-notebook',
    name: 'Sweet Lined Notebook',
    containerClass: 'bg-white border-slate-200 shadow-md bg-[linear-gradient(#f0f4f8_1px,transparent_1px)] bg-[size:100%_2.5rem] relative',
    bodyClass: 'text-[#1E293B]',
    stickerBgClass: 'bg-sky-500/5',
    description: 'Classic classroom style with blue ruling lines.'
  },
  {
    id: 'grid-sketch',
    name: 'Doodle Grid Paper',
    containerClass: 'bg-slate-50 border-slate-200 shadow-md bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]',
    bodyClass: 'text-slate-800',
    stickerBgClass: 'bg-slate-400/10',
    description: 'Engineered draftsman style perfect for cozy doodles.'
  },
  {
    id: 'cosmic-sky',
    name: 'Midnight Celestial',
    containerClass: 'bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#1E1B4B] border-indigo-500/20 shadow-lg text-indigo-50',
    bodyClass: 'text-indigo-100',
    stickerBgClass: 'bg-indigo-400/5',
    description: 'An immersive outer space canvas sprinkled with stars.'
  },
  {
    id: 'pastel-pink',
    name: 'Pressed Sweetheart',
    containerClass: 'bg-[#FFF0F3] border-[#FFE4E6] shadow-md border-l-4 border-l-rose-300',
    bodyClass: 'text-rose-900',
    stickerBgClass: 'bg-rose-500/5',
    description: 'A delicate pastel rose theme for romantic expressions.'
  },
  {
    id: 'sage-forest',
    name: 'Calm Sage Herbarium',
    containerClass: 'bg-[#F2F6F3] border-[#E3ECE6] shadow-md border-r-4 border-r-emerald-300',
    bodyClass: 'text-emerald-950',
    stickerBgClass: 'bg-emerald-800/5',
    description: 'A peaceful, herbal green aesthetic for clean thoughts.'
  },
  {
    id: 'midnight-blue',
    name: 'Velvet Midnight',
    containerClass: 'bg-gradient-to-b from-[#0F172A] to-[#1E293B] border-slate-700 shadow-lg text-slate-100',
    bodyClass: 'text-slate-200',
    stickerBgClass: 'bg-slate-500/10',
    description: 'A rich twilight navy for cozy, secret letters.'
  }
];

// 2. Font Style Mapping
export const FONT_STYLES: FontStyleConfig[] = [
  {
    id: 'serif-elegant',
    name: 'Elegant Serif',
    fontClass: 'font-serif tracking-tight font-medium',
    style: 'font-family: Georgia, Cambria, "Times New Roman", Times, serif;'
  },
  {
    id: 'cursive-sweet',
    name: 'Sweet Cursive',
    fontClass: 'font-sans font-normal leading-relaxed italic select-none',
    style: 'font-family: "Playpen Sans", cursive, "Comic Sans MS", cursive, sans-serif;'
  },
  {
    id: 'typewriter-retro',
    name: 'Retro Typewriter',
    fontClass: 'font-mono tracking-normal leading-relaxed uppercase font-medium',
    style: 'font-family: "Courier New", Courier, monospace;'
  },
  {
    id: 'handwriting-cozy',
    name: 'Cozy Handwriting',
    fontClass: 'font-sans tracking-wide italic leading-normal opacity-90',
    style: 'font-family: "Kalam", cursive, "Lucida Handwriting", cursive, sans-serif;'
  },
  {
    id: 'sans-modern',
    name: 'Swiss Minimalist',
    fontClass: 'font-sans tracking-tight font-light text-sm uppercase',
    style: 'font-family: system-ui, -apple-system, sans-serif;'
  }
];

// 3. Envelope Color Configs
export const ENVELOPE_COLORS: EnvelopeColorConfig[] = [
  {
    id: 'blush-pink',
    name: 'Blush Pink',
    bgHex: '#FECDD3',
    bgClass: 'bg-[#F4CED4]',
    flapClass: 'bg-[#E3AFB6]',
    shadowClass: 'shadow-pink-900/10'
  },
  {
    id: 'sage-green',
    name: 'Sage Herb',
    bgHex: '#A7F3D0',
    bgClass: 'bg-[#B4D6C4]',
    flapClass: 'bg-[#98BEA9]',
    shadowClass: 'shadow-emerald-950/10'
  },
  {
    id: 'cream-beige',
    name: 'Ivory Cream',
    bgHex: '#FEF3C7',
    bgClass: 'bg-[#EDE4CD]',
    flapClass: 'bg-[#D6C7A9]',
    shadowClass: 'shadow-amber-950/10'
  },
  {
    id: 'royal-burgundy',
    name: 'Royal Burgundy',
    bgHex: '#9D174D',
    bgClass: 'bg-[#6F1D32]',
    flapClass: 'bg-[#551221]',
    shadowClass: 'shadow-rose-950/20'
  },
  {
    id: 'midnight-navy',
    name: 'Midnight Star',
    bgHex: '#1E1B4B',
    bgClass: 'bg-[#1E2749]',
    flapClass: 'bg-[#141A33]',
    shadowClass: 'shadow-indigo-950/35'
  },
  {
    id: 'charcoal-black',
    name: 'Obsidian Velvet',
    bgHex: '#1F2937',
    bgClass: 'bg-[#2E313D]',
    flapClass: 'bg-[#1E2028]',
    shadowClass: 'shadow-black/40'
  }
];

// 4. Stamps Configuration
export const STAMPS: StampConfig[] = [
  { id: 'cupid-arrow', name: 'Cupid Arrow', emoji: '🏹', svgName: 'HeartHandshake' },
  { id: 'vintage-rose', name: 'Vintage Rose', emoji: '🌹', svgName: 'Flower2' },
  { id: 'cassette-tape', name: 'Our Mixtape', emoji: '📼', svgName: 'Music' },
  { id: 'double-hearts', name: 'Twin Hearts', emoji: '💞', svgName: 'Heart' },
  { id: 'cozy-cat', name: 'Warm Cat', emoji: '🐈', svgName: 'Smile' },
  { id: 'wax-logo', name: 'Aura Moon', emoji: '🌙', svgName: 'Moon' }
];

// 5. Wax Seal Configuration
export const WAX_SEALS: WaxSealConfig[] = [
  { id: 'heart-carving', name: 'Heart Carving', emoji: '♥️', description: 'Classic representation of pure devotion' },
  { id: 'tree-of-life', name: 'Tree of Life', emoji: '🌳', description: 'Strength, growth, and deep roots together' },
  { id: 'compass-star', name: 'Compass Star', emoji: '🧭', description: 'You will always be my absolute direction' },
  { id: 'cat-paw', name: 'Kitten Paw', emoji: '🐾', description: 'Playful, cute, and delightfully soft' },
  { id: 'crescent-moon', name: 'Aura Crescent', emoji: '🌙', description: 'I love you to the moon and beyond' }
];

// 6. Music Track Configurations
// Synthesizer note frequency presets to play a sweet procedurally-generated retro chime tune
export const MUSIC_TRACKS: MusicTrackConfig[] = [
  {
    id: 'silence',
    name: 'Silent Reflection',
    description: 'No background track, just raw paper rustles.',
    url: '',
    notes: []
  },
  {
    id: 'lofi-rain',
    name: 'Midnight Rain Chimes',
    description: 'A cozy minor scale melody reminding of lofi rain drops.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Backup stream
    notes: [261.63, 311.13, 392.00, 466.16, 523.25, 466.16, 392.00, 311.13] // C Eb G Bb C5 Bb G Eb
  },
  {
    id: 'acoustic-guitar',
    name: 'Sunbeam Folk Acoustic',
    description: 'Warm, sunny acoustic arpeggio synthesis.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    notes: [293.66, 369.99, 440.00, 587.33, 440.00, 369.99, 293.66, 440.00] // D F# A D5 A F# D A
  },
  {
    id: 'vintage-piano',
    name: 'Nostalgic Jazz Piano',
    description: 'Intimate major-7th jazz chords rolling softly.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    notes: [349.23, 440.00, 523.25, 659.25, 523.25, 440.00, 349.23, 523.25] // F A C E C A F C
  },
  {
    id: 'dreamy-synthwave',
    name: 'Cosmic Dream Synth',
    description: 'Lush cyberpunk space synthesizer sequence.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    notes: [220.00, 329.63, 440.00, 493.88, 523.25, 493.88, 440.00, 329.63] // A E A B C B A E
  },
  {
    id: 'forest-brook',
    name: 'Whispering Brook',
    description: 'Playful pentatonic breeze synthesis.',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    notes: [329.63, 392.00, 440.00, 587.33, 659.25, 587.33, 440.00, 392.00] // E G A D E5 D A G
  }
];

// 7. Sticker Presets
export const STICKER_PRESETS = [
  { name: 'Red Rose', emoji: '🌹' },
  { name: 'Red Heart', emoji: '❤️' },
  { name: 'Gold Sparkles', emoji: '✨' },
  { name: 'Daisy Bud', emoji: '🌼' },
  { name: 'Kiss Stamp', emoji: '💋' },
  { name: 'Sweet Letter', emoji: '✉️' },
  { name: 'Cassette Tape', emoji: '📼' },
  { name: 'Pink Cup', emoji: '☕' },
  { name: 'Little Teddy', emoji: '🧸' },
  { name: 'Bright Star', emoji: '⭐' },
  { name: 'Happy Kitten', emoji: '🐈' },
  { name: 'Lavender Sprig', emoji: '🌾' },
  { name: 'Vintage Stamp', emoji: '🏷️' },
  { name: 'Doodle Arrow', emoji: '💘' }
];

// 8. Pinterest Seed Templates
export const SEED_PINS: PinterestPin[] = [
  {
    id: 'pin-vintage-cafe',
    title: 'Vintage Parisian Espresso',
    description: 'An antique typewriter letter smelling of coffee and rain, sealed with golden wax.',
    author: 'CozyCyrano',
    likes: 1240,
    vibe: 'Vintage',
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=600&auto=format&fit=crop',
    letterData: {
      to: 'Mon Amour',
      from: 'Your Writer',
      date: 'Autumn in Paris',
      content: `I am writing this from a small cafe off the Saint-Germain-des-Prés. The rain is drumming gently against the glass, and the aroma of roasted espresso fills the air.

Every couple walking past under shared umbrellas makes me think of you. My coat feels a little too wide, my coffee a little too bitter, and my book a little too dull without your laugh cutting through the room.

Until I am holding you again under the grey Parisian skies, please keep this letter close to your heart.`,
      fontStyle: 'typewriter-retro',
      paperTheme: 'vintage-typewriter',
      envelopeColor: 'cream-beige',
      stamp: 'vintage-rose',
      waxSeal: 'compass-star',
      waxColor: '#C5A880',
      musicTrack: 'vintage-piano',
      stickers: [
        { id: '1', name: 'Red Rose', x: 80, y: 15, rotation: 12, scale: 1.2 },
        { id: '2', name: 'Vintage Stamp', x: 15, y: 85, rotation: -5, scale: 1.1 }
      ]
    }
  },
  {
    id: 'pin-pressed-flower',
    title: 'Pressed Pink Lavender',
    description: 'Soft romantic thoughts written in cursive on delicate blush paper, decorated with spring roses.',
    author: 'PressedRoseDesigns',
    likes: 854,
    vibe: 'Romantic',
    imageUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=600&auto=format&fit=crop',
    letterData: {
      to: 'Dearest Eleanor',
      from: 'Always, Arthur',
      date: 'May 14th, Afternoon',
      content: `I found a sprig of wild lavender today pressed inside the pages of the poetry book you lent me. It still carries the faintest hint of your garden.

I spent the whole afternoon trying to find the words to explain how the world shifts when you walk into a room. It is like the sun finally breaking through a week of solid clouds. You make everything feel remarkably easy, incredibly clear, and endlessly beautiful.

I have pressed a new rose bud inside this envelope for you.`,
      fontStyle: 'cursive-sweet',
      paperTheme: 'pastel-pink',
      envelopeColor: 'blush-pink',
      stamp: 'double-hearts',
      waxSeal: 'heart-carving',
      waxColor: '#E11D48',
      musicTrack: 'acoustic-guitar',
      stickers: [
        { id: 's1', name: 'Daisy Bud', x: 75, y: 78, rotation: -20, scale: 1.3 },
        { id: 's2', name: 'Red Heart', x: 20, y: 18, rotation: 8, scale: 1 }
      ]
    }
  },
  {
    id: 'pin-celestial-midnight',
    title: 'A Love Written in Stars',
    description: 'For cosmic partners. Sparkles and stellar typography written on a velvet deep sky.',
    author: 'StargazerAlex',
    likes: 2104,
    vibe: 'Cosmic',
    imageUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=600&auto=format&fit=crop',
    letterData: {
      to: 'My North Star',
      from: 'Your Space Cadet',
      date: 'Orbit 24A, Earth',
      content: `If we were to map out the exact coordinate system of the universe, I am absolutely certain my orbit was designed to collapse into yours.

You are the gravity that holds my messy pieces together. In a cosmos of cold, dark, endless voids, your laughter is a burning nebula of warmth and absolute brilliant gold. I would cross galaxies, black holes, and light-years just to hear you talk about your day.

I love you to the edge of the universe and back again.`,
      fontStyle: 'serif-elegant',
      paperTheme: 'cosmic-sky',
      envelopeColor: 'midnight-navy',
      stamp: 'wax-logo',
      waxSeal: 'crescent-moon',
      waxColor: '#FBBF24',
      musicTrack: 'dreamy-synthwave',
      stickers: [
        { id: 'cs1', name: 'Gold Sparkles', x: 82, y: 12, rotation: 15, scale: 1.5 },
        { id: 'cs2', name: 'Bright Star', x: 15, y: 78, rotation: -10, scale: 1.3 },
        { id: 'cs3', name: 'Gold Sparkles', x: 30, y: 40, rotation: 45, scale: 1.1 }
      ]
    }
  },
  {
    id: 'pin-cozy-matcha',
    title: 'Cozy Tea Stained Sage',
    description: 'A comforting, grounded letter of gratitude decorated with doodle hearts and tea steam.',
    author: 'SageAndLace',
    likes: 642,
    vibe: 'Cozy',
    imageUrl: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=600&auto=format&fit=crop',
    letterData: {
      to: 'My Safe Place',
      from: 'Cozy Soul',
      date: 'Chilly Sunday Morning',
      content: `The radiator is clanking softly, and the steam is rising from my mug of hot matcha. This is the exact kind of quiet, lazy morning that begs for you to be here, wrapped in the wool blanket beside me.

Thank you for being my anchor. Thank you for the quiet moments, the late-night tea talks, and the way you always know exactly when I need a hug. You are home to me, in the truest sense of the word.

Save a piece of Sunday for me.`,
      fontStyle: 'handwriting-cozy',
      paperTheme: 'sage-forest',
      envelopeColor: 'sage-green',
      stamp: 'cozy-cat',
      waxSeal: 'tree-of-life',
      waxColor: '#1E4D4E',
      musicTrack: 'forest-brook',
      stickers: [
        { id: 'm1', name: 'Pink Cup', x: 80, y: 80, rotation: 0, scale: 1.2 },
        { id: 'm2', name: 'Happy Kitten', x: 15, y: 15, rotation: -10, scale: 1.1 }
      ]
    }
  },
  {
    id: 'pin-mixtape-notes',
    title: 'Our 90s Cassette Mixtape',
    description: 'A nostalgic letter written on grid-sketch notebook paper, featuring real retro chimes.',
    author: 'CassetteRetro',
    likes: 1899,
    vibe: 'Retro',
    imageUrl: 'https://images.unsplash.com/photo-1513829096999-4978602297af?q=80&w=600&auto=format&fit=crop',
    letterData: {
      to: 'Side B Partner',
      from: 'Side A DJ',
      date: 'Rewind 1998',
      content: `I stayed up late last night making you a new mixtape. It has all the songs we danced to on that old wooden porch, plus a few tracks that just scream your name.

You are the perfect track on my album—the one I never skip, the one I play on repeat until the tape wears thin. If my life were a radio station, I'd lock the dial directly on you and throw away the tuner.

Let's press play and never stop.`,
      fontStyle: 'typewriter-retro',
      paperTheme: 'grid-sketch',
      envelopeColor: 'charcoal-black',
      stamp: 'cassette-tape',
      waxSeal: 'cat-paw',
      waxColor: '#EF4444',
      musicTrack: 'lofi-rain',
      stickers: [
        { id: 'mt1', name: 'Cassette Tape', x: 80, y: 15, rotation: -15, scale: 1.4 },
        { id: 'mt2', name: 'Kiss Stamp', x: 15, y: 80, rotation: 25, scale: 1.2 }
      ]
    }
  },
  {
    id: 'pin-parchment-scroll',
    title: 'Royal Devotional Scroll',
    description: 'High-contrast romantic vows on deep textured parchment with royal burgundy highlights.',
    author: 'CastleVows',
    likes: 978,
    vibe: 'Romantic',
    imageUrl: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=600&auto=format&fit=crop',
    letterData: {
      to: 'My Sovereign Grace',
      from: 'Your Faithful Knight',
      date: 'The Midsummer Solstice',
      content: `Let history record that from the moment my eyes met yours, no other banner has flown in the castle of my heart.

Your kindness is a shield against the heavy weights of the world, and your spirit is a light that guides me through the deepest, coldest valleys. I pledge you my laughter, my silence, my secrets, and my dreams.

Sealed in the presence of my absolute admiration.`,
      fontStyle: 'serif-elegant',
      paperTheme: 'parchment',
      envelopeColor: 'royal-burgundy',
      stamp: 'cupid-arrow',
      waxSeal: 'tree-of-life',
      waxColor: '#800020',
      musicTrack: 'vintage-piano',
      stickers: [
        { id: 'p1', name: 'Vintage Stamp', x: 80, y: 82, rotation: 5, scale: 1.1 },
        { id: 'p2', name: 'Red Rose', x: 15, y: 15, rotation: -12, scale: 1.2 }
      ]
    }
  }
];
