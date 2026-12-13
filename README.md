# Vincent's Gates & Fencing website

A fast, one-page business site. It's plain HTML, CSS and JS, so there's no build step and nothing to install. It deploys to Vercel as-is.

```
index.html        the page (hero photo, work gallery, services, quote form)
styles.css        brand styles (charcoal #2B2F33, safety orange #F26A1B, Archivo)
script.js         services, FAQ, towns, quote form → WhatsApp/email
site.config.js    ← YOUR DETAILS GO HERE
404.html          "page not found" page
vercel.json       clean URLs, caching and security headers
assets/           logo, favicon, social share image, /work photos
```

## 1. Fill in your details (5 minutes)

Open `site.config.js` and fill in:

| Field | Example | Notes |
|---|---|---|
| `phone` | `"072 123 4567"` | Shown on the site with tap-to-call |
| `whatsapp` | `"27721234567"` | Digits only: 27 + number without the leading 0. Powers the quote form and the green chat button |
| `email` | `"vincent@…"` | Optional |
| `owner` | `"Vincent Smith"` | Optional, used for Google |
| `hours` | `["Mon – Fri: 07:30 – 17:00", "Sat: 08:00 – 12:00"]` | Remove the `//` in front of each line |
| `facebook`, `instagram` | full page URLs | Optional |
| `url` | `"https://vincentsgates.co.za"` | After you connect your domain |

Anything you leave empty is hidden on the site, so nothing half-finished ever shows. **Add at least the WhatsApp number before going live.** Without it the quote form can only show a message to copy.

## 2. Photos of your work

Vincent's 18 job photos are already on the site, in `assets/work/` (each comes in a large version and a `-sm` thumbnail). They're listed in the `work` array in `script.js`, with a caption and a category (Gates, Fencing, Balustrades & stairs, Railings) that drives the filter buttons.

To add a new photo, resize it to about 1600 px wide, save it in `assets/work/`, and either:
- add a line to the `work` array in `script.js`, with its category, or
- list it under `work` in `site.config.js`:

```js
work: [
  { src: "/assets/work/new-gate.jpg", caption: "Sliding gate with motor", category: "Gates" },
],
```

## 3. Deploy to Vercel

### Option A: through GitHub (best for ongoing edits)
1. Create a new GitHub repository and upload everything in this folder.
2. On vercel.com: **Add New → Project → Import** that repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty.
4. Click **Deploy**. Each later change you push to GitHub goes live automatically.

### Option B: from your computer with the Vercel CLI
```bash
cd vincents-gates-site
npx vercel        # first time: log in, accept the defaults
npx vercel --prod # publish to production
```

## 4. Use your own domain
Buy a `.co.za` domain (from Domains.co.za, Afrihost, xneelo or another registrar), then in Vercel go to **Project → Settings → Domains → Add**, and set the DNS records Vercel shows you at your registrar. Then put the address in `url` in `site.config.js`.

## 5. Get found on Google
- Set up a free **Google Business Profile** for 31 Proses Street, Vredenburg, with the same phone number and hours, and link it to the site. For local "gates near me" searches, this matters more than anything else.
- The site already tells Google your business type, address, service area and services (structured data in `script.js`).

## Editing content
- **Services, FAQ, towns, steps, finishes:** arrays near the top of `script.js`. Change the text and save.
- **Headline and intro:** in `index.html`, in the `hero` section.
- **Colours and fonts:** variables at the top of `styles.css`.

Check before you go live: the coastal-finish section lists hot-dip galvanising, galvanised-and-painted, and primer-and-paint. Remove any finish you don't offer (`finishes` in `script.js`).
