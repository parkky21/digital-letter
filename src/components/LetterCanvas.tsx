import React from "react";
import { PAPER_THEMES, FONT_STYLES } from "../data";
import { DigitalLetter, Sticker } from "../types";
import { Music, Calendar, Copy, Check, Printer } from "lucide-react";

interface LetterCanvasProps {
  letter: DigitalLetter;
  onUpdateSticker?: (id: string, updates: Partial<Sticker>) => void;
  onSelectSticker?: (id: string) => void;
  selectedStickerId?: string | null;
}

export default function LetterCanvas({
  letter,
  onUpdateSticker,
  onSelectSticker,
  selectedStickerId
}: LetterCanvasProps) {
  const [copied, setCopied] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Get mappings
  const theme = PAPER_THEMES.find((p) => p.id === letter.paperTheme) || PAPER_THEMES[0];
  const font = FONT_STYLES.find((f) => f.id === letter.fontStyle) || FONT_STYLES[0];

  const handleCopy = () => {
    const fullText = `Dear ${letter.to},\n\n${letter.content}\n\nYours always,\n${letter.from}\n\nDate: ${letter.date}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Convert font sizes
  const fontSizeClass =
    letter.fontSize === "sm"
      ? "text-sm"
      : letter.fontSize === "lg"
      ? "text-xl"
      : letter.fontSize === "xl"
      ? "text-2xl md:text-3xl"
      : "text-base md:text-lg";

  // Convert alignments
  const alignClass =
    letter.align === "left"
      ? "text-left"
      : letter.align === "right"
      ? "text-right"
      : "text-center";

  // Dragging event handler using pointer events (touch, mouse, stylus)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, sticker: Sticker) => {
    if (!onUpdateSticker) return;
    
    // Stop event bubble to avoid accidental canvas interactions
    e.stopPropagation();
    
    if (onSelectSticker) {
      onSelectSticker(sticker.id);
    }

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const startPointerX = e.clientX;
    const startPointerY = e.clientY;
    const startStickerX = sticker.x;
    const startStickerY = sticker.y;

    const pointerId = e.pointerId;
    const target = e.currentTarget;
    try {
      target.setPointerCapture(pointerId);
    } catch (err) {
      console.warn("Could not capture pointer:", err);
    }

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return;

      const deltaX = moveEvent.clientX - startPointerX;
      const deltaY = moveEvent.clientY - startPointerY;

      // Convert delta px to percentage coordinate systems
      const pctDeltaX = (deltaX / rect.width) * 100;
      const pctDeltaY = (deltaY / rect.height) * 100;

      // Keep it inside logical letter canvas margins
      const nextX = Math.max(2, Math.min(98, startStickerX + pctDeltaX));
      const nextY = Math.max(2, Math.min(98, startStickerY + pctDeltaY));

      onUpdateSticker(sticker.id, { x: nextX, y: nextY });
    };

    const handlePointerUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== pointerId) return;

      try {
        target.releasePointerCapture(pointerId);
      } catch (err) {}

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Decorative Stamp/Sticker Paper Container */}
      <div
        id="love-letter-printable-area"
        ref={containerRef}
        className={`w-full max-w-xl aspect-[1/1.4] rounded-3xl p-8 md:p-12 shadow-2xl relative select-text transition-all duration-300 overflow-hidden ${theme.containerClass}`}
      >
        {/* Subtle grid line overlays for notebook styles */}
        {letter.paperTheme === "lined-notebook" && (
          <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-red-400/30 pointer-events-none" />
        )}

        {/* Vintage Postal Postmark overlay for cosmic sky / vintage */}
        {(letter.paperTheme === "cosmic-sky" || letter.paperTheme === "midnight-blue") && (
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border border-indigo-400/5 bg-radial from-indigo-500/5 to-transparent pointer-events-none" />
        )}

        {/* Top Header details inside stationery */}
        <div className="flex justify-between items-start mb-8 pb-4 border-b border-black/5 opacity-80 z-2 relative">
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <Calendar size={13} className="opacity-70" />
            <span>{letter.date || "Today"}</span>
          </div>
          {letter.musicTrack && letter.musicTrack !== 'silence' && (
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase bg-black/5 px-2.5 py-1 rounded-full text-current">
              <Music size={10} className="animate-bounce" />
              <span>Synth Looping</span>
            </div>
          )}
        </div>

        {/* Recipient Greeting (To) */}
        <div className="mb-6 relative z-2">
          <span className="text-[10px] font-mono tracking-wider uppercase opacity-40">To</span>
          <h2 className="font-serif text-2xl tracking-tight leading-none mt-0.5">
            {letter.to || "Dearly Beloved"}
          </h2>
        </div>

        {/* Main Body of Stationery Letter with custom font styled dynamically */}
        <div
          style={{ whiteSpace: "pre-line" }}
          className={`leading-relaxed relative z-2 break-words focus:outline-none ${theme.bodyClass} ${font.fontClass} ${fontSizeClass} ${alignClass}`}
        >
          {letter.content || "Your sweet letter body goes here..."}
        </div>

        {/* Sender Sign Off (From) */}
        <div className="mt-12 text-right relative z-2 border-t border-black/5 pt-4">
          <span className="text-[10px] font-mono tracking-wider uppercase opacity-40">Yours always,</span>
          <h3 className="font-serif text-xl tracking-tight leading-none mt-1">
            {letter.from || "Your Partner"}
          </h3>
        </div>

        {/* Absolute Floating Stickers decoration layered exactly over letter content */}
        {letter.stickers &&
          letter.stickers.map((sticker) => {
            const stickerPreset = [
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
            ].find((s) => s.name === sticker.name);

            const isSelected = selectedStickerId === sticker.id;

            return (
              <div
                key={sticker.id}
                onPointerDown={(e) => handlePointerDown(e, sticker)}
                className={`absolute z-10 select-none transition-all ${
                  onUpdateSticker
                    ? "pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-110"
                    : "pointer-events-none"
                } ${
                  isSelected && onUpdateSticker
                    ? "ring-2 ring-dashed ring-rose-500 ring-offset-4 rounded-xl p-1 bg-rose-500/10"
                    : ""
                }`}
                style={{
                  left: `${sticker.x}%`,
                  top: `${sticker.y}%`,
                  transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
                  fontSize: '2.5rem',
                  filter: isSelected && onUpdateSticker
                    ? 'drop-shadow(0 8px 16px rgba(244,63,94,0.4))'
                    : 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))',
                  touchAction: onUpdateSticker ? 'none' : 'auto',
                }}
              >
                {stickerPreset?.emoji || "✨"}
              </div>
            );
          })}
      </div>

      {/* Auxiliary actions card below canvas */}
      <div className="flex items-center justify-center gap-3 w-full max-w-sm mt-2">
        <button
          id="btn-copy-letter-text"
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 text-white rounded-full text-xs font-mono tracking-wider uppercase hover:bg-zinc-700 transition shadow-xs cursor-pointer"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy Text"}
        </button>

        <button
          id="btn-print-letter-page"
          onClick={handlePrint}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 rounded-full text-xs font-mono tracking-wider uppercase transition shadow-xs cursor-pointer"
        >
          <Printer size={14} />
          Print Letter
        </button>
      </div>
    </div>
  );
}
