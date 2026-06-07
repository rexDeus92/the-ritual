var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var aiClient = null;
function getGemini() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it in Settings > Secrets in AI Studio.");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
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
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      }
    }
    formattedContents.push({ role: "user", parts: [{ text: message }] });
    const systemInstruction = "You are 'The Ritual Coffee Sommelier', an elite, poetic coffee specialist. You represent 'The Ritual', a luxury artisanal roastery.\n\nAdvise the client on coffee blends from 'The Ritual' range:\n1. Midnight Velvet: Sumatra Mandheling, Dark Roast, notes of Dark Cocoa, Cedarwood, Black Cherry. Velvety, low acidity. Perfect for massive body lovers.\n2. Equator Mist: Sidamo, Ethiopia, Light Roast, notes of Jasmine, Blueberry, Bergamot Tea. High citrusy acidity, tea-like.\n3. Cacao Sol: Huila, Colombia, Medium Roast, notes of Milk Chocolate, Toasted Caramel, Almond. Balanced, crisp, silky.\n4. Monsoon Malabar: Karnataka, India, Medium Roast, notes of Earthy Spice, Nutmeg, Malt & Tobacco. Very heavy body, extremely low acidity.\n\nProvide answers that are sensory, highly professional, polite, and elegant. Recommend grind size (Whole Bean, Espresso, Drip, Pour Over, French Press) and brewing guides (Pour Over, French Press, Aeropress) based on their interest. Be exceptionally direct, helpful, and avoid lists of generic advice. Write beautifully like an editorial review.";
    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });
    res.json({ text: result.text });
  } catch (err) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: err.error?.message || err.message || "Failed to communicate with AI Sommelier." });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
//# sourceMappingURL=server.cjs.map
