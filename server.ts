import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini AI client only when requested
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured in Secrets / environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Route for AI Letter Generation
app.post("/api/write-letter", async (req, res) => {
  try {
    const { prompt, tone, recipient, sender } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "A writing prompt is required." });
    }

    let ai;
    try {
      ai = getGeminiClient();
    } catch (keyError: any) {
      console.warn("Gemini Client initialization failed:", keyError.message);
      return res.status(403).json({
        error: "API key missing. Please add your GEMINI_API_KEY in the Secrets panel (Settings > Secrets) to enable AI letter writing!"
      });
    }

    const systemInstruction = `You are a world-class rom-com writer, poet, and digital Cyrano de Bergerac.
Your goal is to help users write beautiful, touching, and personalized digital love letters, matching their exact instructions and requested tone.
The output should be formatted as a ready-to-paste beautiful letter.
Do not include any preambles, extra commentary, markdown bolding around the letter, or explanations before/after the letter.
Return ONLY the raw letter content (with natural line breaks, standard salutation, body paragraphs, and sign-off).`;

    const modelPrompt = `Write a digital letter with the following parameters:
- Recipient: "${recipient || 'My Love'}"
- Sender: "${sender || 'Your Partner'}"
- Mood/Tone: "${tone || 'romantic'}"
- Specific details or prompt: "${prompt}"

Make it feel deeply authentic, expressive, and carefully crafted. Avoid generic AI cliches. Use evocative, heartfelt language that matches the theme. Ensure there are clear paragraphs.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: modelPrompt,
      config: {
        systemInstruction,
        temperature: 0.85,
      },
    });

    const text = response.text || "Dearest, \n\nI sat down to write you a letter, but words seemed to fail me. You are simply wonderful.\n\nForever yours.";
    return res.json({ letter: text });
  } catch (err: any) {
    console.error("Error in /api/write-letter:", err);
    return res.status(500).json({ error: "Something went wrong generating your letter. Please try again." });
  }
});

// Setup Vite Dev server / Production Static server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
