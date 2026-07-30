import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const aiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    if (!aiKey) {
      console.warn("GEMINI_API_KEY environment variable is missing. AI features will use fallback responses.");
    }
    aiClient = new GoogleGenAI({
      apiKey: aiKey || "dummy-key-for-fallback",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health Check API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "AstroVerse Server", timestamp: new Date().toISOString() });
});

// 1. Birth Chart Analysis API
app.post("/api/gemini/chart", async (req, res) => {
  try {
    const { name, dob, tob, pob, sunSign, moonSign, ascendantSign } = req.body;
    
    if (!aiKey) {
      return res.json({
        summary: `${name || 'Cosmic Seeker'}, your natal chart reveals a powerful alignment. Your ${sunSign || 'Sun'} core drive combined with ${moonSign || 'Moon'} emotional depth positions you for transformative momentum.`,
        strengths: ["High intuition and emotional intelligence", "Natural strategic foresight", "Magnetism in interpersonal dynamics"],
        growthAreas: ["Pacing energy to avoid burnout", "Setting boundaries in emotional partnerships"],
        geminiModelUsed: "fallback-mode",
        luckyElements: { color: "Royal Indigo", number: 7, gemstone: "Amethyst" }
      });
    }

    const ai = getGeminiClient();
    const prompt = `You are AstroVerse AI, a master Vedic and Western astrologer. Generate an insightful natal birth chart reading for ${name || 'User'} born on ${dob || 'Unknown date'} at ${tob || 'Unknown time'} in ${pob || 'Unknown location'}.
Their key placements are Sun in ${sunSign || 'Leo'}, Moon in ${moonSign || 'Scorpio'}, Ascendant in ${ascendantSign || 'Libra'}.

Return a JSON object matching this schema EXACTLY:
{
  "summary": "2-3 sentences of deep cosmic insight",
  "strengths": ["3 key personality strengths"],
  "growthAreas": ["2 key life lessons or growth areas"],
  "luckyElements": {
    "color": "Best color",
    "number": 7,
    "gemstone": "Best gemstone"
  },
  "elementalBalance": {
    "fire": 35,
    "earth": 25,
    "air": 20,
    "water": 20
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ ...parsed, geminiModelUsed: "gemini-3.6-flash" });
  } catch (error: any) {
    console.error("Error in /api/gemini/chart:", error);
    res.status(500).json({
      error: "Failed to generate chart reading",
      details: error.message,
    });
  }
});

// 2. Synastry & Compatibility Analysis API
app.post("/api/gemini/synastry", async (req, res) => {
  try {
    const { person1, person2, relationshipType } = req.body;

    if (!aiKey) {
      return res.json({
        score: 88,
        chemistryTag: "High Cosmic Resonant",
        summary: `${person1?.name || 'Partner A'} and ${person2?.name || 'Partner B'} display strong elemental synergy. Venus-Mars aspecting creates magnetic physical and emotional cohesion.`,
        harmonyPoints: ["Intellectual alignment and shared vision", "Balanced Saturn aspect providing stability"],
        frictionPoints: ["Mercury square Mercury requires clear communication during conflicts"],
        actionableAdvice: "Plan weekly open dialogue sessions under Jupiter transits to harmonize goals."
      });
    }

    const ai = getGeminiClient();
    const prompt = `Analyze astrological synastry compatibility between:
Person 1: ${person1?.name || 'Person A'} (${person1?.sunSign || 'Aries'} Sun, ${person1?.moonSign || 'Cancer'} Moon)
Person 2: ${person2?.name || 'Person B'} (${person2?.sunSign || 'Leo'} Sun, ${person2?.moonSign || 'Scorpio'} Moon)
Relationship Context: ${relationshipType || 'Romantic Connection'}

Return a JSON object:
{
  "score": 88,
  "chemistryTag": "Deep Soulmate Connection",
  "summary": "Detailed summary of their planetary synergy",
  "harmonyPoints": ["2 major friction-free harmonic areas"],
  "frictionPoints": ["1 or 2 growth tension points"],
  "actionableAdvice": "Strategic advice for their bond"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Error in /api/gemini/synastry:", error);
    res.status(500).json({ error: "Failed to generate synastry reading", details: error.message });
  }
});

// 3. Daily Transit Micro-Guidance API
app.post("/api/gemini/transit", async (req, res) => {
  try {
    const { sunSign, date } = req.body;

    if (!aiKey) {
      return res.json({
        sign: sunSign || "Aries",
        vibeRating: "9.2/10",
        headline: "Jupiter Trine Natal Sun: Expansion & Fortuitous Momentum",
        audioScript: "Greetings Cosmic Voyager! Today's alignment brings a golden window for career boldness. Jupiter's gracious angle invites you to present your pitch with supreme confidence.",
        focusAreas: ["Pitching & Career", "Intuitive Decisions", "Deep Networking"],
        caution: "Avoid hasty financial commitments around Moon square Mars at 4:30 PM."
      });
    }

    const ai = getGeminiClient();
    const prompt = `Generate a high-vibe daily astrological transit report for ${sunSign || 'Leo'} on ${date || 'today'}.
Provide an audio script style guidance, focus areas, and caution points.

Return JSON:
{
  "sign": "${sunSign || 'Leo'}",
  "vibeRating": "8.8/10",
  "headline": "Short snappy transit headline",
  "audioScript": "40-word spoken voice script for daily audio forecast",
  "focusAreas": ["3 focus areas"],
  "caution": "1 key caution time or aspect"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Error in /api/gemini/transit:", error);
    res.status(500).json({ error: "Transit fetch error", details: error.message });
  }
});

// 4. AI Orbit Chat Consultation API
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history, userProfile } = req.body;

    if (!aiKey) {
      return res.json({
        reply: `Based on your ${userProfile?.sunSign || 'Sun sign'} placements and current Saturn transit, this is a pivotal moment for structural clarity. Focus on consolidating your core projects before Mercury turns retrograde next week! Would you like me to book a 1-on-1 session with expert astrologer Acharya Vikram for a deep palmistry reading?`,
        suggestedNextActions: ["Book 1-on-1 Astrologer", "Generate Synastry Chart", "View Planetary Ephemeris"]
      });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are AstroVerse AI Companion, a sophisticated, compassionate, and precise AI Astrologer built by AstroLive.
You speak with high emotional intelligence, deep astrological authority (blending Vedic Jyotish & Western Placidus/Whole Signs), and actionable wisdom.
User Context:
Name: ${userProfile?.name || 'Seeker'}
Sun Sign: ${userProfile?.sunSign || 'Scorpio'}
Moon Sign: ${userProfile?.moonSign || 'Aries'}
Ascendant: ${userProfile?.ascendantSign || 'Libra'}

Keep replies concise (2-3 paragraphs max), engaging, and suggest seamless transitions to AstroLive's human expert astrologers when complex chart rectifications or critical life decisions arise.`;

    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        contents.push({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.text }] });
      }
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
      },
    });

    res.json({
      reply: response.text,
      suggestedNextActions: ["Connect with Expert Astrologer", "Calculate Synastry Compatibility", "Explore Daily Transit Audio"]
    });
  } catch (error: any) {
    console.error("Error in /api/gemini/chat:", error);
    res.status(500).json({ error: "AI Chat failed", details: error.message });
  }
});

// Start Express Server with Vite integration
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
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 AstroVerse Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
