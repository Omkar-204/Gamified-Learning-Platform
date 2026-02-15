# Roo AI Chatbot

**Project Status:** In Development<br>
**Language:** HTML · CSS · JavaScript

## 📋 Overview
Roo AI is a lightweight floating chat widget that connects to Google Gemini via the Generative Language REST API. The experience mirrors a support-style agent while demonstrating how to surface Gemini responses inside a static site with minimal dependencies.

## 🚀 Features
- Floating action button that expands into a fully featured conversation panel.
- Distinct bot and user bubbles with avatars, timestamps, and subtle motion.
- Auto-resizing message composer; Enter submits, Shift+Enter adds a newline.
- Gemini integration with "Thinking…" state, graceful error recovery, and autoscroll to the latest exchange.
- Configurable model, token limits, and logging flags directly inside the script.

## 🔍 How It Works
1. The UI captures user input from the form and renders it immediately as an outgoing bubble.
2. A placeholder incoming bubble shows a thinking indicator while the Gemini request is in flight.
3. `script.js` posts the payload to the Gemini `generateContent` endpoint using the supplied API key.
4. On success the placeholder is replaced with the model response; failures return friendly error copy and keep the thread intact.

## 💻 Tech Stack
- **HTML5** for structure, ARIA hooks, and widget container.
- **CSS3** with Flexbox, responsive sizing, and motion for expand/collapse transitions.
- **JavaScript (ES6)** for DOM updates, textarea autosizing, async Gemini calls, and state management.

## ✅ Prerequisites
- Google Cloud project with the Generative Language API enabled.
- Gemini API key with access to `models/gemini-flash-latest` (or another supported variant).
- Local static server such as VS Code Live Server, `python -m http.server`, or `npx serve`.

## 🧭 Getting Started
1. Duplicate `.env.example` (or create one) and set `GEMINI_API_KEY`.
2. Update `script.js` to read the API key via environment injection or a proxy as required by your hosting setup.
3. Start a static server in `chatbot/` (`npx serve`, Live Server, etc.).
4. Navigate to `http://localhost:<port>/` and begin chatting with Roo AI.

## ⚙️ Configuration
- `MODEL_NAME` controls which Gemini model is used.
- `MAX_TOKENS`, safety settings, and temperature can be tuned within `script.js`.
- Flip `ENABLE_LOGS` to surface console diagnostics during development.


