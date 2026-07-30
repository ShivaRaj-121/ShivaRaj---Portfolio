<<<<<<< HEAD
# Shivarajgouda Piddanagoudra — Portfolio

A fully animated React.js portfolio built from your resume, using Vite.

## Design concept
The signature visual in the hero section is an animated **request pipeline** —
glowing dots flow down through React → Django REST API → MySQL/ML → Gemini AI,
literally illustrating your full stack. Skill logos use the free [Devicon](https://devicon.dev)
icon set loaded via CDN, colored to match each technology's real brand.

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production build is output to the `dist/` folder — you can deploy that folder
directly to Vercel, Netlify, GitHub Pages, or any static host.

## Before you deploy — update these

1. **LinkedIn & GitHub links** — in `src/components/Contact.jsx`, replace the `href="#"`
   placeholders for LinkedIn and GitHub with your real profile URLs.
2. **Project links** — if you want "live demo" / "source code" links on your project
   cards, add them to `src/data/projects.js` and wire buttons in `Projects.jsx`.
3. **Resume PDF** — drop your resume PDF into `public/` (e.g. `public/resume.pdf`) and
   link a "Download Resume" button to `/resume.pdf` if you'd like one.
4. **Favicon** — `public/favicon.svg` is a placeholder monogram; swap it for your own mark if desired.

## Project structure

```
src/
  components/     Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer
  data/           skills.js, projects.js — edit these to update content
  hooks/          useReveal.js — scroll-reveal animation hook
  index.css       design tokens (colors, type) + global styles
```

## Tech used
React 18 + Vite, plain CSS (no framework), Devicon for skill logos, IntersectionObserver
for scroll-reveal animations, and inline SVG `animateMotion` for the hero pipeline animation.
No paid dependencies — `npm install` only pulls React, Vite and the React plugin.
=======
# ShivaRaj---Portfolio
Personal Build Portfolio Website
>>>>>>> 422e977847360ae1bf72737ca8fac34a3ed8906e
