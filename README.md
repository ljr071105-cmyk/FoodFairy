<p align="center">
  <img src="docs/screenshots/logo.png" width="180" alt="FoodFairy logo">
</p>

<h1 align="center">FoodFairy 🧚‍♀️</h1>
<p align="center">Can't decide what to eat? Let magic choose. 🍕🥑🍜🍰</p>

FoodFairy is a playful, healing-style web app that picks a meal for you based on your mood, MBTI personality type, and zodiac sign. No sign-up, no backend. Just open it and spin.

> **Status:** this is an early demo. It uses a small hand-picked, rule-based food database (16 dishes) to drive the filtering and recommendation logic. An AI-powered recommendation model is planned for a future version.

## Screenshots

| Home | Result | MBTI filter |
|---|---|---|
| <img src="docs/screenshots/home-screen.png" width="260"> | <img src="docs/screenshots/result-card.png" width="260"> | <img src="docs/screenshots/mbti-filter.jpg" width="260"> |

## Features

- 🎭 **Filter by vibe**: mood, MBTI group (Diplomat / Analyst / Sentinel / Explorer), and zodiac element (Fire / Water / Air / Earth)
- 🎲 **Spin Again**: get a new random pick from a 16-dish food database, each tagged with mood, MBTI, constellation, and calories
- ❤️ **Like** and 🔖 **Save** dishes, browsed later from the Favorites collection (persisted with `localStorage`)
- 🔊 Sound design with distinct SFX for clicks, navigation, dropdown selection, and a background ambience that fades in on first interaction
- ✨ Fairy dust cursor trail that changes color based on the selected MBTI group

## Tech stack

Plain HTML, CSS, and vanilla JavaScript. No framework, no build step, no dependencies. State (likes/saves) is kept in the browser via `localStorage`.

## Run locally

Just open `index.html` in a browser. For the best experience (so relative asset/audio paths and browser autoplay policies behave), serve it over a local server instead of `file://`, e.g.:

```bash
npx serve .
# or
python -m http.server
```

## Project structure

```
FoodFairy/
├── index.html
├── style.css
├── script.js
└── assets/assets/
    ├── images/   # dish illustrations
    └── sounds/   # UI sound effects
```
