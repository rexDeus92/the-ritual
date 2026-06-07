# ☕ The Ritual

> *An elite, poetic coffee experience designed for slow-living connoisseurs.*

Welcome to **The Ritual**, a luxury artisanal coffee experience. This application empowers you to explore single-origin microlot offerings, customize roast curves in our thermodynamic simulator, set custom grind requirements, time your extractions using a dynamic digital brew helper, and reserve boutique espresso lounge seats.

It features a server-side **AI Coffee Sommelier** assistant powered by Gemini to curate bespoke recommendations tailored to your sensory profile.

🔗 **Live GitHub Pages Demo:** [https://rexdeus92.github.io/the-ritual/](https://rexdeus92.github.io/the-ritual/)  
🔗 **GitHub Repository:** [https://github.com/rexdeus92/the-ritual](https://github.com/rexdeus92/the-ritual)

---

## ✨ Features Overview

- **🧠 Server-Side AI Coffee Sommelier**: Consult our poetic, elite sensory guide to match flavor palates, acidity thresholds, extraction instruments, or milk pairings with our signature beans.
- **🔥 Interactive Roasting Simulator**: Drag tactile thermal controllers to observe the chemical alchemy of direct-heat roasting and see what aromatic notes are unlocked at light, medium, and dark stages.
- **🛒 Tailored Microlot Bags**: Configure and customize individual single-origin products with precise bag weights, custom grind sizes, and automated recurring delivery discounts.
- **🏎️ Barista-Brewed Popular Picks**: Add delicate, hot ready-to-sip espresso bar creations straight to your local checkout.
- **⏱️ Digital Symmetrical Brew Timer**: An interactive digital pouring timer customized with sensory stepping instructions for Hario V60 Pour Overs, French Presses, and Aeropresses.
- **🕯️ Boutique Reservation Hub**: Secure private bar and lounge seats in our international dark-stone sanctuaries.
- **🛍️ Complete Frictionless Checkout**: Multi-step checkout layout with real-time tax/shipping calculations and encrypted card submission.

---

## 🛠️ Built With

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS
- **Transitions/Animations**: Motion (Framer Motion)
- **Icons**: Lucide React
- **Backend API Server**: Node.js & Express (used for secure, server-side Gemini API calls)
- **Generative AI**: `@google/genai` (utilizing `gemini-3.5-flash`)

---


## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18+) installed.

### 1. Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/rexdeus92/the-ritual.git
cd the-ritual
npm install
```

### 2. Environment Variables Setup

Create a `.env` file in the root directory (based on `.env.example`) and add your Gemini API key:

```env
# Create .env and configure:
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Note:** The Gemini API key remains secure on your Node/Express server and is never exposed to the client-side browser.

### 3. Local Development

Run the unified full-stack server (Vite + Express) locally:

```bash
npm run dev
```

The application will launch on [http://localhost:3000](http://localhost:3000).

---

## 📦 Production & Deployment

### Build the Application

Build both the static frontend assets and bundle the server using esbuild:

```bash
npm run build
```

This compiles your frontend into `dist/` and compiles your server into `dist/server.cjs` for pristine high-performance distribution.

### Deploying to GitHub Pages

The project is configured with `gh-pages` and automated base-paths. To build and deploy to your remote gh-pages branch:

```bash
npm run deploy
```

---

## 📜 License

This project is licensed under the Apache-2.0 License.

---
*Deep. Rich. Honest. Brew slowly.*
