# Scents

An interactive perfume store. The full spec is in `CLAUDE.md`.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command          | What it does                         |
| ---------------- | ------------------------------------ |
| `npm run dev`    | Runs the site while you work on it   |
| `npm run build`  | Makes the final, fast version        |
| `npm run lint`   | Looks for common code mistakes       |
| `npm run format` | Tidies the code layout with Prettier |

## Where things are

- `src/app/(shop)` has the pages. They stay short and put features together.
- `src/features/products/seed.ts` has the 6 fake perfumes. Edit it to change names, prices and notes.
- `src/app/globals.css` has the brand colours.
