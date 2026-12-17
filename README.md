# Suhail Parray — Senior Data Engineer Portfolio (React + Vite + Tailwind + Three.js)

A modular, dynamic, recruiter-ready portfolio built with **React 18**, **Vite**, **Tailwind CSS**, **Three.js**, and **Lucide Icons**.

## Features
- **Single-source-of-truth data layer** (`src/data/portfolioData.js`) — update resume links, experience, projects, or skills in one place.
- **Interactive 3D Data-Network Background** (`ThreeBackground.jsx`) powered by Three.js with mouse parallax & scroll depth.
- **Dark / Light High-Contrast Theme** persisted in `localStorage`.
- **Dynamic Experience & Skills Filtering** — filter technical arsenal by category or search term.
- **Interactive Project Details Modal** with 3D card tilt on desktop.
- **Recruiter Fast-Track Modal** with 60-second executive pitch and one-click clipboard copy.
- **Direct Contact & Interview Request Form** with copy-to-clipboard toast feedback and pre-filled `mailto:` dispatch.

## Quick Start (VS Code)
1. Extract this folder and open it in **VS Code**.
2. Open the integrated terminal (`Ctrl + ~`) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Visit `http://localhost:5173` in your browser.

## Before Deploying
Open `src/data/portfolioData.js` and update:
- `profile.resumeUrl` (your Google Drive / hosted ATS resume URL)
- `profile.linkedinUrl`
- `profile.githubUrl`

## Build for Production
```bash
npm run build
npm run preview
```
Deploy the generated `dist/` folder to **Vercel**, **Netlify**, or **GitHub Pages**.
