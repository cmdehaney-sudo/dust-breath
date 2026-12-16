# DUST + BREATH: operating notes for Claude

DUST + BREATH is an independent Christian faith-and-culture title from London. Line: "Made of dust. Given breath." Founder and editor: Chris. Pillars: Sport, Culture, Music, Life, Faith, Stories. Series: Faith Fuel, Look Again, Behold, Good Question, D+B Originals, The Big Read.

## How the platform fits together
- **Newsroom dashboard** (Claude artifact, slug `94f3b35d-e9e3-486a-ae79-c51bb0c8e2d4`, collection `stories`) is the single source of truth for stories. Status runs sourced → drafted → … → ready → published; `flags.verified` is the publish switch.
- **Morning research agent** (scheduled task, weekdays 06:47 London) adds new finds as `sourced` + unverified, with an official YouTube link and an Unsplash photo where it can.
- **Hourly site sync** (07:00 to 22:00 London) copies verified stories' public fields into `src/data/stories.json` on `main`. Vercel rebuilds from that commit.
- **This repo** is the public site (Astro). See README.md for fields, pages and settings.

## Guardrails (Chris set these; never break them)
- Nothing goes live without Chris ticking Verified. Never set `flags.verified` yourself.
- Never contact contributors, clubs, churches or sources, never spend money, never sign up to services on Chris's behalf.
- Photos: Unsplash (credited, linked) or Chris's own only. Never copy images from articles or social media.
- Video: embed only the official owner's YouTube upload. Never download, re-host, or use fan/TV re-uploads.
- Never invent quotes or testimonies. Quote only what the source shows, and attribute it.
- Live legal cases: public record only, no prejudgement. Safeguarding: no identifiable children or vulnerable people without consent.
- Internal fields (`angle`, `risks`, `notes`, `score`, `flags`, `origin`) never reach the public site.

## Voice
Intelligent, warm, unhurried, never sensational. Lead with the human story, then the faith angle. British English. One scripture reference per piece, with a link to read it.

## Look
High-end editorial (Vogue / Highsnobiety register, not their branding): Bodoni Moda display, Inter Tight UI, Instrument Serif italic voice; white and ink with hairline rules; clay `#A76F50` as the only accent. Brand colours: Carbon `#22231F`, Bone `#F0EDE4`, Olive `#555D46`, Clay `#A76F50`.

## Working here
- `npm ci && npm run build` must pass before any push. Check a changed page with a local build, not only by reading code.
- Work on a branch and open a PR; Chris merges.
