# Territory Checker

Internal tool for call center appointment setters. Enter a customer ZIP code to see whether the lead goes to **Austin** or the **Grand Rapids Rep**.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- No database — ZIP lists live in `src/data/territories.ts`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating territories

Edit `src/data/territories.ts`:

- Add or remove ZIP codes in the region arrays under `AUSTIN_TERRITORIES`.
- ZIPs not in Austin’s list route to Grand Rapids when they are valid 5-digit codes.

## Scripts

| Command       | Description          |
|---------------|----------------------|
| `npm run dev` | Start dev server     |
| `npm run build` | Production build   |
| `npm start`   | Run production server |
