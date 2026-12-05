# Aero Platina Technologies Private Limited website

React 18 + TypeScript (strict) + Vite. 100% static, front-end only: no backend, no database, no API of its own.
Host the `dist/` folder on Netlify, Vercel, GitHub Pages or any static host.

> **Read this first: build status.** This project was written in an environment with no network access, so
> `npm install` and `npm run build` could **not** be run before delivery. All 70 source files parse cleanly and every
> `react-icons` import was checked against the real library, but the full TypeScript check, the Vite build and a visual
> check in a browser have **not** been done. Run the commands below once; if `npm run build` reports a type error, it will
> point to the exact line (they are expected to be small, such as a prop type). Please send them back and I will fix them.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

Optional SEO pre-render (every route gets crawlable HTML):

```bash
npx playwright install chromium   # once
npm run build:seo                 # build, then write dist/<route>/index.html
```

## Before launch: things only you can confirm

| Item | Where | Why |
|---|---|---|
| **Phone number** | `src/data/contact.ts` | `+91 636088978` has **9 digits**. Indian mobile numbers have 10. Fix `phoneDisplay`, `phoneTel`, `whatsappNumber`. |
| **Email** | `src/data/contact.ts` | `info@aeroplatinatechnologies.com` is a placeholder. |
| Working hours | `src/data/contact.ts` | Placeholder. |
| Geo coordinates | `src/data/contact.ts` (`geo`) | Not supplied; add `{ lat, lng }` to enrich the LocalBusiness structured data. |
| "Spacenex" spelling | `src/data/customers.ts` | The deck logo reads *Spacenex*; the brief said *Spacenes*. |
| **Zetwerk logo** | `src/data/customers.ts` | Its logo is a vector in the deck and could not be extracted. Add `public/images/customers/zetwerk.webp`, run `python3 scripts/gen-manifest.py`, and uncomment the line. 14 of the 15 customer logos are shown until then. |
| Domain | `src/data/contact.ts` (`website`), `public/sitemap.xml`, `public/robots.txt` | Used for canonical URLs and structured data. |
| Privacy / Terms | `src/pages/Legal.tsx` | Short placeholders. Have them reviewed. |

## Editing content

All text lives in `src/data/` (`company.ts`, `machines.ts`, `team.ts`, `customers.ts`, `gallery.ts`, `chatbot.ts`, `nav.ts`, `seo.ts`, `contact.ts`, `media.ts`). Components never contain copy.

## Replacing images and videos

- Photos live in `public/images/<folder>/name.webp`. Replace a file keeping the same name and the site updates.
- If you change an image's pixel size, regenerate the dimensions used to prevent layout shift:
  `pip install pillow && python3 scripts/gen-manifest.py`
- **The source photos in the deck are small (mostly 300–800 px wide).** Heroes were enlarged and sharpened, but they will look soft on large screens. Replace `public/images/hero/*.webp` and the team portraits with the original high-resolution files for the best result.
- Hero slider: edit `src/data/media.ts`. Videos are `public/videos/hero-1o.mp4/.webm` and `hero-2o.mp4/.webm` with `*-poster.webp`. **They are placeholders** (slow-zoom clips made from your facility photos). Drop real footage in with the same names, or change the paths. Videos are muted, looping, `playsInline`, lazy, and are not loaded when the visitor prefers reduced motion.
- Favicons, OG image: `public/` (`favicon.ico`, `icon-*.png`, `og-image.png`, generated from your logo).

## Enquiry form (no backend)

Copy `.env.example` to `.env` and choose one provider with `VITE_FORM_PROVIDER`:

- **EmailJS** (default): create a service and a template with the variables `from_name`, `from_email`, `phone`, `message`, `to_email`, then set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
- **Web3Forms**: set `VITE_FORM_PROVIDER=web3forms` and `VITE_WEB3FORMS_ACCESS_KEY`.
- **Formspree**: set `VITE_FORM_PROVIDER=formspree` and `VITE_FORMSPREE_ENDPOINT`.

If keys are missing, the form opens the visitor's mail app (`mailto:`) as a fallback. A hidden honeypot field filters most bots. On Netlify/Vercel add the same variables in the site's environment settings, then redeploy (they are baked in at build time).

## Chatbot

Rule-based, no API. Intents and answers are in `src/data/chatbot.ts` (`INTENTS`, `FAQS`, `SUGGESTIONS`). Matching handles multi-word phrases and one-letter typos. The same FAQs feed the on-page FAQ and the `FAQPage` structured data.

## 360° machine viewer

- Six machines (Haas UMC 750 SS, Haas VF-5XT/40, Haas VM 6, Hyundai WIA KF4600 II, DX 200, Carl Zeiss Contura G2) with auto-rotate, drag, scroll/pinch zoom, zoom +/-, reset, fullscreen, play/pause, an auto-sliding carousel and an animated "How it works" timeline.
- **The built-in models are simplified procedural 3D shapes written in code** (`src/components/three/ProceduralMachine.tsx`). They illustrate each machine type and animate door, spindle, table, cradle, tool changer and CMM probe, but they are not exact replicas. Use real models for a faithful look (below).
- The three.js code is a separate lazy chunk that loads only when the section nears the viewport. If WebGL is unavailable, a photo (or the image-sequence viewer) is shown instead.

### Adding 3D models (`.glb`)

Put files in `public/models/` using these names and they are picked up automatically, with the procedural model as fallback:
`haas-umc-750-ss.glb`, `haas-vf-5xt-40.glb`, `haas-vm-6.glb`, `hyundai-wia-kf4600-ii.glb`, `dx-200.glb`, `carl-zeiss-contura-g2.glb`. Names are set in `src/data/machines.ts` (`modelUrl`). Models are centred and scaled automatically.

Blender workflow:
1. Model at real scale (metres), origin near the floor centre, Z up.
2. Name moving parts clearly (`Door`, `Spindle`, `Table`) for future animation.
3. Apply transforms: select all, `Ctrl+A`, All Transforms.
4. Keep it light: under about 100k triangles, 1–2k textures, merge small parts.
5. Export: File > Export > glTF 2.0 (`.glb`), enable Compression (Draco), Apply Modifiers, +Y Up.
6. Draco-compressed files are decoded by `drei` (the decoder is fetched from a CDN). For fully offline hosting, copy a Draco decoder into `public/draco/` and call `useGLTF.setDecoderPath('/draco/')`.

Image-sequence alternative: export frames as `public/images/360/<machine>/frame-001.webp …`, then add `frames: { basePath: '/images/360/<machine>', count: 36, ext: 'webp' }` to that machine in `src/data/machines.ts`. The `Rotate360` component is used when WebGL is unavailable.

## SEO

`react-helmet-async` per page (unique title under 60 characters, description under 160, canonical, Open Graph, Twitter), `lang="en-IN"`, JSON-LD (Organization/Manufacturer/LocalBusiness, WebSite, BreadcrumbList, FAQPage), `sitemap.xml`, `robots.txt`, semantic landmarks, one H1 per page, skip link. Target keywords are listed in `src/data/seo.ts`.

## Deploy

- **Netlify**: build `npm run build`, publish `dist`. `public/_redirects` handles SPA routing.
- **Vercel**: framework Vite. `vercel.json` handles routing.
- **GitHub Pages**: build, publish `dist`, and copy `dist/index.html` to `dist/404.html` for deep links.

## Notes on the stack

- Styling is token-based plain CSS (`src/styles/`), not Tailwind. Colours come from the logo (`tokens.css`).
- Fonts: Philosopher for headings, nav, buttons, labels and stat numbers; PT Serif for body text.
- Icons: `react-icons` throughout (Lucide, Game Icons, Material, Tabler, Font Awesome 6 for WhatsApp).
- GSAP was not added; Framer Motion and CSS cover all animation.
- Testing breakpoints 360, 390, 768, 1024, 1280, 1536, 1920 is still to be done in your browser.
