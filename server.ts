/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it in Settings > Secrets in AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API route
app.post("/api/sommelier", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "No message provided." });
    }

    const ai = getGemini();

    const formattedContents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        formattedContents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      }
    }
    formattedContents.push({ role: 'user', parts: [{ text: message }] });

    const systemInstruction = 
      "You are 'The Ritual Coffee Sommelier', an elite, poetic coffee specialist. You represent 'The Ritual', a luxury artisanal roastery.\n\n" +
      "Advise the client on coffee blends from 'The Ritual' range:\n" +
      "1. Midnight Velvet: Sumatra Mandheling, Dark Roast, notes of Dark Cocoa, Cedarwood, Black Cherry. Velvety, low acidity. Perfect for massive body lovers.\n" +
      "2. Equator Mist: Sidamo, Ethiopia, Light Roast, notes of Jasmine, Blueberry, Bergamot Tea. High citrusy acidity, tea-like.\n" +
      "3. Cacao Sol: Huila, Colombia, Medium Roast, notes of Milk Chocolate, Toasted Caramel, Almond. Balanced, crisp, silky.\n" +
      "4. Monsoon Malabar: Karnataka, India, Medium Roast, notes of Earthy Spice, Nutmeg, Malt & Tobacco. Very heavy body, extremely low acidity.\n\n" +
      "Provide answers that are sensory, highly professional, polite, and elegant. Recommend grind size (Whole Bean, Espresso, Drip, Pour Over, French Press) and brewing guides (Pour Over, French Press, Aeropress) based on their interest. Be exceptionally direct, helpful, and avoid lists of generic advice. Write beautifully like an editorial review.";

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: result.text });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: err.error?.message || err.message || "Failed to communicate with AI Sommelier." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
