# Academic Portfolio — Shilpa M. Thomas

A warm, editorial academic portfolio built with **React, TypeScript, Tailwind CSS, and Vite**.

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Editing Personal Content

All portfolio copy, publications, project slots, capability groups, teaching history, and contact links live in one central file:

- `src/data/profile.ts`

### How to Replace Placeholder Projects

In `src/data/profile.ts`, locate `workItems`:

1. Replace the placeholder `title`, `subtitle`, `problem`, `approach`, `contribution`, `outcome`, and `tags` with your real project details.
2. Add a `link` object (`{ label: 'View Repository', url: 'https://...' }`) if you have a public URL.
3. Change `isPlaceholder: true` to `isPlaceholder: false` and set `category` to `'Selected Project'` (or `'Published Research'`). The filter tabs update automatically.

### How to Replace or Add Images

- Place image files in `public/images/` (the faculty portrait is at `public/images/shilpa-thomas.jpeg`).
- Reference them in `src/data/profile.ts` using `/images/your-file.jpg`.

## Verification Commands

```bash
npm run lint
npm run build
```

## Deploying

`npm run build` outputs a static site to `dist/`. You can deploy `dist/` directly to:

- **Vercel** (`vercel --prod` or connect the Git repository; Vite is auto-detected)
- **Netlify** (Build command: `npm run build`, Publish directory: `dist`)
- **GitHub Pages** (set `base: '/<repo-name>/'` in `vite.config.ts` if hosted under a repository subpath)
