import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, RefreshCw, Star, ArrowLeft } from "lucide-react";
import { ENVELOPE_COLORS, STAMPS, WAX_SEALS } from "../data";
import { DigitalLetter } from "../types";
import { playWaxSealPop, playMagicalRevealChime, playAmbientTrack, stopAmbientTrack } from "../audio";
import LetterCanvas from "./LetterCanvas";

interface EnvelopeViewProps {
  letter: DigitalLetter;
  onClose: () => void;
}

export default function EnvelopeView({ letter, onClose }: EnvelopeViewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isBroken, setIsBroken] = useState(false);

  // Get matching assets
  const envColor = ENVELOPE_COLORS.find((c) => c.id === letter.envelopeColor) || ENVELOPE_COLORS[0];
  const stampConfig = STAMPS.find((s) => s.id === letter.stamp) || STAMPS[0];
  const sealConfig = WAX_SEALS.find((w) => w.id === letter.waxSeal) || WAX_SEALS[0];

  const handleOpenEnvelope = () => {
    if (isOpen) return;

    // 1. Play tactile pop sound
    playWaxSealPop();
    setIsBroken(true);

    // 2. Open flap after sound delay
    setTimeout(() => {
      setIsOpen(true);
      playMagicalRevealChime();

      // 3. Start ambient background synthesizer track if configured
      if (letter.musicTrack && letter.musicTrack !== 'silence') {
        playAmbientTrack(letter.musicTrack);
        setIsPlayingMusic(true);
      }
    }, 500);
  };

  const toggleMusic = () => {
    if (isPlayingMusic) {
      stopAmbientTrack();
      setIsPlayingMusic(false);
    } else {
      if (letter.musicTrack && letter.musicTrack !== 'silence') {
        playAmbientTrack(letter.musicTrack);
        setIsPlayingMusic(true);
      }
    }
  };

  const handleClose = () => {
    stopAmbientTrack();
    onClose();
  };

  // Generate falling background elements based on vibe
  const renderFloatingEffects = () => {
    const isCosmic = letter.paperTheme === 'cosmic-sky' || letter.paperTheme === 'midnight-blue';
    const isRomantic = letter.paperTheme === 'pastel-pink' || letter.paperTheme === 'parchment';
    
    const count = 15;
    const items = isCosmic ? ["⭐", "✨", "💫"] : isRomantic ? ["🌸", "❤️", "🌹"] : ["🌱", "🍃", "✨"];

    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-1">
        {Array.from({ length: count }).map((_, idx) => {
          const char = items[idx % items.length];
          const left = Math.random() * 100;
          const delay = Math.random() * 8;
          const duration = 6 + Math.random() * 8;
          const size = 12 + Math.random() * 18;

          return (
            <div
              key={idx}
              className="absolute animate-[falling_linear_infinite] select-none"
              style={{
                left: `${left}%`,
                top: `-40px`,
                fontSize: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                opacity: 0.6,
              }}
            >
              {char}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div
      id="envelope-viewer"
      className="fixed inset-0 z-50 bg-stone-900/95 flex flex-col items-center justify-center overflow-y-auto px-4 py-8"
    >
      {/* Visual floating falling effect on reveal */}
      {isOpen && renderFloatingEffects()}

      {/* Top Header Control Bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
        <button
          id="btn-back-to-board"
          onClick={handleClose}
          className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-xs rounded-full transition-all text-xs font-mono tracking-wider uppercase shadow-xs cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to Board
        </button>

        {isOpen && letter.musicTrack !== 'silence' && (
          <button
            id="btn-toggle-envelope-music"
            onClick={toggleMusic}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all text-xs font-mono tracking-wider uppercase cursor-pointer ${
              isPlayingMusic
                ? "bg-rose-600 text-white animate-pulse"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            {isPlayingMusic ? <Pause size={14} /> : <Play size={14} />}
            {isPlayingMusic ? "Mute Melody" : "Play Melody"}
          </button>
        )}
      </div>

      {/* Main Interactive Stage */}
      <div className="w-full max-w-4xl flex flex-col items-center justify-center relative min-h-[500px]">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* ---------------- CLOSED ENVELOPE STAGE ---------------- */
            <motion.div
              key="closed-envelope"
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: -50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 100 }}
              className="relative w-full max-w-md aspect-[1.4/1] cursor-pointer group select-none"
              onClick={handleOpenEnvelope}
            >
              {/* Retro Postal stamp (Top Right) */}
              <div className="absolute top-4 right-4 z-10 w-16 h-20 bg-amber-50 border-2 border-dashed border-amber-900/20 rounded-xs p-1 shadow-md rotate-3 flex flex-col items-center justify-between">
                <div className="text-[10px] text-amber-900/40 font-mono tracking-tight uppercase leading-none text-center">
                  LOVE POST
                </div>
                <div className="text-2xl">{stampConfig.emoji}</div>
                <div className="text-[8px] text-amber-900/40 font-mono leading-none">
                  2026.07.09
                </div>
              </div>

              {/* Envelope Body Wrapper with customizable background colors */}
              <div
                className={`absolute inset-0 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 flex flex-col justify-end p-8 ${envColor.bgClass} ${envColor.shadowClass} border border-white/10`}
              >
                {/* To and From Details displayed beautifully on the envelope front */}
                <div className="mb-4">
                  <div className="text-[9px] font-mono tracking-widest uppercase opacity-45">
                    For
                  </div>
                  <div className="font-serif text-2xl text-zinc-900/80 tracking-tight pl-2">
                    {letter.to || "Dearly Beloved"}
                  </div>
                </div>

                <div className="flex justify-between items-end border-t border-zinc-900/10 pt-4">
                  <div>
                    <div className="text-[9px] font-mono tracking-widest uppercase opacity-45">
                      From
                    </div>
                    <div className="font-serif text-lg text-zinc-900/70 pl-2">
                      {letter.from || "Your Admirer"}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono tracking-wider uppercase bg-white/30 text-zinc-900/70 px-2.5 py-1 rounded-full">
                      Click to Unseal
                    </span>
                  </div>
                </div>

                {/* Decorative postmarks */}
                <div className="absolute left-6 top-6 w-20 h-20 rounded-full border border-zinc-900/5 flex items-center justify-center opacity-30 select-none">
                  <span className="text-[8px] font-mono text-center leading-tight">
                    * DIGITALLOVELETTERS.COM *
                  </span>
                </div>
              </div>

              {/* Outer flap line overlays for vintage realistic folded mail look */}
              <div className="absolute inset-0 pointer-events-none rounded-3xl border border-zinc-950/5 overflow-hidden">
                {/* Diagonal lines to make it look like a folded back pocket */}
                <svg className="w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="0" y1="100" x2="50" y2="45" stroke="#000" strokeWidth="1" />
                  <line x1="100" y1="100" x2="50" y2="45" stroke="#000" strokeWidth="1" />
                </svg>
              </div>

              {/* Envelope Top Flap (pointing down over wax seal) */}
              <div
                className={`absolute top-0 left-0 right-0 h-1/2 origin-top rounded-t-3xl transition-transform duration-500 z-10 ${envColor.flapClass}`}
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />

              {/* Tactile Wax Seal button holding flap shut */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center"
                animate={
                  isBroken
                    ? { scale: [1, 1.2, 0.9], rotate: [0, -10, 10] }
                    : { y: [0, -4, 0] }
                }
                transition={
                  isBroken
                    ? { duration: 0.5 }
                    : { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
                }
              >
                {/* Visual Glow */}
                <div className="absolute inset-0 bg-white/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />

                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-lg transition-transform hover:scale-105 active:scale-95"
                  style={{
                    backgroundColor: letter.waxColor || "#800020",
                    borderColor: `${letter.waxColor || "#800020"}90`,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.35)",
                  }}
                >
                  {/* Outer ridges for traditional wax stamping look */}
                  <div className="absolute inset-1 rounded-full border border-black/10 flex items-center justify-center">
                    <span className="text-2xl select-none">{sealConfig.emoji}</span>
                  </div>
                </div>

                <div className="mt-14 absolute whitespace-nowrap bg-zinc-950/70 text-white text-[10px] tracking-wider uppercase py-1 px-3.5 rounded-full backdrop-blur-xs font-mono shadow-md border border-white/5 opacity-80 pointer-events-none group-hover:opacity-100 transition-opacity">
                  Open Letter
                </div>
              </motion.div>
            </motion.div>
          ) : (
            /* ---------------- OPEN REVEALED LETTER STAGE ---------------- */
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-xl z-10"
              transition={{ delay: 0.3, type: "spring", stiffness: 60 }}
            >
              {/* Detailed custom interactive letter component */}
              <LetterCanvas letter={letter} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes falling {
          0% {
            transform: translateY(-50px) rotate(0deg);
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
