# Adding project images and architectural renders

## Where images go

| Use | Folder | Referenced from |
| --- | --- | --- |
| Project covers + galleries | `public/images/projects/` | `src/data/projects.js` (`cover`, `gallery`) |
| About section photo | `public/images/about/` | `src/components/About.jsx` |
| Featured project interior render | `public/images/projects/` | `src/components/FeaturedProject.jsx` (`Stage name="detail"`) |
| 3D fallback stills | `public/images/scenes/` | automatic, by keyframe id |
| Social sharing image (1200×630) | `public/og-image.jpg` | `index.html` |

Files in `public/` are served from the site root, so `public/images/projects/villa-01.webp` is referenced as `/images/projects/villa-01.webp`.

## Recommended formats and sizes

| Image | Ratio | Size | Format |
| --- | --- | --- | --- |
| Project cover (grid) | 4:5 | 1200 × 1500 | WebP or AVIF, quality 75–80 |
| Project gallery / modal hero | 4:3 or 4:5 | 2000 px long edge | WebP / AVIF |
| About photo | 4:5 | 1200 × 1500 | WebP |
| Fallback stills | 16:9 | 1920 × 1080 | JPG / WebP |
| OG image | 1.91:1 | 1200 × 630 | JPG |

Convert and resize from the command line, for example with [sharp-cli](https://github.com/vseventer/sharp-cli) or `squoosh`:

```bash
npx sharp-cli -i render.png -o public/images/projects/villa-01.webp resize 1600 --format webp --quality 78
```

Keep originals (TIFF/PNG renders) out of the repository; only commit web-sized files.

## Adding a project

Open `src/data/projects.js` and add (or edit) an entry:

```js
{
  id: 'banjara-hills-residence',          // unique, URL-safe
  placeholder: false,                      // ← remove the "Sample" badge
  title: 'Banjara Hills Residence',
  category: 'Residential',                 // one of: Residential, Villas, Interiors, Commercial, Conceptual
  location: 'Hyderabad',
  year: '2025',
  status: 'Completed',
  area: '4,200 sq ft',
  cover: '/images/projects/banjara-cover.webp',
  gallery: ['/images/projects/banjara-cover.webp', '/images/projects/banjara-02.webp', '/images/projects/banjara-03.webp'],
  summary: 'One or two sentences about the project.',
  highlights: ['Highlight one', 'Highlight two', 'Highlight three'],
}
```

The first gallery image is used as the large image in the project view; the rest appear below it. Categories come from the `categories` array at the top of the same file. Add a new category there if you need one.

## Avoiding layout shift

Every `<img>` in the project has `width`/`height` attributes and sits in a box with a fixed `aspect-ratio`, so the page never jumps while images load. If you use a different ratio, change the `aspect-[4/5]` classes in `Projects.jsx` / `ProjectModal.jsx` or the `width`/`height` props of `ImageReveal`.

Images below the fold use `loading="lazy"` and `decoding="async"`.

## Material photographs

The Materials section and featured swatches currently use generated SVG textures (`src/components/ui/MaterialTexture.jsx`). To use photos, replace `<MaterialTexture type={m.texture} … />` with:

```jsx
<img src={`/images/materials/${m.id}.webp`} alt={m.name} width="900" height="1200" loading="lazy" className="h-full w-full object-cover" />
```

## 3D previews instead of images

A card can show a small live 3D preview instead of an image by rendering a second `<Canvas>` with `<View>` from Drei. Use this sparingly: each live canvas costs GPU time, especially on phones. Pre-rendered turntable videos (`<video autoplay muted loop playsinline>`, H.264/WebM, under 2 MB) are a cheaper alternative.

## Regenerating placeholder images

`npm run placeholders` rewrites the sample SVGs in `public/images/projects/` and `public/images/about/`. Delete them once real images are in place.
