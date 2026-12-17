# BEATVERSE — Feel Every Beat

**Different Moods. Different Worlds. One Destination.**

BEATVERSE is a multi-category music entertainment platform built on top of the original **Tractor Music Player (ट्रॅक्टर वाला)** project using React 19, Vite, Tailwind CSS v4, React Router, and Framer Motion.

---

## Zones & 24 Music Worlds

1. **Vehicle Zone — Feel the Road** *(Emerald Green)*
   - **Tractor** *(Original Tractor Wala mode preserved with `/tractor-horn.mp3`, Marathi/Hindi captions, background slider, and YouTube playlist)*
   - **Truck** *(Night highway aesthetic + synthesized air horn)*
   - **Bus** *(Long-distance scenic journey + double-tone bus horn)*
   - **Car** *(Sports cockpit HUD + turbo chirp)*
   - **Bike** *(Mountain pass theme + exhaust throttle SFX)*
   - **JCB** *(Industrial yellow-and-black design + warning alert SFX)*

2. **Romantic Zone — Feel the Love** *(Rose Pink)*
   - **Love Songs**, **Heartbreak** *(rain overlay)*, **Late Night Romance** *(moonlight & stars)*, **90s Romance** *(spinning vinyl & crackle)*, **Marathi Love Songs**, **Crush Vibes**

3. **DJ Zone — Feel the Bass** *(Electric Purple)*
   - **Marathi DJ**, **Bollywood DJ**, **Bass Boosted**, **EDM**, **Punjabi DJ**, **Phonk**
   - Includes decorative club equalizer, sweeping safe laser beams, DJ/808 SFX, and **Full-Screen Party Mode** (with Reduced Motion support).

4. **Mood Zone — Feel Yourself** *(Ocean Blue)*
   - **Lo-Fi** *(rainy window ambience)*, **Gym**, **Motivation**, **Devotional** *(temple bell chime)*, **Relax & Sleep**, **Study & Coding**.

---

## Key Features

- **Persistent Global Music Player**: Play/pause, next/prev, seekbar, volume/mute, shuffle, repeat (`off` / `all` / `one`), queue drawer, minimize/expand, full-screen Party Mode, sleep timer, keyboard shortcuts, and Media Session API lock-screen controls.
- **Library & Customization**: Favourites, Recently Played history, Custom Playlists builder, rule-based Smart Recommendations, language filters (`Marathi`, `Hindi`, `Punjabi`, `English`), custom mode backgrounds, theme presets, reduced motion toggle, and voice commands (via browser Web Speech API).
- **PWA Support**: Web app manifest (`public/manifest.webmanifest`) and production service worker (`public/sw.js`).

---

## Setup & Running Locally

```bash
npm ci
npm run dev
```

### Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

### Optional External API Credentials

- **YouTube IFrame Playback**: All 24 modes use the YouTube playlist player **without requiring an API key**.
- **YouTube Data API v3 (`VITE_YOUTUBE_API_KEY`)**: Optional. Set `VITE_YOUTUBE_API_KEY=your_key` in a `.env` file (or paste it in **Settings → YouTube Data API v3**) to enable:
  - Playlist metadata for the configured modes (first 50 items)
  - Live YouTube video search on `/search`

## Install the website

Use Node 22.13+ or 24. Serve the production dist folder over HTTPS at the site root. Configure the server to return index.html for client routes. A Netlify redirects file is included. Open the site and choose Install in Chrome or Add to Home Screen in Safari.

The production worker caches the interface and local artwork. YouTube streaming needs internet and an embeddable public playlist. Use the playlist link when a video is restricted. Built-in track labels are sample data. The live player supplies actual titles when available. API keys entered into this frontend are visible to the browser. Restrict any key by API and allowed origin.

This repository contains only the website.
