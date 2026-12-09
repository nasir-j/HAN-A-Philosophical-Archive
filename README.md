# HAN: A Philosophical Archive

An independent, editorial digital knowledge archive dedicated to documenting, exploring, and interconnecting the philosophical works, concepts, intellectual influences, and critical literature of **Byung-Chul Han**.

## Architecture & Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (editorial ivory/ink palette, light & dark modes)
- **Routing:** React Router (`react-router-dom`)
- **Animations:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)

## Content Data Structure (`src/data/`)

All archive content is separated from UI components in JSON files with cross-referenced entity IDs:

- `src/data/books.json` — Monographs, metadata, central arguments, and chapter analyses
- `src/data/concepts.json` — Core philosophical concepts and thematic groupings
- `src/data/scholars.json` — Intellectual influences (Heidegger, Foucault, Arendt, Benjamin, Nietzsche, Hegel)
- `src/data/quotes.json` — Quotations and core thesis formulations tagged by epistemic layer and verification status
- `src/data/articles.json` — Academic articles, essays, interviews, book reviews, and critical discussions

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel / Netlify)

### Vercel
1. Connect the GitHub repository to Vercel.
2. Framework preset: **Vite** (`npm run build`, output directory `dist`).
3. SPA routing is configured via `vercel.json`.

### Netlify
1. Connect the GitHub repository to Netlify.
2. Build command: `npm run build`, Publish directory: `dist`.
3. Add a `_redirects` rule (`/* /index.html 200`) for client-side routing if needed.
