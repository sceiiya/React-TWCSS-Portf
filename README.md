# Sceiiya's Mini Projects

A collection of React + Tailwind CSS practice projects, including the upgraded Meme Generator, two Scoreboard implementations, and a digital business card.

**Live demo:** https://sceiiya-mini-projects.vercel.app/meme-generator

## Routes

| Route | Project |
|-------|---------|
| `/` | Homepage with studio branding and a Start Creating CTA |
| `/meme-generator` | Meme Generator |
| `/scoreboard` | Scoreboard |
| `/scoreboard2` | Scoreboard built with the Context API |

## Meme Generator

- Live template picker with a random template generator; falls back to a built-in template set if live templates fail to load
- Custom image upload (PNG, JPEG, WebP, GIF) via file picker or drag and drop anywhere on the page
- Top, bottom, and custom/middle text fields with an instant canvas preview
- Text styling: font size, outline width, text color, outline color, and an uppercase toggle
- Export the finished meme as a PNG download, copy it to the clipboard, or share it with the Web Share API
- CORS-safe image loading through the `/api/meme-image` serverless proxy, which only allows HTTPS images from Imgflip hosts
- Homepage at `/`, custom SVG favicon, and per-route SEO metadata
- Mobile-responsive layout

## Tech Stack

- React 18
- Vite (SWC plugin)
- Tailwind CSS v3
- React Router DOM v6
- HTML Canvas for meme rendering and PNG export
- Vercel Serverless Function (`api/meme-image.js`)
- ESLint

## Local Development

Requires Node.js 18+.

```bash
git clone https://github.com/sceiiya/React-TWCSS-Portf.git
cd React-TWCSS-Portf
git checkout prime

npm install
npm run dev
```

The `/api/meme-image` proxy runs on Vercel; use `npx vercel dev` to run it locally.

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm run dev` | `vite` | Start the development server |
| `npm run build` | `vite build` | Build to `dist/` |
| `npm run preview` | `vite preview` | Preview the production build |
| `npm run lint` | `eslint src --ext js,jsx ...` | Run ESLint |

## Environment Variables

None required.

## Deployment

Deployed on Vercel. `vercel.json` rewrites all non-`/api` paths to `index.html` so direct links to routes like `/meme-generator` work.
