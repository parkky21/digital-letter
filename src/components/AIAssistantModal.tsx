import React, { useState } from "react";
import { Sparkles, X, Wand2, RefreshCw, AlertCircle, Heart } from "lucide-react";

interface AIAssistantModalProps {
  onClose: () => void;
  onApply: (draft: string) => void;
  defaultRecipient?: string;
  defaultSender?: string;
}

const TONES = [
  { id: "romantic", label: "🌹 Romantic", desc: "Warm, passionate, and classic devotion." },
  { id: "poetic", label: "📜 Poetic & Deep", desc: "Expressive metaphors and old-school imagery." },
  { id: "witty", label: "🧁 Playful & Witty", desc: "Sweet banter, light humor, and inside jokes." },
  { id: "apology", label: "🩹 Soft Apology", desc: "Gentle, tender apologies and reassurance." },
  { id: "vintage", label: "🕰️ 1940s Vintage", desc: "Like written under lamplight during wartime." }
];

export default function AIAssistantModal({
  onClose,
  onApply,
  defaultRecipient = "",
  defaultSender = ""
}: AIAssistantModalProps) {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("romantic");
  const [recipient, setRecipient] = useState(defaultRecipient);
  const [sender, setSender] = useState(defaultSender);
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please describe what you want to write about!");
      return;
    }

    setLoading(true);
    setError(null);
    setDraft("");

    try {
      const response = await fetch("/api/write-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          tone,
          recipient,
          sender
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      setDraft(data.letter);
    } catch (err: any) {
      console.error(err);
      
      // Fallback local mock draft if API key is not set so the experience remains smooth and fun!
      const fallbackTemplates: { [key: string]: string } = {
        romantic: `Dearest ${recipient || "Love"},\n\nI was sitting here thinking about our trip, and how much you mean to me. You have this incredible way of making even the most ordinary days feel like a scene from a beautiful movie.\n\nEvery time you laugh, my whole world aligns. I am so lucky to have you as my partner, my best friend, and my greatest adventure.\n\nAlways yours,\n${sender || "Me"}`,
        poetic: `Dearest ${recipient || "My Sun"},\n\nIf my love were written in the sky, even the stars would look crowded. You are the quiet poetry in a loud world, the soft melody that plays when the day ends.\n\nI find pieces of you in everything beautiful I touch, every word I read, and every dream I trace in the quiet of midnight.\n\nYours forever,\n${sender || "Your Poet"}`,
        witty: `Hey ${recipient || "Partner in Crime"},\n\nJust a quick digital message to remind you that I love you more than hot coffee, Sunday sleep-ins, and even more than being right in debates (which is a lot).\n\nThanks for eating the burnt toast, laughing at my terrible jokes, and tolerating my obsession with building apps. You are the absolute best.\n\nSweetly yours,\n${sender || "Me"}`,
        apology: `Dearest ${recipient || "Sweetheart"},\n\nI am so sorry about my clumsiness earlier. Sometimes my words get tangled, but please know my heart is always in the right place with you.\n\nThank you for your infinite patience and for holding my hand even when I am difficult. You are my safe place, and I promise to do better.\n\nWith all my love,\n${sender || "Always Me"}`,
        vintage: `My Precious ${recipient || "Darling"},\n\nI write to you under the amber glow of my lamp, wishing more than anything that I could hear your footsteps on the stairs.\n\nThough miles and tasks keep us apart tonight, my thoughts are entirely with you. You are the sweet dream I carry through the heavy hours of daylight.\n\nUntil we meet again,\n${sender || "Your Devoted"}`
      };

      const selectedFallback = fallbackTemplates[tone] || fallbackTemplates.romantic;
      setDraft(selectedFallback);
      
      // Notify them of fallback mode gently
      setError("Note: Running in local template builder mode (Secret GEMINI_API_KEY is not configured yet). Pre-styled creative templates applied below!");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (draft) {
      onApply(draft);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs select-none">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col p-6 md:p-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-rose-50 text-rose-600 rounded-xl">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <div>
              <h2 className="font-serif text-2xl text-zinc-900 dark:text-zinc-50 tracking-tight leading-none">
                AI Love Letter Writer
              </h2>
              <p className="text-zinc-400 text-xs mt-1">Powered by Google Gemini 3.5 Flash</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto space-y-6 mt-6 select-text">
          {/* Input details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Recipient (To)</label>
              <input
                id="ai-recipient-input"
                type="text"
                placeholder="Sarah, Dearest, My Sun..."
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Sender (From)</label>
              <input
                id="ai-sender-input"
                type="text"
                placeholder="Alex, Your Knight, Anonymous..."
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 text-sm"
              />
            </div>
          </div>

          {/* Tone Grid Selection */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">Select Mood & Vibe</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {TONES.map((t) => (
                <button
                  id={`ai-tone-btn-${t.id}`}
                  key={t.id}
                  onClick={() => setTone(t.id)}
                  className={`p-4 text-left rounded-2xl border transition-all cursor-pointer flex flex-col ${
                    tone === t.id
                      ? "bg-rose-50 border-rose-300 dark:bg-rose-950/20 dark:border-rose-800 text-rose-900 dark:text-rose-100"
                      : "bg-white dark:bg-zinc-800 border-zinc-100 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span className="font-medium text-sm">{t.label}</span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-400 mt-1">{t.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Core Writing Prompt details */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">What is this letter about?</label>
            <textarea
              id="ai-prompt-input"
              rows={3}
              placeholder="E.g., Write a romantic letter thanking her for baking our favorite cupcakes, or apology for forgetting coffee..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-2xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 text-sm leading-relaxed"
            />
          </div>

          {/* Generate Button */}
          <button
            id="ai-generate-btn"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-rose-600 hover:bg-rose-700 disabled:bg-rose-400 text-white rounded-full text-sm font-mono tracking-wider uppercase transition shadow-md cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                Drafting your sweet words...
              </>
            ) : (
              <>
                <Wand2 size={16} />
                Draft Love Letter
              </>
            )}
          </button>

          {/* Errors or Setup Helpers */}
          {error && (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 text-amber-900 dark:text-amber-100 rounded-2xl flex items-start gap-3 text-xs leading-relaxed">
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-600" />
              <div>
                <span className="font-semibold">Notice:</span> {error}
              </div>
            </div>
          )}

          {/* Output Display Canvas */}
          {draft && (
            <div className="space-y-4">
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400">Preview Draft</label>
              <div className="p-6 bg-amber-50/40 dark:bg-zinc-800 border border-amber-900/10 dark:border-zinc-700 rounded-2xl max-h-[300px] overflow-y-auto text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 font-serif whitespace-pre-line relative">
                {draft}
              </div>

              <button
                id="ai-apply-draft-btn"
                onClick={handleApply}
                className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-sm font-mono tracking-wider uppercase transition shadow-md cursor-pointer"
              >
                <Heart size={16} />
                Apply to Stationery Canvas
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
