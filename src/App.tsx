import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Plus,
  Sparkles,
  BookOpen,
  Send,
  Trash2,
  Calendar,
  ChevronRight,
  Music,
  Maximize2,
  Minimize2,
  Share2,
  FileText,
  RotateCcw,
  Smile,
  Type,
  Maximize,
  Copy,
  Check,
  Compass
} from "lucide-react";

import {
  DigitalLetter,
  PinterestPin,
  PaperThemeId,
  FontStyleId,
  EnvelopeColorId,
  StampId,
  WaxSealDesignId,
  MusicTrackId,
  Sticker
} from "./types";

import {
  PAPER_THEMES,
  FONT_STYLES,
  ENVELOPE_COLORS,
  STAMPS,
  WAX_SEALS,
  MUSIC_TRACKS,
  STICKER_PRESETS,
  SEED_PINS
} from "./data";

import PinCard from "./components/PinCard";
import EnvelopeView from "./components/EnvelopeView";
import AIAssistantModal from "./components/AIAssistantModal";
import LetterCanvas from "./components/LetterCanvas";

export default function App() {
  // Application Modes: 'board' (Pinterest grid) | 'create' (Stationery builder workspace)
  const [mode, setMode] = useState<'board' | 'create'>('board');
  
  // Active viewing state
  const [activeLetter, setActiveLetter] = useState<DigitalLetter | null>(null);
  
  // Pinterest feed filtering
  const [activeFilter, setActiveFilter] = useState<string>("All Vibing");
  const [localDrafts, setLocalDrafts] = useState<PinterestPin[]>([]);

  // AI Modal toggle
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  // Creative Builder State
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  });
  const [content, setContent] = useState("");
  const [fontStyle, setFontStyle] = useState<FontStyleId>('serif-elegant');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  const [align, setAlign] = useState<'left' | 'center' | 'right'>('center');
  const [paperTheme, setPaperTheme] = useState<PaperThemeId>('parchment');
  const [envelopeColor, setEnvelopeColor] = useState<EnvelopeColorId>('blush-pink');
  const [stamp, setStamp] = useState<StampId>('cupid-arrow');
  const [waxSeal, setWaxSeal] = useState<WaxSealDesignId>('heart-carving');
  const [waxColor, setWaxColor] = useState('#800020');
  const [musicTrack, setMusicTrack] = useState<MusicTrackId>('lofi-rain');
  const [stickers, setStickers] = useState<Sticker[]>([]);

  // Share link copy confirmation
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  // Sticker control drawer
  const [activeStickerIdx, setActiveStickerIdx] = useState<number | null>(null);

  // Mobile responsive layout tabs in builder workspace
  const [activeMobileTab, setActiveMobileTab] = useState<'edit' | 'preview'>('edit');

  // 1. Listen for Shared Letters in URL hash on load
  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash;
      if (hash && hash.startsWith("#letter=")) {
        try {
          const base64Data = hash.substring("#letter=".length);
          // Safe unicode decoding
          const decodedJson = decodeURIComponent(atob(base64Data));
          const letterObj = JSON.parse(decodedJson) as DigitalLetter;
          
          if (letterObj && letterObj.content) {
            setActiveLetter(letterObj);
          }
        } catch (err) {
          console.error("Failed to parse shared letter from hash:", err);
        }
      }
    };

    handleHashCheck();
    window.addEventListener("hashchange", handleHashCheck);
    return () => window.removeEventListener("hashchange", handleHashCheck);
  }, []);

  // 2. Load Local Drafts from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("digital_love_letters_saved_pins");
      if (stored) {
        setLocalDrafts(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not parse saved letters:", e);
    }
  }, []);

  // 3. Helper to build letter object
  const buildCurrentLetter = (): DigitalLetter => {
    return {
      id: `letter-${Date.now()}`,
      to,
      from,
      date,
      content,
      fontStyle,
      fontSize,
      align,
      paperTheme,
      envelopeColor,
      stamp,
      waxSeal,
      waxColor,
      musicTrack,
      stickers
    };
  };

  // 4. Save to Pinterest local board
  const handleSaveDraft = () => {
    if (!content.trim()) return;

    const currentLetterObj = buildCurrentLetter();
    const newPin: PinterestPin = {
      id: currentLetterObj.id,
      title: `Draft for ${to || "Dearest"}`,
      description: content.substring(0, 100) + (content.length > 100 ? "..." : ""),
      author: from || "Me",
      likes: 1,
      vibe: "My Saved Drafts",
      imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop", // soft rose photo
      letterData: currentLetterObj
    };

    const updated = [newPin, ...localDrafts];
    setLocalDrafts(updated);
    localStorage.setItem("digital_love_letters_saved_pins", JSON.stringify(updated));

    // Also trigger instant sharing link generation
    generateShareLink(currentLetterObj);
  };

  // 5. Generate Base64 shareable URL
  const generateShareLink = (letterObj: DigitalLetter) => {
    try {
      const jsonStr = JSON.stringify(letterObj);
      const encoded = btoa(encodeURIComponent(jsonStr));
      const fullUrl = `${window.location.origin}${window.location.pathname}#letter=${encoded}`;
      setShareUrl(fullUrl);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopyShareLink = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  // 6. Delete saved draft
  const handleDeleteDraft = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = localDrafts.filter(p => p.id !== id);
    setLocalDrafts(updated);
    localStorage.setItem("digital_love_letters_saved_pins", JSON.stringify(updated));
  };

  // 7. Apply a pre-made Pinterest seed template or saved draft
  const handleOpenPin = (pin: PinterestPin) => {
    setActiveLetter(pin.letterData as DigitalLetter);
  };

  const handleRemixPin = (pin: PinterestPin) => {
    const data = pin.letterData;
    setTo(data.to || "");
    setFrom(data.from || "");
    setContent(data.content || "");
    setFontStyle(data.fontStyle || 'serif-elegant');
    setFontSize(data.fontSize || 'md');
    setAlign(data.align || 'center');
    setPaperTheme(data.paperTheme || 'parchment');
    setEnvelopeColor(data.envelopeColor || 'blush-pink');
    setStamp(data.stamp || 'cupid-arrow');
    setWaxSeal(data.waxSeal || 'heart-carving');
    setWaxColor(data.waxColor || '#800020');
    setMusicTrack(data.musicTrack || 'lofi-rain');
    setStickers(data.stickers || []);
    
    setShareUrl(null);
    setMode('create');
  };

  // Sticker addition drawer click
  const handleAddSticker = (stickerName: string) => {
    const newSticker: Sticker = {
      id: `st-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: stickerName,
      x: 50 + (Math.random() * 20 - 10), // start near center with random scatter
      y: 40 + (Math.random() * 20 - 10),
      rotation: Math.floor(Math.random() * 40 - 20),
      scale: 1.2
    };

    const updated = [...stickers, newSticker];
    setStickers(updated);
    setActiveStickerIdx(updated.length - 1);
  };

  const updateStickerProperty = (index: number, field: keyof Sticker, val: number) => {
    const updated = stickers.map((st, idx) => {
      if (idx === index) {
        return { ...st, [field]: val };
      }
      return st;
    });
    setStickers(updated);
  };

  const handleRemoveSticker = (index: number) => {
    const updated = stickers.filter((_, idx) => idx !== index);
    setStickers(updated);
    setActiveStickerIdx(null);
  };

  // Combine static feed with custom saved user drafts
  const allPins = [...localDrafts, ...SEED_PINS];
  const filteredPins = allPins.filter(pin => {
    if (activeFilter === "All Vibing") return true;
    if (activeFilter === "My Saved Drafts") return pin.vibe === "My Saved Drafts";
    return pin.vibe.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-zinc-950 flex flex-col font-sans transition-colors antialiased">
      
      {/* ----------------- SUB-STAGE: STATIONS SEALS ENVELOPE OVERLAY ----------------- */}
      <AnimatePresence>
        {activeLetter && (
          <EnvelopeView
            letter={activeLetter}
            onClose={() => {
              setActiveLetter(null);
              // Clear URL hash to prevent recurring load
              window.location.hash = "";
            }}
          />
        )}
      </AnimatePresence>

      {/* ----------------- CORE STAGE: PINTEREST BOARD ----------------- */}
      {mode === 'board' ? (
        <div className="flex-1 flex flex-col">
          {/* Header Bar */}
          <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md px-6 py-4 border-b border-zinc-200/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-md rotate-[-4deg]">
                L
              </div>
              <div>
                <h1 className="font-serif text-xl tracking-tight leading-none text-zinc-900 font-bold">
                  Digital Love Letters
                </h1>
                <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mt-1">Pinterest Aesthetics</p>
              </div>
            </div>

            <button
              id="btn-nav-create-letter"
              onClick={() => {
                // Initialize default creation values
                setTo("");
                setFrom("");
                setContent("");
                setStickers([]);
                setShareUrl(null);
                setMode('create');
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-full text-xs font-mono tracking-wider uppercase transition shadow-md hover:scale-102 cursor-pointer"
            >
              <Plus size={14} /> Create A Letter
            </button>
          </header>

          {/* Inspirational Hero banner */}
          <section className="px-6 py-12 md:py-16 max-w-4xl mx-auto text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-rose-600 font-semibold mb-3 block">
              ✨ Expressive Stationery Sharing
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-zinc-900 tracking-tight leading-none font-black max-w-2xl mx-auto">
              Recreate the Art of <span className="underline decoration-rose-400/80 decoration-wavy underline-offset-8">Love Letters</span>
            </h2>
            <p className="text-zinc-500 max-w-xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
              Design gorgeous letters formatted with wax seals, custom envelopes, stickers, and ambient background music. Share a magical unsealing animation instantly.
            </p>

            {/* Quick Filter tabs exactly like Pinterest tag rails */}
            <div className="flex items-center justify-center gap-2 flex-wrap mt-10">
              {["All Vibing", "Romantic", "Vintage", "Cosmic", "Cozy", "My Saved Drafts"].map((category) => (
                <button
                  id={`filter-btn-${category.replace(/\s+/g, '-')}`}
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4.5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition ${
                    activeFilter === category
                      ? "bg-zinc-950 text-white shadow-xs"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          {/* Core Pinterest Masonry Board container */}
          <main className="flex-1 px-6 max-w-7xl mx-auto w-full pb-20">
            {filteredPins.length === 0 ? (
              <div className="text-center py-24 bg-white/50 border border-zinc-200/50 rounded-3xl p-8 max-w-md mx-auto">
                <Compass size={40} className="mx-auto text-zinc-300 animate-spin-slow mb-4" />
                <h3 className="font-serif text-lg text-zinc-700">No letters in this folder yet</h3>
                <p className="text-xs text-zinc-400 mt-2">Click "Create A Letter" to make your very first aesthetic love note design!</p>
              </div>
            ) : (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
                {filteredPins.map((pin) => (
                  <div key={pin.id} className="relative group">
                    <PinCard
                      pin={pin}
                      onOpen={handleOpenPin}
                      onRemix={handleRemixPin}
                    />
                    {/* Delete action overlay specifically for personal draft letters */}
                    {pin.vibe === "My Saved Drafts" && (
                      <button
                        id={`btn-delete-${pin.id}`}
                        onClick={(e) => handleDeleteDraft(pin.id, e)}
                        className="absolute top-4 right-4 z-10 p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-full shadow-md transition"
                        title="Delete Letter Draft"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      ) : (
        /* ----------------- CORE STAGE: STATIONERY BUILDER WORKSPACE ----------------- */
        <div className="flex-1 flex flex-col">
          
          {/* Main Workspace Header (Visible across all tabs and viewports) */}
          <div className="sticky top-0 bg-white border-b border-zinc-200/50 z-30 px-6 py-4 flex items-center justify-between shadow-xs">
            <button
              id="btn-exit-builder"
              onClick={() => setMode('board')}
              className="text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-zinc-900 transition flex items-center gap-1.5 cursor-pointer"
            >
              ← Back to Board
            </button>
            
            <div className="flex items-center gap-2">
              <button
                id="btn-ai-helper-trigger"
                onClick={() => setIsAIModalOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-full text-xs font-mono uppercase tracking-wider transition shadow-2xs cursor-pointer"
              >
                <Sparkles size={12} /> AI Writer
              </button>
              
              <button
                id="btn-workspace-save-top"
                onClick={handleSaveDraft}
                className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-full text-xs font-mono tracking-wider uppercase transition shadow-md cursor-pointer font-bold"
              >
                <Share2 size={12} /> Save & Share
              </button>
            </div>
          </div>

          {/* Mobile Tab Control (Visible only on small screens) */}
          <div className="flex md:hidden border-b border-zinc-200 bg-[#FAF9F5] p-2 sticky top-[69px] z-20 gap-2">
            <button
              id="mobile-tab-edit"
              onClick={() => setActiveMobileTab('edit')}
              className={`flex-1 py-2 text-center rounded-xl text-xs font-mono uppercase tracking-wider transition cursor-pointer ${
                activeMobileTab === 'edit'
                  ? "bg-zinc-900 text-white font-bold shadow-xs"
                  : "text-zinc-500 bg-white border border-zinc-200"
              }`}
            >
              🎨 Edit Options
            </button>
            <button
              id="mobile-tab-preview"
              onClick={() => {
                setActiveMobileTab('preview');
                // Auto close keyboard or scroll to top to assist mobile preview layout
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex-1 py-2 text-center rounded-xl text-xs font-mono uppercase tracking-wider transition relative cursor-pointer ${
                activeMobileTab === 'preview'
                  ? "bg-zinc-900 text-white font-bold shadow-xs"
                  : "text-zinc-500 bg-white border border-zinc-200"
              }`}
            >
              👀 Live Preview
              {stickers.length > 0 && (
                <span className="absolute top-1.5 right-4 w-2 h-2 bg-rose-500 rounded-full animate-ping" />
              )}
            </button>
          </div>

          {/* Splitted Workspace Pane */}
          <div className="flex-1 flex flex-col md:flex-row min-h-0">
            
            {/* LEFT PANEL: Builder Control Options Form */}
            <aside className={`w-full md:w-[450px] bg-white md:border-r border-zinc-200/50 flex flex-col shrink-0 overflow-y-auto max-h-[calc(100vh-69px)] md:max-h-none no-scrollbar ${
              activeMobileTab === 'edit' ? 'flex' : 'hidden md:flex'
            }`}>
              
              {/* Config Fields Form Scroll Area */}
              <div className="p-6 space-y-8 flex-1">
              
              {/* SECTION: Addresses */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-1 font-semibold">
                  1. Postal Addresses
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">To (Dear...)</label>
                    <input
                      id="input-letter-to"
                      type="text"
                      placeholder="My Love"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">From</label>
                    <input
                      id="input-letter-from"
                      type="text"
                      placeholder="Your Partner"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1">Dating (Date)</label>
                  <input
                    id="input-letter-date"
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 text-xs"
                  />
                </div>
              </div>

              {/* SECTION: Content Textarea */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-1 flex-1 font-semibold">
                    2. Write Your Letter
                  </h3>
                </div>
                <textarea
                  id="textarea-letter-content"
                  rows={8}
                  placeholder="Pour your thoughts and feelings out here onto your beautiful digital parchment..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-4 bg-[#FAF9F5] border border-zinc-200 rounded-2xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 text-sm font-serif leading-relaxed"
                />
              </div>

              {/* SECTION: Letter Theme Typography */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-1 font-semibold">
                  3. Typography & Styling
                </h3>
                
                {/* Font Selector */}
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">Select Font Family</label>
                  <div className="grid grid-cols-2 gap-2">
                    {FONT_STYLES.map((f) => (
                      <button
                        id={`font-opt-${f.id}`}
                        key={f.id}
                        onClick={() => setFontStyle(f.id)}
                        className={`px-3 py-2 text-left rounded-xl border text-xs tracking-tight transition ${
                          fontStyle === f.id
                            ? "bg-zinc-950 border-zinc-950 text-white"
                            : "bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                        }`}
                      >
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sizing & Alignments */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Size</label>
                    <div className="flex bg-zinc-100 p-1 rounded-xl gap-0.5">
                      {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                        <button
                          id={`size-btn-${sz}`}
                          key={sz}
                          onClick={() => setFontSize(sz)}
                          className={`flex-1 text-center py-1 text-[10px] uppercase font-mono rounded-lg transition ${
                            fontSize === sz ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-500 hover:text-zinc-950"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Align</label>
                    <div className="flex bg-zinc-100 p-1 rounded-xl gap-0.5">
                      {(['left', 'center', 'right'] as const).map((al) => (
                        <button
                          id={`align-btn-${al}`}
                          key={al}
                          onClick={() => setAlign(al)}
                          className={`flex-1 text-center py-1 text-[10px] uppercase font-mono rounded-lg transition ${
                            align === al ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-500 hover:text-zinc-950"
                          }`}
                        >
                          {al}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION: Stationery background paper themes */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-1 font-semibold">
                  4. Stationery Designs
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {PAPER_THEMES.map((t) => (
                    <button
                      id={`paper-opt-${t.id}`}
                      key={t.id}
                      onClick={() => setPaperTheme(t.id)}
                      className={`p-3 text-left rounded-2xl border transition-all ${
                        paperTheme === t.id
                          ? "bg-rose-50/50 border-rose-300 text-rose-900"
                          : "bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      <span className="block text-xs font-semibold leading-none">{t.name}</span>
                      <span className="block text-[9px] text-zinc-400 mt-1 leading-snug line-clamp-1">{t.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* SECTION: Envelope & Wax Seals styling options */}
              <div className="space-y-5">
                <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-1 font-semibold">
                  5. Envelope & Wax Seals
                </h3>

                {/* Envelope Color Palette */}
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">Envelope Color</label>
                  <div className="grid grid-cols-3 gap-2">
                    {ENVELOPE_COLORS.map((c) => (
                      <button
                        id={`env-color-btn-${c.id}`}
                        key={c.id}
                        onClick={() => setEnvelopeColor(c.id)}
                        className={`p-2 rounded-xl border text-[10px] flex items-center gap-1.5 transition ${
                          envelopeColor === c.id ? "bg-zinc-900 border-zinc-900 text-white" : "bg-white border-zinc-200 text-zinc-700"
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/5" style={{ backgroundColor: c.bgHex }} />
                        <span className="truncate">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Decorative Stamp selections */}
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">Postal Stamp</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {STAMPS.map((s) => (
                      <button
                        id={`stamp-opt-${s.id}`}
                        key={s.id}
                        onClick={() => setStamp(s.id)}
                        className={`px-2.5 py-1.5 rounded-xl border flex flex-col items-center gap-1 transition ${
                          stamp === s.id ? "bg-rose-50 border-rose-400 text-rose-800" : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                        }`}
                      >
                        <span className="text-xl leading-none">{s.emoji}</span>
                        <span className="text-[9px] truncate w-full text-center">{s.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Wax Seal Design */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Seal Stamping</label>
                    <select
                      id="select-wax-seal-design"
                      value={waxSeal}
                      onChange={(e) => setWaxSeal(e.target.value as WaxSealDesignId)}
                      className="w-full px-2.5 py-1.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-hidden text-xs"
                    >
                      {WAX_SEALS.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.emoji} {w.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Wax Hue Color</label>
                    <div className="flex gap-2 items-center">
                      <input
                        id="colorpicker-wax-color"
                        type="color"
                        value={waxColor}
                        onChange={(e) => setWaxColor(e.target.value)}
                        className="w-10 h-8 shrink-0 rounded-lg overflow-hidden border border-zinc-200 cursor-pointer"
                      />
                      <span className="text-xs font-mono uppercase">{waxColor}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION: Ambient music loop tracks */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-1 font-semibold">
                  6. Ambient Chimes Music
                </h3>
                <div className="space-y-2">
                  {MUSIC_TRACKS.map((track) => (
                    <button
                      id={`music-opt-${track.id}`}
                      key={track.id}
                      onClick={() => setMusicTrack(track.id)}
                      className={`w-full p-3 text-left rounded-xl border flex gap-3 items-center transition ${
                        musicTrack === track.id
                          ? "bg-rose-50/50 border-rose-300 text-rose-900"
                          : "bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-black/5 shrink-0 text-current">
                        <Music size={14} className={musicTrack === track.id ? "animate-spin" : ""} />
                      </div>
                      <div className="flex-1">
                        <span className="block text-xs font-semibold leading-none">{track.name}</span>
                        <span className="block text-[10px] text-zinc-400 mt-1">{track.description}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* SECTION: Cute Sticker Drawer */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-1 font-semibold">
                  7. Sticker Decorations
                </h3>
                
                {/* Visual grid of stickers to click and add */}
                <div className="grid grid-cols-5 gap-2 bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                  {STICKER_PRESETS.map((st) => (
                    <button
                      id={`sticker-add-btn-${st.name.replace(/\s+/g, '-')}`}
                      key={st.name}
                      onClick={() => handleAddSticker(st.name)}
                      className="p-2 bg-white hover:bg-rose-50 border border-zinc-100 hover:border-rose-200 text-center rounded-xl text-xl shadow-2xs hover:scale-110 active:scale-95 transition cursor-pointer"
                      title={`Add ${st.name} sticker`}
                    >
                      {st.emoji}
                    </button>
                  ))}
                </div>

                {/* Active Sticker Sliders Adjustment controls */}
                {stickers.length > 0 && (
                  <div className="space-y-4 bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase text-zinc-400">Active Stickers ({stickers.length})</span>
                      <button
                        id="btn-clear-all-stickers"
                        onClick={() => { setStickers([]); setActiveStickerIdx(null); }}
                        className="text-[9px] text-zinc-400 hover:text-red-600 transition"
                      >
                        Clear All
                      </button>
                    </div>

                    <select
                      id="select-active-sticker"
                      value={activeStickerIdx ?? ""}
                      onChange={(e) => setActiveStickerIdx(e.target.value !== "" ? Number(e.target.value) : null)}
                      className="w-full px-2 py-1.5 bg-white border border-zinc-200 rounded-xl text-xs"
                    >
                      <option value="">-- Select a sticker to adjust --</option>
                      {stickers.map((st, i) => (
                        <option key={st.id} value={i}>
                          Sticker #{i + 1} ({st.name})
                        </option>
                      ))}
                    </select>

                    {activeStickerIdx !== null && stickers[activeStickerIdx] && (
                      <div className="space-y-4 pt-2 border-t border-zinc-200/50">
                        {/* Interactive Drag Hint */}
                        <div className="p-3 bg-rose-50/50 border border-rose-200/50 text-rose-950 text-[10.5px] rounded-xl font-mono leading-relaxed flex items-start gap-2 select-none">
                          <span className="text-sm">💡</span>
                          <div>
                            <span className="font-bold text-rose-700">Tactile Dragging:</span> Simply touch or click and hold the emoji directly on the <span className="underline font-semibold text-rose-700">Live Preview</span> to move it anywhere on the paper!
                          </div>
                        </div>

                        {/* Scale / Size Slider */}
                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                            <span>Sticker Scaling</span>
                            <span>{Math.round(stickers[activeStickerIdx].scale * 100)}%</span>
                          </div>
                          <input
                            id="slider-sticker-scale"
                            type="range"
                            min="0.5"
                            max="2.5"
                            step="0.1"
                            value={stickers[activeStickerIdx].scale}
                            onChange={(e) => updateStickerProperty(activeStickerIdx, "scale", Number(e.target.value))}
                            className="w-full accent-rose-600 cursor-pointer"
                          />
                        </div>

                        {/* Rotation Slider */}
                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                            <span>Angle Rotation</span>
                            <span>{stickers[activeStickerIdx].rotation}°</span>
                          </div>
                          <input
                            id="slider-sticker-rotation"
                            type="range"
                            min="-180"
                            max="180"
                            value={stickers[activeStickerIdx].rotation}
                            onChange={(e) => updateStickerProperty(activeStickerIdx, "rotation", Number(e.target.value))}
                            className="w-full accent-rose-600 cursor-pointer"
                          />
                        </div>

                        <button
                          id="btn-delete-selected-sticker"
                          onClick={() => handleRemoveSticker(activeStickerIdx)}
                          className="w-full py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-mono uppercase tracking-wider rounded-xl transition cursor-pointer"
                        >
                          Remove This Sticker
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* SAVE / EXPORT PANEL ACTION BUTTON */}
              <div className="space-y-4 pt-4 border-t border-zinc-100">
                <button
                  id="btn-workspace-save"
                  onClick={handleSaveDraft}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-950 hover:bg-zinc-900 text-white rounded-full text-xs font-mono tracking-wider uppercase transition shadow-md cursor-pointer"
                >
                  <Share2 size={14} />
                  Save Draft & Get Link
                </button>

                {/* Generated share link container */}
                {shareUrl && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3 animate-fade-in text-emerald-950">
                    <span className="text-[10px] font-mono uppercase text-emerald-700 tracking-wider font-semibold block">
                      📬 Letter Sealed Successfully!
                    </span>
                    <p className="text-xs leading-relaxed opacity-90">
                      Copy the custom link below to share with your partner. When opened, it will trigger the unsealing wax reveal sequence!
                    </p>
                    <div className="flex gap-2">
                      <input
                        id="share-link-display-input"
                        type="text"
                        readOnly
                        value={shareUrl}
                        className="flex-1 px-3 py-1.5 bg-white border border-emerald-200 rounded-xl text-xs font-mono text-zinc-600"
                        onClick={(e) => (e.target as HTMLInputElement).select()}
                      />
                      <button
                        id="btn-copy-share-link"
                        onClick={handleCopyShareLink}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-mono flex items-center gap-1 cursor-pointer"
                      >
                        {copiedShare ? <Check size={13} /> : <Copy size={13} />}
                        {copiedShare ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </aside>

          {/* RIGHT PANEL: Live preview Stationery letter canvas view */}
          <main className={`flex-1 bg-stone-100 dark:bg-zinc-950 p-6 md:p-12 overflow-y-auto no-scrollbar flex flex-col items-center justify-center relative min-h-[500px] ${
            activeMobileTab === 'preview' ? 'flex' : 'hidden md:flex'
          }`}>
            {/* Visual Header indicating live design preview mode */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-zinc-400 pointer-events-none">
              <span className="text-[10px] font-mono uppercase tracking-wider">Live Design Canvas</span>
              <span className="text-[10px] font-mono uppercase tracking-wider">Digital Love Letters</span>
            </div>

            {/* Simulated letter paper container */}
            <div className="w-full max-w-xl my-8">
              <LetterCanvas 
                letter={buildCurrentLetter()} 
                onUpdateSticker={(id, updates) => {
                  const updated = stickers.map((st) => {
                    if (st.id === id) {
                      return { ...st, ...updates };
                    }
                    return st;
                  });
                  setStickers(updated);
                }}
                onSelectSticker={(id) => {
                  const idx = stickers.findIndex(s => s.id === id);
                  if (idx !== -1) setActiveStickerIdx(idx);
                }}
                selectedStickerId={activeStickerIdx !== null && stickers[activeStickerIdx] ? stickers[activeStickerIdx].id : null}
              />
            </div>
          </main>

        </div>
      </div>
      )}

      {/* ----------------- DIALOG LAYER: GEMINI AI ASSISTANT DIALOG ----------------- */}
      <AnimatePresence>
        {isAIModalOpen && (
          <AIAssistantModal
            onClose={() => setIsAIModalOpen(false)}
            onApply={(draft) => {
              setContent(draft);
              setShareUrl(null); // Clear old links
            }}
            defaultRecipient={to}
            defaultSender={from}
          />
        )}
      </AnimatePresence>

      {/* Floating Share Toast Notification */}
      <AnimatePresence>
        {shareUrl && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-[400px] z-50 bg-zinc-950 border border-zinc-800 text-white rounded-3xl p-5 shadow-2xl flex flex-col gap-3"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono uppercase text-rose-400 tracking-wider font-semibold block">
                📬 Letter Sealed Successfully!
              </span>
              <button onClick={() => setShareUrl(null)} className="text-zinc-400 hover:text-white text-xs cursor-pointer">✕</button>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Your letter has been sealed with a beautiful wax seal. Copy this link to share with your partner!
            </p>
            <div className="flex gap-2">
              <input
                id="share-link-toast-input"
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-xl text-[11px] font-mono text-zinc-100 focus:outline-hidden"
                onClick={(e) => (e.target as HTMLInputElement).select()}
              />
              <button
                id="btn-toast-copy"
                onClick={handleCopyShareLink}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-mono flex items-center gap-1 cursor-pointer font-semibold transition"
              >
                {copiedShare ? <Check size={13} /> : <Copy size={13} />}
                {copiedShare ? "Copied!" : "Copy"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
