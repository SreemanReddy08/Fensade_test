# Deploying the website

The site is a static single-page app. `npm run build` produces a `dist/` folder that any static host can serve.

```bash
npm install
npm run build      # → dist/
npm run preview    # check the production build locally
```

Before deploying, replace `https://www.example.com` in `index.html`, `public/robots.txt` and `public/sitemap.xml` with your real domain (Open Graph images need an absolute URL).

## Option A: Vercel

1. Push the project to a GitHub/GitLab/Bitbucket repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Vite** (detected automatically). Build command `npm run build`, output directory `dist`.
4. Add environment variables (Project → Settings → Environment Variables), e.g. `VITE_FORM_ENDPOINT`, `VITE_MODEL_URL`.
5. Deploy. Add your custom domain under **Settings → Domains**.

CLI alternative: `npx vercel` then `npx vercel --prod`.

## Option B: Netlify

`netlify.toml` is included (build command, publish folder, long-term caching for assets, models and the Draco decoder).

1. **Add new site → Import an existing project** and pick the repository, or drag-and-drop the `dist/` folder into the Netlify dashboard for a quick manual deploy.
2. Set environment variables in **Site configuration → Environment variables**.
3. Add your domain in **Domain management**.

CLI alternative: `npx netlify-cli deploy --build` then `npx netlify-cli deploy --build --prod`.

## Option C: Cloudflare Pages

1. **Workers & Pages → Create → Pages → Connect to Git**.
2. Framework preset **Vite**, build command `npm run build`, output `dist`.
3. Add environment variables, then deploy.

## Option D: any web host (cPanel, Hostinger, S3, nginx…)

Upload the **contents** of `dist/` to the web root (e.g. `public_html/`). Make sure the server sends:

- `application/wasm` for `.wasm` files (Draco decoder)
- `model/gltf-binary` for `.glb` files (most servers handle this already)
- long cache headers for `/assets/*` (file names are content-hashed)

If the site lives in a sub-folder (e.g. `example.com/studio/`), set `base: '/studio/'` in `vite.config.js` and rebuild.

## Connecting the contact form

The form runs in **demo mode** (it says clearly that nothing was sent) until you set an endpoint that accepts a JSON `POST`:

```bash
# .env.local, or your host's environment variables
VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

Services that work without a backend: Formspree, Getform, Basin, FormSubmit, or a Netlify/Vercel serverless function that emails you. The payload is:

```json
{ "name": "", "email": "", "phone": "", "projectType": "", "message": "", "source": "website" }
```

Also fill in `email` and `whatsapp` in `src/config/site.js` to enable the WhatsApp and email buttons.

## Environment variables and secrets

Every `VITE_*` variable is embedded in the public JavaScript bundle. Only put **public** keys there (form IDs, map keys restricted by domain, analytics IDs). Anything secret (SMTP passwords, private API keys) must live in a serverless function, never in `VITE_*`.

## Performance checklist before launch

- Model compressed with Draco + WebP/KTX2 textures (see MODEL.md), ideally under 5 MB
- Images converted to WebP/AVIF at the sizes in IMAGES.md
- Run Lighthouse (Chrome DevTools → Lighthouse) on mobile; aim for good LCP by keeping the hero image/fallback light
- Test on a real mid-range Android phone and an iPhone; try `/?tier=low` to check the fallback
- Check `prefers-reduced-motion` (macOS: System Settings → Accessibility → Display → Reduce motion)
