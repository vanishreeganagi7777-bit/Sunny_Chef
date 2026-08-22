# 🍳 SunnySide AI (Sunny_Chef) - Intelligent Breakfast Recipe Selector

> A modern, soft-toned, interactive AI Breakfast Recipe Selector web application that turns available ingredients into gourmet morning recipes with step-by-step instructions, nutrition breakdowns, chef tips, and guided cooking timers.

![SunnySide AI Banner](https://img.shields.io/badge/SunnySide-AI%20Breakfast%20Companion-E28434?style=for-the-badge&logo=egg&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## 🌟 Key Features

- **🥬 Interactive Kitchen Pantry Manager**:
  - Categorized pantry taxonomy (*Staples, Dairy & Eggs, Fruits & Berries, Veggies & Greens, Meats & Proteins, Nuts & Sweeteners*).
  - Quick-toggle chips and custom ingredient input with dynamic count.
- **🥑 Dietary & Lifestyle Filters**:
  - Instant filters for *High Protein*, *Under 10 Mins*, *Vegetarian*, *Vegan*, *Sweet*, *Savory*, *Gluten-Free*, and *Low Carb*.
- **👨‍🍳 Chef Sunny AI Companion**:
  - Intelligent recipe matching and live dynamic culinary synthesis.
  - Conversational chat with markdown formatting, animated typing, and follow-up suggestion chips.
  - Built-in ingredient substitution lookup for common breakfast staples.
  - Works 100% offline out of the box, with optional **Google Gemini API Key** support in settings.
- **🥞 Rich Interactive Recipe Cards**:
  - Macro and nutrition ribbon (*Calories, Protein, Carbs, Fat, Prep & Cook Time, Difficulty*).
  - Real-time **Servings Scaler** adjusting ingredient quantities dynamically.
  - Interactive ingredients checklist with strike-through states.
  - Pro chef tips and in-step timer triggers.
  - One-click copy, print, and save to favorites.
- **⏱️ Guided Fullscreen Cooking Mode**:
  - Step-by-step distraction-free cooking interface.
  - Animated SVG circular countdown timer with Start/Pause/Reset.
  - Integrated **Web Audio API** gentle morning chime when timers finish.
- **🎨 Soft Morning Aesthetics**:
  - Soft warm color palette (creamy buttermilk, honey gold, sage green, soft peach).
  - Toggleable **Cozy Candlelight Mode** for night or low-light viewing.
  - Fully responsive on desktop, tablet, and mobile devices.

---

## 🚀 Quick Start

### Option 1: Direct in Browser
Simply double-click or open `index.html` in any modern web browser!

### Option 2: Local Node.js Server
1. Make sure [Node.js](https://nodejs.org) is installed.
2. Run:
   ```bash
   node server.js
   ```
3. Open `http://localhost:3001` (or the port shown in the console) in your browser.

---

## 📁 Project Structure

```
Sunny_Chef/
├── index.html        # Semantic HTML5 app structure and modals
├── styles.css        # Soft morning design system, themes, and animations
├── recipes-data.js   # 12 breakfast recipes database and pantry taxonomy
├── ai-engine.js      # Chef Sunny AI matching and generative synthesis
├── app.js            # Main application controller, timers, audio, and UI
├── server.js         # Lightweight zero-dependency static server
└── README.md         # Documentation
```

---

## 💡 Tech Stack
- **HTML5 & CSS3** (Vanilla, CSS custom properties, glassmorphism, flexbox/grid)
- **JavaScript (ES6+)**
- **Web Audio API** (Synthesized pleasant morning alert chime)
- **Web Speech API** (Voice dictation support)
- **LocalStorage API** (Persistent saved favorites & theme preference)

---

## 📄 License
MIT License. Created with ❤️ for breakfast lovers everywhere!
