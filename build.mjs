// Builds the static site into dist/. Run: node build.mjs  (Vercel runs this on every push)
import { site, towns, work, services, why, finishes, steps, faqs } from './content.mjs';
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';

const OUT = 'dist';
const U = site.url.replace(/\/$/, '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = new Date();
const lastmod = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
const photo = f => work.find(w => w.f === f);
const wa = text => `https://wa.me/${site.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;
const tel = `tel:${site.phoneIntl}`;
const svcUrl = s => `/${s.slug}`;
const fullAddress = `${site.street}, ${site.town}, ${site.postcode}`;

/* ── icons (bars, motor) ─────────────────────────────── */
const C = '#fff', O = '#F26A1B';
const icons = {
  bars: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="22" y="4" width="76" height="70" fill="#dfe6ea" stroke="${C}" stroke-width="4"/><line x1="60" y1="4" x2="60" y2="74" stroke="#6B7178" stroke-width="2"/>${[34, 48, 72, 86].map(x => `<rect x="${x - 2}" y="4" width="4" height="70" fill="#2B2F33"/>`).join('')}<rect x="22" y="36" width="76" height="4" fill="#2B2F33"/>${[34, 48, 72, 86].map(x => `<circle cx="${x}" cy="38" r="4" fill="${O}"/>`).join('')}</svg>`,
  motor: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="4" y="72" width="112" height="4" fill="${C}"/><rect x="18" y="22" width="56" height="48" rx="6" fill="${O}"/><rect x="18" y="22" width="56" height="10" rx="5" fill="#ff9454"/><rect x="28" y="44" width="36" height="4" rx="2" fill="#2B2F33"/><rect x="28" y="54" width="22" height="4" rx="2" fill="#2B2F33"/><rect x="74" y="58" width="40" height="8" fill="${C}"/>${[78, 86, 94, 102, 110].map(x => `<rect x="${x}" y="54" width="4" height="4" fill="${C}"/>`).join('')}<path d="M92 12 l-8 14 h8 l-6 14" stroke="${C}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  weld: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="6" y="56" width="108" height="10" fill="${C}"/><rect x="40" y="18" width="10" height="40" fill="${C}"/><path d="M62 36 l26 -22" stroke="${C}" stroke-width="6" stroke-linecap="round"/><circle cx="58" cy="40" r="7" fill="${O}"/>${[[70, 46], [74, 36], [50, 48], [66, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${O}"/>`).join('')}</svg>`,
};

/* ── structured data ─────────────────────────────────── */
const bizId = `${U}/#business`;
const business = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': bizId,
  name: site.name,
  alternateName: ['Vincents Gates and Fencing', 'Vincent’s Gates & Fencing Vredenburg'],
  description: 'Steel fabrication workshop in Vredenburg with 10 years of experience making and installing sliding gates, palisade, ClearVu, mesh and slatted fencing, balustrades, staircases, railings, burglar bars and gate motors across Saldanha Bay and the West Coast of South Africa.',
  url: U + '/',
  telephone: site.phoneIntl,
  ...(site.email ? { email: site.email } : {}),
  image: [`${U}/assets/work/charcoal-slatted-gate.jpg`, `${U}/assets/work/staircase-balustrade.jpg`, `${U}/assets/work/galvanised-palisade-wall.jpg`],
  logo: `${U}/assets/logo.png`,
  slogan: site.slogan,
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.town, postalCode: site.postcode, addressRegion: site.region, addressCountry: 'ZA' },
  areaServed: [...towns.map(t => ({ '@type': 'City', name: t.name })), { '@type': 'AdministrativeArea', name: 'Saldanha Bay Local Municipality' }, { '@type': 'AdministrativeArea', name: 'West Coast District, Western Cape' }],
  knowsAbout: ['Steel fabrication', 'Welding', 'Sliding gates', 'Swing gates', 'Palisade fencing', 'ClearVu fencing', 'Mesh security fencing', 'Slatted fencing', 'Steel balustrades', 'Steel staircases', 'Pool railings', 'Balcony railings', 'Burglar bars', 'Gate motor installation', 'Hot-dip galvanising'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Steel gates, fencing and balustrades', itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.short, url: U + svcUrl(s) } })) },
  contactPoint: { '@type': 'ContactPoint', telephone: site.phoneIntl, contactType: 'sales', areaServed: 'ZA', availableLanguage: ['English', 'Afrikaans'] },
  ...(site.hours.length ? { openingHours: site.hours } : {}),
  ...([site.facebook, site.instagram].filter(Boolean).length ? { sameAs: [site.facebook, site.instagram].filter(Boolean) } : {}),
};
const faqLd = list => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbsLd = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: U + path })) });
const ld = graph => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;

/* ── shared layout ───────────────────────────────────── */
const head = ({ title, desc, path, img = '/assets/og.jpg', graph }) => `<!DOCTYPE html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${U}${path}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="geo.region" content="ZA-WC">
<meta name="geo.placename" content="${esc(site.town)}">
<meta name="theme-color" content="#2B2F33">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_ZA">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${U}${path}">
<meta property="og:image" content="${U}${img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly summary">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap">
<link rel="stylesheet" href="/styles.css">
${graph ? ld(graph) : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;

const header = () => `
<header class="top">
  <div class="wrap bar">
    <a class="brand" href="/" aria-label="${esc(site.name)}, home">
      <img src="/assets/mark-white.svg" alt="" width="40" height="40">
      <span class="word"><b>VINCENT’S</b><i>GATES &amp; FENCING</i></span>
    </a>
    <nav id="nav" aria-label="Main">
      <a href="/#work">Our work</a>
      <a href="/#services">Services</a>
      <a href="/areas">Areas</a>
      <a href="/#faq">FAQ</a>
      <a class="btn sm" href="/#quote">Get a quote</a>
    </nav>
    <button class="menu" id="menu" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
</header>`;

const footer = () => `
<footer class="foot">
  <div class="wrap ftgrid">
    <div class="flogo">
      <img src="/assets/mark-white.svg" alt="" width="64" height="64">
      <div><b>VINCENT’S</b><i>GATES &amp; FENCING</i><p>${esc(site.slogan)}</p></div>
    </div>
    <div class="nap">
      <p><b>${esc(site.name)}</b></p>
      <p>${esc(fullAddress)}<br>${esc(site.region)}, South Africa</p>
      <p><a href="${tel}">${esc(site.phone)}</a> · <a href="${wa()}" target="_blank" rel="noopener">WhatsApp</a></p>
      ${site.email ? `<p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>` : ''}
      ${site.hours.length ? `<p>${site.hours.map(esc).join('<br>')}</p>` : ''}
    </div>
    <div>
      <p class="fh">Services</p>
      <ul class="flinks">${services.map(s => `<li><a href="${svcUrl(s)}">${esc(s.short)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <p class="fh">Areas</p>
      <ul class="flinks">${towns.map(t => `<li><a href="/areas#${t.slug}">${esc(t.name)}</a></li>`).join('')}</ul>
    </div>
    <p class="small">© ${today.getFullYear()} ${esc(site.name)} · Steel gates, fencing and balustrades · ${esc(site.town)} · Serving Saldanha Bay and the West Coast</p>
  </div>
</footer>

<div class="mbar" id="mbar">
  <a class="btn" href="/#quote">Get a quote</a>
  <a class="btn wa" href="${wa('Hi, I’d like a quote for ')}" target="_blank" rel="noopener">WhatsApp</a>
  <a class="btn ghost" href="${tel}">Call</a>
</div>
<a class="wa-float" href="${wa('Hi, I’d like a quote for ')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
  <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.6 1.9 6.6L3 29l7-2.1c1.9 1 4 1.6 6 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.3 9.7 10.1 5 16 5s10.7 4.7 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.8 5.1.8.4 1.4.6 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>
</a>
<dialog class="lb" id="lb" aria-label="Photo viewer">
  <button class="lbx" id="lbx" aria-label="Close">×</button>
  <figure><img id="lbimg" alt=""><figcaption id="lbcap"></figcaption></figure>
  <button class="lbn prev" id="lbp" aria-label="Previous photo">‹</button>
  <button class="lbn next" id="lbn" aria-label="Next photo">›</button>
</dialog>
<script src="/script.js"></script>
</body>
</html>
`;

const tile = (w, z = w.z || '') => `<a class="tile ${z}" href="/assets/work/${w.f}.jpg" data-c="${esc(w.c)}"><img src="/assets/work/${w.f}-sm.jpg" alt="${esc(w.t)}" loading="lazy" width="720" height="540"><em>${esc(w.c)}</em><span>${esc(w.t)}</span></a>`;

const quoteSection = () => `
<section class="band dark" id="quote">
  <div class="wrap qgrid">
    <div>
      <h2>Get a quote</h2>
      <p class="intro">Tell us roughly what you need. We’ll reply to book a site visit, measure properly, then give you a price.</p>
      <ol class="next">
        <li>Fill in the form, it takes a minute</li>
        <li>Send it on WhatsApp${site.email ? ' or email' : ''}</li>
        <li>We reply to book a site visit</li>
      </ol>
      <ul class="contact">
        <li><span>Phone</span><a href="${tel}">${esc(site.phone)}</a></li>
        <li><span>WhatsApp</span><a href="${wa('Hi, I’d like a quote for ')}" target="_blank" rel="noopener">Message us</a></li>
        ${site.email ? `<li><span>Email</span><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>` : ''}
        <li><span>Workshop</span><b>${esc(fullAddress)}</b></li>
        ${site.hours.length ? `<li><span>Hours</span><b>${site.hours.map(esc).join('\n')}</b></li>` : ''}
      </ul>
    </div>
    <form id="qform" class="form" novalidate data-wa="${site.whatsapp}" data-email="${esc(site.email)}" data-phone="${esc(site.phone)}">
      <div class="row2">
        <label>Your name<input id="f-name" name="name" autocomplete="name" required></label>
        <label>Town
          <select id="f-town" name="town">${towns.map(t => `<option>${esc(t.name)}</option>`).join('')}<option>Somewhere else</option></select>
        </label>
      </div>
      <div class="row2">
        <label>Your phone number <small>(so we can call you back)</small><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="e.g. 072 123 4567"></label>
        <label>Best time to reach you
          <select id="f-when" name="when"><option>Any time</option><option>Mornings</option><option>Afternoons</option><option>After 5 pm</option><option>Weekends</option></select>
        </label>
      </div>
      <fieldset>
        <legend>What do you need? <small>(pick all that apply)</small></legend>
        <div class="chips" id="f-need">${[...services.map(s => s.short), 'Repair or other'].map((t, i) => `<label><input type="checkbox" id="need-${i}" value="${esc(t)}"><span>${esc(t)}</span></label>`).join('')}</div>
      </fieldset>
      <label>Details <small>(width of the opening, length of fence, number of stairs, anything else)</small>
        <textarea id="f-msg" name="msg" rows="4" placeholder="e.g. Sliding gate for a 4.2 m driveway, with a motor. Ground slopes a little."></textarea>
      </label>
      <button class="btn big" type="submit" id="f-go">Prepare my quote request</button>
      <p class="err" id="f-err" role="alert"></p>
      <div class="out" id="out" hidden>
        <p><b>Your message is ready.</b> Send it with one of these:</p>
        <div class="cta" id="outbtns"></div>
        <pre id="outtxt"></pre>
        <button type="button" class="btn ghost sm" id="copy">Copy message</button>
      </div>
    </form>
  </div>
</section>`;

const faqBlock = (list, id = 'faq', title = 'Questions people ask') => `
<section class="band light" id="${id}">
  <div class="wrap fgrid">
    <h2>${esc(title)}</h2>
    <div class="faqs">${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>`;

const svcCard = s => {
  const pic = s.img ? `<img src="/assets/work/${s.img}-sm.jpg" alt="${esc(photo(s.img)?.t || s.short)}" loading="lazy" width="720" height="540">` : '';
  return `<article class="card"><a class="cimg" href="${svcUrl(s)}" tabindex="-1" aria-hidden="true">${pic}</a><div><h3><a href="${svcUrl(s)}">${esc(s.short)}</a></h3><p>${esc(s.card)}</p><div class="acts"><a href="${svcUrl(s)}" aria-label="Learn more about ${esc(s.short)}">Learn more</a><a href="/?need=${encodeURIComponent(s.short)}#quote">Quote for this</a></div></div></article>`;
};

/* ── home page ───────────────────────────────────────── */
const main6 = services.filter(s => s.img && !['gate-motors', 'steel-fabrication'].includes(s.slug));
const extras = services.filter(s => !main6.includes(s));
const cats = ['All', ...new Set(work.map(w => w.c))];

const home = () => head({
  title: 'Steel Gates, Fencing & Balustrades in Vredenburg | Vincent’s',
  desc: 'Sliding gates, palisade, ClearVu and slatted fencing, balustrades, staircases, railings, burglar bars and gate motors. 10 years’ experience. Made in Vredenburg, installed across Saldanha Bay and the West Coast. Call 079 363 3994.',
  path: '/',
  graph: [business, { '@type': 'WebSite', '@id': `${U}/#website`, url: U + '/', name: site.name, publisher: { '@id': bizId }, inLanguage: 'en-ZA' }, faqLd(faqs)],
}) + header() + `
<main id="main">
<section class="hero" id="top">
  <div class="hgrid">
    <div class="htext">
      <p class="place">10 years’ experience · Vredenburg workshop · serving all of Saldanha Bay</p>
      <h1>Steel gates, fencing and balustrades, welded in Vredenburg.</h1>
      <p class="lead">Sliding gates, palisade and mesh fencing, staircases, railings and custom steelwork, made to measure for homes and businesses across the West Coast. Backed by 10 years of experience.</p>
      <div class="cta">
        <a class="btn" href="#quote">Get a quote</a>
        <a class="btn ghost" href="#work">See our work</a>
      </div>
      <p class="reach">Or <a href="${wa('Hi, I’d like a quote for ')}" target="_blank" rel="noopener">WhatsApp us</a> · call <a href="${tel}">${esc(site.phone)}</a></p>
    </div>
    <figure class="hphoto">
      <img src="/assets/work/charcoal-slatted-gate.jpg" srcset="/assets/work/charcoal-slatted-gate-sm.jpg 720w, /assets/work/charcoal-slatted-gate.jpg 1600w" sizes="(max-width:900px) 100vw, 55vw" alt="Charcoal slatted sliding gate with a matching pedestrian gate, made and installed by Vincent’s Gates &amp; Fencing" width="1600" height="1200" fetchpriority="high">
      <figcaption>Recent job: slatted sliding gate with matching pedestrian gate</figcaption>
    </figure>
  </div>
</section>

<section class="proof" aria-label="Why choose Vincent’s">
  <ul class="wrap">
    <li><b>10 years’ experience</b><span>Gates, fencing and steelwork</span></li>
    <li><b>Made to measure</b><span>Every job measured on site first</span></li>
    <li><b>Coastal finishes</b><span>Protection chosen for salty air</span></li>
    <li><b>Own workshop</b><span>Fabricated in ${esc(site.town)}</span></li>
  </ul>
</section>

<section class="band light" id="work">
  <div class="wrap">
    <div class="whead">
      <div>
        <h2>Our work</h2>
        <p class="intro">Every piece here was measured on site, fabricated in our Vredenburg workshop and installed by us. Tap a photo to see it bigger.</p>
      </div>
      <div class="filters" id="filters" role="group" aria-label="Filter photos">${cats.map(c => `<button type="button" aria-pressed="${c === 'All'}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    </div>
    <div class="grid" id="grid">${work.map(w => tile(w)).join('')}</div>
    <button type="button" class="btn more" id="more" hidden>Show all photos</button>
  </div>
</section>

<section class="band dark" id="services">
  <div class="wrap">
    <h2>What we make and fit</h2>
    <p class="intro">Every job is measured on site and built to fit your opening, your ground and your budget. Most clients combine a few: a gate with matching fencing, or a staircase with railings.</p>
    <div class="cards">${main6.map(svcCard).join('')}</div>
    <div class="also">${extras.map(s => `<a href="${svcUrl(s)}">${icons[s.icon || 'weld']}<div><h3>${esc(s.short)}</h3><p>${esc(s.card)}</p></div></a>`).join('')}</div>
  </div>
</section>

<section class="band light" id="why">
  <div class="wrap wgrid">
    <figure class="wphoto">
      <img src="/assets/work/staircase-balustrade-sm.jpg" srcset="/assets/work/staircase-balustrade-sm.jpg 720w, /assets/work/staircase-balustrade.jpg 1280w" sizes="(max-width:900px) 100vw, 45vw" alt="Black steel staircase balustrade with rectangular feature bars" loading="lazy">
    </figure>
    <div>
      <h2>10 years of gates, fencing and balustrades</h2>
      <p class="intro">For 10 years we’ve been fabricating and installing steelwork for homes, builders and businesses on the West Coast. That experience shows in the details: gates that run smoothly, fences that line up, and balustrades that fit the first time.</p>
      <ul class="why">${why.map(([b, t]) => `<li><b>${esc(b)}</b><span>${esc(t)}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="band orange" id="coast">
  <div class="wrap cgrid">
    <div>
      <h2>Steel that stands up to West Coast air</h2>
      <p>Salt wind off the bay eats bare steel fast. That’s why we talk finish before we talk price: the right protection keeps a gate looking good and running smoothly for years.</p>
    </div>
    <div class="finishes">${finishes.map(([b, t, e]) => `<div class="fin"><b>${esc(b)}</b><span>${esc(t)}</span><em>${esc(e)}</em></div>`).join('')}</div>
  </div>
</section>

<section class="band light" id="how">
  <div class="wrap">
    <h2>How a job works</h2>
    <ol class="steps">${steps.map(([b, t]) => `<li><h3>${esc(b)}</h3><p>${esc(t)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="band grey" id="area">
  <div class="wrap agrid">
    <div>
      <h2>Where we work</h2>
      <p class="intro">Based in Vredenburg and working right across the Saldanha Bay area and up the West Coast. Not on the list? Ask anyway.</p>
      <p><a class="tlink" href="/areas">See all areas we serve</a></p>
    </div>
    <ul class="towns">${towns.map((t, i) => `<li${i === 0 ? ' class="home"' : ''}><a href="/areas#${t.slug}">${esc(t.name)}</a>${i === 0 ? '<small>Workshop</small>' : ''}</li>`).join('')}</ul>
  </div>
</section>
${faqBlock(faqs)}
${quoteSection()}
</main>` + footer();

/* ── service pages ───────────────────────────────────── */
const servicePage = s => {
  const pics = s.photos.map(photo).filter(Boolean);
  const hero = s.img ? photo(s.img) : null;
  const related = services.filter(x => x !== s).slice(0, 9);
  const waMsg = `Hi, I’d like a quote for ${s.short.toLowerCase()}.`;
  const graph = [
    { '@type': 'Service', '@id': `${U}${svcUrl(s)}#service`, name: s.short, serviceType: s.short, description: s.desc, url: U + svcUrl(s), provider: { '@id': bizId }, areaServed: towns.map(t => ({ '@type': 'City', name: t.name })), ...(hero ? { image: `${U}/assets/work/${hero.f}.jpg` } : {}) },
    { ...business },
    faqLd(s.faq),
    crumbsLd([['Home', '/'], [s.short, svcUrl(s)]]),
  ];
  return head({ title: s.title, desc: s.desc, path: svcUrl(s), img: hero ? `/assets/work/${hero.f}.jpg` : '/assets/og.jpg', graph }) + header() + `
<main id="main">
<nav class="crumbs wrap" aria-label="Breadcrumb"><a href="/">Home</a> <span>›</span> <a href="/#services">Services</a> <span>›</span> <span aria-current="page">${esc(s.short)}</span></nav>
<section class="phero">
  <div class="wrap pgrid">
    <div>
      <p class="place">${esc(s.short)} · ${esc(site.town)} · Saldanha Bay · West Coast</p>
      <h1>${esc(s.h1)}</h1>
      <p class="lead">${esc(s.intro)}</p>
      <div class="cta">
        <a class="btn" href="${wa(waMsg)}" target="_blank" rel="noopener">WhatsApp for a quote</a>
        <a class="btn ghost" href="${tel}">Call ${esc(site.phone)}</a>
      </div>
      <p class="reach">Or <a href="/?need=${encodeURIComponent(s.short)}#quote">use the quote form</a></p>
    </div>
    ${hero ? `<figure class="pphoto"><img src="/assets/work/${hero.f}.jpg" srcset="/assets/work/${hero.f}-sm.jpg 720w, /assets/work/${hero.f}.jpg 1600w" sizes="(max-width:900px) 100vw, 50vw" alt="${esc(hero.t)}" fetchpriority="high"><figcaption>${esc(hero.t)}</figcaption></figure>` : `<div class="picon">${icons[s.icon]}</div>`}
  </div>
</section>

<section class="band light">
  <div class="wrap">
    <h2>What we make</h2>
    <div class="offer">${s.offer.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
${pics.length ? `
<section class="band grey">
  <div class="wrap">
    <h2>${esc(s.short)} we’ve built</h2>
    <div class="grid sgrid">${pics.map(w => tile(w, '')).join('')}</div>
    <p class="more-link"><a class="tlink" href="/#work">See all our work</a></p>
  </div>
</section>` : ''}
<section class="band dark">
  <div class="wrap pricegrid">
    <div>
      <h2>What affects the price</h2>
      <p class="intro">Every job is priced after we’ve seen the site, because these all change the cost. A photo and rough sizes on WhatsApp get you a ballpark first.</p>
    </div>
    <ul class="plist">${s.price.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
  </div>
</section>

<section class="band light">
  <div class="wrap know">
    <h2>Good to know</h2>
    <ul>${s.know.map(k => `<li>${esc(k)}</li>`).join('')}</ul>
    <p>We install ${esc(s.short.toLowerCase())} in ${towns.map((t, i) => `${i === towns.length - 1 ? 'and ' : ''}<a href="/areas#${t.slug}">${esc(t.name)}</a>`).join(', ')}, and further along the West Coast on request.</p>
  </div>
</section>
${faqBlock(s.faq, 'faq', `${s.short}: common questions`)}
<section class="band orange">
  <div class="wrap ctaband">
    <div><h2>Get a price for ${esc(s.short.toLowerCase())}</h2><p>Send a photo and rough measurements. We’ll reply, then come out to measure.</p></div>
    <div class="cta"><a class="btn dk" href="${wa(waMsg)}" target="_blank" rel="noopener">WhatsApp us</a><a class="btn ghost dk" href="${tel}">Call ${esc(site.phone)}</a></div>
  </div>
</section>

<section class="band light">
  <div class="wrap">
    <h2>Other things we make</h2>
    <ul class="related">${related.map(r => `<li><a href="${svcUrl(r)}">${esc(r.short)}</a></li>`).join('')}</ul>
  </div>
</section>
</main>` + footer();
};

/* ── areas page ──────────────────────────────────────── */
const areasPage = () => head({
  title: 'West Coast Areas We Serve | Vincent’s Gates & Fencing',
  desc: 'Steel gates, fencing, balustrades and railings installed in Vredenburg, Saldanha, Langebaan, St Helena Bay, Paternoster, Jacobsbaai, Hopefield, Velddrif and Laaiplek. Workshop in Vredenburg.',
  path: '/areas',
  graph: [business, crumbsLd([['Home', '/'], ['Areas we serve', '/areas']])],
}) + header() + `
<main id="main">
<nav class="crumbs wrap" aria-label="Breadcrumb"><a href="/">Home</a> <span>›</span> <span aria-current="page">Areas we serve</span></nav>
<section class="phero">
  <div class="wrap">
    <p class="place">Workshop: ${esc(fullAddress)}</p>
    <h1>Steel gates, fencing and balustrades across the West Coast</h1>
    <p class="lead">Everything is made in our workshop in Vredenburg and installed by us across the Saldanha Bay area and along the West Coast. These are the towns we work in most. If yours isn’t listed, ask anyway.</p>
    <div class="cta"><a class="btn" href="${wa('Hi, I’d like a quote. I’m in ')}" target="_blank" rel="noopener">WhatsApp for a quote</a><a class="btn ghost" href="${tel}">Call ${esc(site.phone)}</a></div>
  </div>
</section>
<section class="band light">
  <div class="wrap areas">${towns.map(t => `
    <article id="${t.slug}">
      <h2>Gates, fencing and balustrades in ${esc(t.name)}</h2>
      <p>${esc(t.blurb)}</p>
      <ul>${services.map(s => `<li><a href="${svcUrl(s)}">${esc(s.short)}</a></li>`).join('')}</ul>
    </article>`).join('')}
  </div>
</section>
</main>` + footer();

const notFound = () => head({ title: 'Page not found | Vincent’s Gates & Fencing', desc: 'This page doesn’t exist.', path: '/404' }).replace('index, follow', 'noindex') + header() + `
<main id="main"><section class="band dark nf"><div class="wrap">
  <img src="/assets/mark-white.svg" alt="" width="110" height="110">
  <h1>This gate doesn’t lead anywhere.</h1>
  <p class="intro">The page you were looking for isn’t here. Try one of these:</p>
  <ul class="related">${[['Home', '/'], ...services.map(s => [s.short, svcUrl(s)]), ['Areas we serve', '/areas']].map(([n, p]) => `<li><a href="${p}">${esc(n)}</a></li>`).join('')}</ul>
</div></section></main>` + footer();

/* ── sitemap, robots, llms.txt ───────────────────────── */
const pages = [['/', 1.0, work.map(w => w.f)], ...services.map(s => [svcUrl(s), 0.9, s.photos]), ['/areas', 0.7, []]];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map(([p, pr, imgs]) => `  <url>
    <loc>${U}${p}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${pr.toFixed(1)}</priority>
${imgs.map(f => `    <image:image><image:loc>${U}/assets/work/${f}.jpg</image:loc></image:image>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`;

const robots = `# Search engines and AI assistants are welcome.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${U}/sitemap.xml
`;

const llms = `# ${site.name}

> Steel fabrication and welding workshop with 10 years of experience, at ${fullAddress}, ${site.region}, South Africa. Makes and installs sliding and swing gates, palisade, ClearVu/mesh and slatted fencing, steel balustrades and staircases, pool/balcony/deck railings, burglar bars and gate motors for homes, builders and businesses across Saldanha Bay and the West Coast. Every job is measured on site, fabricated in the Vredenburg workshop and installed by the same team.

## Contact
- Phone: ${site.phone} (international ${site.phoneIntl})
- WhatsApp: https://wa.me/${site.whatsapp}
${site.email ? `- Email: ${site.email}\n` : ''}- Workshop: ${fullAddress}, ${site.region}, South Africa
${site.hours.length ? `- Hours: ${site.hours.join('; ')}\n` : ''}- How to get a quote: send a photo of the spot, rough measurements and the town on WhatsApp; the team then visits to measure and gives a price. Prices are not published because every job is made to measure.

## Areas served
${towns.map(t => `- ${t.name}`).join('\n')}
- Further along the West Coast on request

## Services
${services.map(s => `- [${s.short}](${U}${svcUrl(s)}): ${s.desc}`).join('\n')}

## Other pages
- [Home, photo gallery and quote form](${U}/)
- [Areas we serve](${U}/areas)
- [Sitemap](${U}/sitemap.xml)

## Frequently asked questions
${faqs.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}
`;

/* ── write ───────────────────────────────────────────── */
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
const put = (path, html) => { const f = `${OUT}${path}`; mkdirSync(f.slice(0, f.lastIndexOf('/')) || OUT, { recursive: true }); writeFileSync(f, html); };
put('/index.html', home());
services.forEach(s => put(`/${s.slug}.html`, servicePage(s)));
put('/areas.html', areasPage());
put('/404.html', notFound());
put('/sitemap.xml', sitemap);
put('/robots.txt', robots);
put('/llms.txt', llms);
['assets', 'styles.css', 'script.js'].forEach(p => cpSync(p, `${OUT}/${p}`, { recursive: true }));
console.log(`Built ${services.length + 3} pages into ${OUT}/ for ${U}`);
