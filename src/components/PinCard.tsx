import React from "react";
import { Heart, Send, BookOpen } from "lucide-react";
import { PinterestPin } from "../types";

interface PinCardProps {
  pin: PinterestPin;
  onOpen: (pin: PinterestPin) => void;
  onRemix: (pin: PinterestPin) => void;
}

export default function PinCard({ pin, onOpen, onRemix }: PinCardProps) {
  return (
    <div
      id={`pincard-${pin.id}`}
      className="break-inside-avoid bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col mb-6 cursor-pointer"
      onClick={() => onOpen(pin)}
    >
      {/* Visual Image Header */}
      <div className="relative overflow-hidden aspect-[4/5] bg-zinc-100 dark:bg-zinc-800">
        <img
          src={pin.imageUrl}
          alt={pin.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Floating Vibe Badge */}
        <span className="absolute top-4 left-4 text-[10px] font-mono tracking-wider uppercase px-3 py-1 bg-white/95 text-zinc-950 backdrop-blur-xs rounded-full shadow-xs">
          ✨ {pin.vibe}
        </span>

        {/* Hover Overlay Buttons */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            id={`btn-open-${pin.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpen(pin);
            }}
            className="p-3 bg-white hover:bg-rose-50 text-rose-600 rounded-full shadow-md hover:scale-110 transition-transform flex items-center justify-center"
            title="Open Envelope"
          >
            <BookOpen size={18} />
          </button>
          <button
            id={`btn-remix-${pin.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onRemix(pin);
            }}
            className="p-3 bg-rose-600 hover:bg-rose-700 text-white rounded-full shadow-md hover:scale-110 transition-transform flex items-center justify-center"
            title="Use Template"
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Pin Description */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50 tracking-tight leading-snug hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
            {pin.title}
          </h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1 leading-relaxed line-clamp-2">
            {pin.description}
          </p>
        </div>

        {/* Card Footer Details */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 text-zinc-400">
          <span className="text-xs font-mono">
            by @{pin.author}
          </span>
          <div className="flex items-center gap-1.5 text-xs">
            <Heart size={14} className="text-zinc-400 group-hover:text-rose-500 transition-colors group-hover:fill-rose-500" />
            <span className="font-mono">{pin.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
