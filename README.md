# Vincent's Gates & Fencing website

Live: https://vincent-xi-sand.vercel.app

A fast static site. All the text lives in **`content.mjs`**. On every push to `main`, Vercel runs `node build.mjs`, which writes plain HTML pages into `dist/` and publishes them. No packages to install.

```
content.mjs   ← EDIT THIS: business details, services, photos, FAQs, towns
build.mjs     turns content.mjs into the pages, sitemap, robots.txt and llms.txt
styles.css    brand styles (charcoal #2B2F33, safety orange #F26A1B, Archivo)
script.js     behaviour only: gallery filters, photo viewer, quote form, menu
assets/       logo, icons, share image, work photos (assets/work/)
vercel.json   build command, clean URLs, caching and security headers
```

## Pages it builds
- `/`: home, with gallery, services, FAQ and quote form
- one page per service: `/sliding-gates`, `/palisade-fencing`, `/clearvu-fencing`, `/slatted-fencing`, `/balustrades-staircases`, `/railings`, `/gate-motors`, `/burglar-bars`, `/steel-fabrication`
- `/areas`: the towns served
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` (a plain-text summary for AI assistants)

## Common edits (all in `content.mjs`, can be done on GitHub)
- **Phone, email, hours, socials:** the `site` block at the top. Hours look like `["Mo-Fr 07:30-17:00", "Sa 08:00-12:00"]`.
- **Your own domain:** change `url` in `site` once the domain is connected in Vercel. Every canonical link, the sitemap and Google data update automatically.
- **A new photo:** resize it to about 1600 px wide and save it as `assets/work/name.jpg`, plus a roughly 720 px copy as `assets/work/name-sm.jpg`. Then add `{ f: "name", c: "Gates", t: "Caption" }` to `work`.
- **A new service page:** copy one of the `services` entries and change the text and `slug`.

To check locally: `node build.mjs`, then open `dist/index.html`, or run `npx serve dist`.

## Getting found
1. **Google Business Profile** (free): set it up for 31 Proses Street, Vredenburg, with the same phone number and the website link. Choose categories such as *Fence contractor*, *Gate supplier*, *Steel fabricator* and *Welder*. For "near me" searches this matters more than anything else.
2. **Google Search Console**: add the site, then submit `/sitemap.xml`.
3. **Reviews**: ask happy customers to leave a Google review that names the job and town, e.g. "sliding gate in Langebaan".
4. **Listings**: use the exact same name, address and phone on Facebook, Yellow Pages SA, Snupit and similar directories.
