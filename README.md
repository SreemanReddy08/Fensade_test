# Fensade Design Studio: 3D architecture website

An immersive, scroll-driven 3D website for **Fensade Design Studio**, led by founder and architect **Anuroop Reddy**, serving **Hyderabad, Warangal and Karimnagar, Telangana, India**.

Built with React 19, Vite, Three.js, React Three Fiber, Drei, GSAP + ScrollTrigger, Lenis smooth scrolling, React Three Postprocessing and Tailwind CSS v4.

> ⚠️ **Placeholders.** All projects, images, contact details, statistics and the 3D villa are clearly marked **placeholders**. Nothing on the site is a real project, phone number, email, award or client. See the [placeholder checklist](#placeholder-checklist) before going live.

---

## 1. Install and run

Requirements: **Node.js 20.19+ or 22.12+** (check with `node -v`) and npm.

```bash
cd fensade-site
npm install          # install dependencies
npm run dev          # start the dev server → http://localhost:5173
npm run build        # production build → ./dist
npm run preview      # serve the production build locally → http://localhost:4173
```

Optional environment variables: copy `.env.example` to `.env.local` and fill in what you need (model URL, form endpoint, future API keys). Restart `npm run dev` after editing it.

Useful URL switches while developing:

| URL | What it does |
| --- | --- |
| `/?debug` | Camera debug mode: OrbitControls, keyframe markers, copy camera coordinates with **C** ([docs/CAMERA.md](docs/CAMERA.md)) |
| `/?tier=low` | Simulate a low-powered device (static image fallback + "Load interactive 3D" button) |
| `/?tier=none` | Simulate no WebGL |
| `/?tier=mid` | Mobile-quality 3D (no post-processing, smaller shadows) |

## 2. What's inside

| Section | Highlights |
| --- | --- |
| Loading screen | Text wordmark, progress counter tied to real 3D loading, curtain transition |
| Navigation | Transparent → frosted on scroll, hides on scroll down, active-section underline, full-screen mobile menu (Esc, focus handling) |
| Hero | Full-screen 3D villa, mouse parallax camera, GSAP masked headline reveal, CTAs |
| 3D walkthrough | 5 scroll scenes (exterior approach, entrance, living area, interior details, final overview). Scroll drives camera position/target/FOV, model rotation and scale, sun and interior light intensity, an opening pivot door, text panels and section fades |
| About | Split layout, clip-path image reveal, parallax frame, five design principles |
| Projects | Category filter, animated cards, hover image zoom, full-screen accessible project view |
| Featured walkthrough | Pinned section: floor plan draws itself, elevation, material swatches, interior render reveal, progressive info panels |
| Services | Pinned horizontal scroll on desktop, stacked cards on mobile |
| Process | Scroll-filled timeline with seven stages |
| Materials | Scroll-driven horizontal gallery with procedural textures and hover details |
| Locations | Animated schematic map (approximate city positions, clearly labelled) |
| Contact | Validated form (demo mode until an endpoint is set), WhatsApp + email CTAs, footer |

Also: custom desktop cursor, page-transition curtain for navigation, film grain, `prefers-reduced-motion` support everywhere, SEO + Open Graph + JSON-LD metadata, skip link, keyboard-accessible controls.

## 3. Folder structure

```
fensade-site/
├─ index.html                 SEO, Open Graph, JSON-LD, fonts
├─ .env.example               environment variables (copy to .env.local)
├─ public/
│  ├─ draco/                  Draco decoder (local copy, no CDN needed)
│  ├─ models/sample-villa.glb Draco-compressed sample GLB (export of the placeholder villa)
│  ├─ images/projects/        placeholder project "renders" (SVG)
│  ├─ images/about/           placeholder studio image
│  ├─ images/scenes/          fallback stills for each camera keyframe (low-power devices)
│  └─ og-image.jpg            social sharing image
├─ scripts/
│  ├─ copy-draco.mjs          refresh /public/draco after upgrading three
│  └─ generate-placeholders.mjs  regenerate placeholder SVGs
├─ docs/                      MODEL.md, CAMERA.md, IMAGES.md, DEPLOY.md
└─ src/
   ├─ App.jsx, main.jsx
   ├─ config/site.js          ← studio name, founder, contact details, socials (placeholders)
   ├─ data/                   ← projects.js, services.js (services, process, materials), journey.js
   ├─ components/             UI sections (Navbar, LoadingScreen, Hero, Experience, About, Projects,
   │  │                       ProjectModal, FeaturedProject, Services, Process, Materials, Locations,
   │  │                       Contact, Footer, Cursor, PageTransition, SceneFallback)
   │  └─ ui/                  reusable pieces (RevealText, Reveal, ImageReveal, SectionHeading, ...)
   ├─ three/                  3D only (lazy-loaded chunk)
   │  ├─ ArchitectureScene.jsx   Canvas, Suspense, performance, effects
   │  ├─ ArchitecturalModel.jsx  ← GLB loading (set VITE_MODEL_URL) or placeholder villa
   │  ├─ ProceduralVilla.jsx     the placeholder architecture
   │  ├─ cameraKeyframes.js      ← ALL CAMERA COORDINATES
   │  ├─ CameraRig.jsx           damped camera + mouse parallax
   │  ├─ Lights.jsx, Effects.jsx, materials.js, sceneState.js
   │  └─ DebugTools.jsx          ?debug helpers
   ├─ hooks/                  useScrollProgress, useResponsive, useReducedMotion, useDeviceTier
   ├─ lib/                    gsap.js (plugin setup), SmoothScroll.jsx (Lenis), store.js
   └─ styles/globals.css      Tailwind v4 theme tokens (colours, fonts) and base styles
```

## 4. Guides

- **Replace the 3D model** → [docs/MODEL.md](docs/MODEL.md)
- **Find and edit camera coordinates** → [docs/CAMERA.md](docs/CAMERA.md)
- **Add project images and renders** → [docs/IMAGES.md](docs/IMAGES.md)
- **Deploy (Vercel, Netlify, Cloudflare Pages, any static host) and connect the form** → [docs/DEPLOY.md](docs/DEPLOY.md)

## 5. Editing content

| What | Where |
| --- | --- |
| Studio name, founder, email, WhatsApp, address, hours, socials | `src/config/site.js` |
| Projects and featured project | `src/data/projects.js` |
| Services, process stages, materials | `src/data/services.js` |
| 3D walkthrough text | `src/data/journey.js` |
| About text and principles | `src/components/About.jsx` |
| Colours and fonts | `@theme` block in `src/styles/globals.css` |
| SEO / Open Graph | `index.html` |

## Placeholder checklist

Before launch, replace or remove:

- [ ] Email, WhatsApp number, phone, address, hours in `src/config/site.js` (WhatsApp/email buttons stay disabled until set)
- [ ] Social profile URLs in `src/config/site.js`
- [ ] Every project in `src/data/projects.js` (all are `placeholder: true` samples, shown with a "Sample" badge)
- [ ] The featured project copy and drawings (`featuredProject` + `FeaturedProject.jsx`)
- [ ] About text marked `[Editable placeholder]` and the "00" statistics in `About.jsx`
- [ ] Studio/portrait photo in `public/images/about/`
- [ ] The placeholder 3D villa → your GLB (`VITE_MODEL_URL`), then re-frame cameras and re-render fallback stills
- [ ] Remove the "Placeholder 3D model" badge in `Experience.jsx` once the real model is in
- [ ] `example.com` URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml`
- [ ] `VITE_FORM_ENDPOINT` so the contact form actually sends
- [ ] Optional: a real logo in `src/components/ui/Wordmark.jsx` and `public/favicon.svg`
