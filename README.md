# DUST + BREATH website

Astro static site. Every page is real HTML (good for Google and link previews), with the motion layer (kinetic shorts, autoplaying lead, player) in `public/js/site.js`.

## How stories get here
`src/data/stories.json` holds the published stories. Nobody edits it by hand: an hourly scheduled task reads the newsroom dashboard, keeps only stories marked **verified**, strips internal fields, and commits this file when it changes. Vercel then rebuilds the site automatically (about a minute).

Story fields used: `id, date, title, summary, source, sourceUrl, sourceDate, pillar, series, scripture` and optionally `body` (paragraphs separated by blank lines), `standfirst, byline, image, imageAlt, imageCredit, video`. Images and video can be an `https://` URL or a file in `public/images/` / `public/video/`.

## Settings (Vercel → Project → Settings → Environment Variables)
- `SITE_URL` your domain, e.g. `https://dustandbreath.com`
- `PUBLIC_NEWSLETTER_ACTION` your newsletter provider's form URL, e.g. `https://buttondown.com/api/emails/embed-subscribe/<username>` (until set, the form says sign-ups open at launch)
- `PUBLIC_NEWSLETTER_FIELD` only if the provider's email field isn't called `email` (Kit: `email_address`)
- `PUBLIC_NEWSLETTER_PROVIDER` the provider's name for the privacy notice, e.g. `Buttondown`
- `PUBLIC_CONTACT_EMAIL` the address shown on the privacy page for data requests
- `PUBLIC_PLAUSIBLE_DOMAIN` the site's domain as registered in Plausible (cookie-free analytics). Nothing loads until it is set; the privacy page updates itself
- `PUBLIC_PLAUSIBLE_SRC` only if Plausible gives you a site-specific script URL
- `PUBLIC_SUBMIT_EMAIL` the inbox for "Send us your story" (falls back to `PUBLIC_CONTACT_EMAIL`; until either is set the page says submissions open at launch)

On GitHub Pages these are repository variables (Settings → Secrets and variables → Actions → Variables); the deploy workflow passes them to the build.

The page network (D+B Sport, D+B Look Again, D+B Breath) is listed in `src/data/site.js` as `PAGES`. Add each account's link there once it exists and it appears in the footer.

## Pages
`/` home · `/sport` `/culture` `/music` `/life` `/faith` `/stories` · `/series/<name>` · `/story/<id>` · `/shorts` · `/about` `/masthead` `/standards` `/letter` `/submit` `/privacy` · `/rss.xml` · `/sitemap-index.xml` · `/preview` (layout with sample content, not indexed)

## Local
```
npm install
npm run dev
```
