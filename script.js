{
const S = window.SITE || {};
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ── content ───────────────────────────────────────────── */
const C = '#2B2F33', O = '#F26A1B', G = '#6B7178';
const icons = {
  sliding: `<svg viewBox="0 0 120 80"><rect x="4" y="72" width="112" height="4" fill="${C}"/><rect x="10" y="14" width="76" height="52" fill="none" stroke="${C}" stroke-width="4"/>${[22,34,46,58,70].map(x=>`<rect x="${x}" y="14" width="4" height="52" fill="${C}"/>`).join('')}<circle cx="22" cy="70" r="4" fill="${C}"/><circle cx="74" cy="70" r="4" fill="${C}"/><path d="M92 40h20m0 0-7-7m7 7-7 7" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  swing: `<svg viewBox="0 0 120 80"><rect x="4" y="10" width="6" height="64" fill="${C}"/><rect x="110" y="10" width="6" height="64" fill="${C}"/><path d="M12 18 L56 26 V66 L12 70Z M108 18 L64 26 V66 L108 70Z" fill="none" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>${[24,36,46].map(x=>`<line x1="${x}" y1="${18+(x-12)*.18}" x2="${x}" y2="${70-(x-12)*.09}" stroke="${C}" stroke-width="3"/>`).join('')}${[74,84,96].map(x=>`<line x1="${x}" y1="${18+(108-x)*.18}" x2="${x}" y2="${70-(108-x)*.09}" stroke="${C}" stroke-width="3"/>`).join('')}<path d="M40 78 Q60 70 80 78" stroke="${O}" stroke-width="3" fill="none" stroke-dasharray="4 4"/></svg>`,
  palisade: `<svg viewBox="0 0 120 80">${[8,26,44,62,80,98].map(x=>`<polygon points="${x},16 ${x+5},4 ${x+10},16 ${x+10},74 ${x},74" fill="${C}"/><polygon points="${x+5},4 ${x+10},16 ${x+10},74 ${x+7},74 ${x+7},16" fill="${G}"/>`).join('')}<rect x="2" y="24" width="116" height="6" fill="${O}"/><rect x="2" y="60" width="116" height="6" fill="${O}"/></svg>`,
  clearvu: `<svg viewBox="0 0 120 80"><rect x="4" y="6" width="6" height="70" fill="${C}"/><rect x="110" y="6" width="6" height="70" fill="${C}"/>${Array.from({length:16},(_,i)=>`<line x1="${16+i*6}" y1="10" x2="${16+i*6}" y2="72" stroke="${C}" stroke-width="1.6"/>`).join('')}${Array.from({length:6},(_,i)=>`<line x1="12" y1="${14+i*11}" x2="108" y2="${14+i*11}" stroke="${C}" stroke-width="1.6"/>`).join('')}<path d="M12 10 L40 4 L68 10 L96 4 L108 8" stroke="${O}" stroke-width="3" fill="none"/></svg>`,
  bars: `<svg viewBox="0 0 120 80"><rect x="22" y="4" width="76" height="70" fill="#dfe6ea" stroke="${C}" stroke-width="4"/><line x1="60" y1="4" x2="60" y2="74" stroke="${G}" stroke-width="2"/>${[34,48,72,86].map(x=>`<rect x="${x-2}" y="4" width="4" height="70" fill="${C}"/>`).join('')}<rect x="22" y="36" width="76" height="4" fill="${C}"/><circle cx="34" cy="38" r="4" fill="${O}"/><circle cx="48" cy="38" r="4" fill="${O}"/><circle cx="72" cy="38" r="4" fill="${O}"/><circle cx="86" cy="38" r="4" fill="${O}"/></svg>`,
  motor: `<svg viewBox="0 0 120 80"><rect x="4" y="72" width="112" height="4" fill="${C}"/><rect x="18" y="22" width="56" height="48" rx="6" fill="${O}"/><rect x="18" y="22" width="56" height="10" rx="5" fill="#ff9454"/><rect x="28" y="44" width="36" height="4" rx="2" fill="${C}"/><rect x="28" y="54" width="22" height="4" rx="2" fill="${C}"/><rect x="74" y="58" width="40" height="8" fill="${C}"/>${[78,86,94,102,110].map(x=>`<rect x="${x}" y="54" width="4" height="4" fill="${C}"/>`).join('')}<path d="M92 12 l-8 14 h8 l-6 14" stroke="${C}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

const services = [
  { img: 'modern-bar-sliding-gate', t: 'Sliding and swing gates', c: 'Gates', d: 'Sliding gates for driveways, and swing gates where there’s room to open. Plain bars, palisade, slats or decorative scrollwork.', l: ['Built to your opening and slope', 'Track, wheels and guide rollers', 'Ready for a motor, or fitted with one'] },
  { img: 'blue-slatted-fence', t: 'Slatted gates and fencing', c: 'Fencing', d: 'Steel frames with horizontal slats for privacy and a clean, modern look, in timber or wood-look composite.', l: ['Gates and matching fence panels', 'Between piers or on top of walls', 'Frame colour to suit the house'] },
  { img: 'galvanised-palisade-wall', t: 'Palisade fencing', c: 'Fencing', d: 'Tough steel pales with spear tops. Secure, see-through, and the classic look for homes, yards and industrial sites.', l: ['Freestanding or on top of a wall', 'Galvanised or painted', 'Matching gates'] },
  { img: 'mesh-fencing-security-gates', t: 'Mesh and ClearVu fencing', c: 'Fencing', d: 'High-security mesh that’s hard to climb or cut, with heavy-duty gates for homes, complexes and businesses.', l: ['Mesh panels and posts', 'Single and double security gates', 'Supplied and installed'] },
  { img: 'staircase-timber-handrail', t: 'Staircases and balustrades', c: 'Balustrades & stairs', d: 'Steel stair frames and balustrades for inside the house, from simple bars to feature designs, with steel or timber handrails.', l: ['Stairs, landings and lofts', 'Horizontal, vertical or feature bars', 'Steel or timber handrails'] },
  { img: 'waterfront-railing', t: 'Railings', c: 'Railings', d: 'Pool, deck, balcony and step railings that keep people safe without blocking the view.', l: ['Pools, decks and waterfronts', 'Outdoor steps and terraces', 'Gates to match'] },
];
const also = [
  { k: 'bars', t: 'Burglar bars', d: 'Made to measure for windows and doors, plain or decorative.' },
  { k: 'motor', t: 'Gate motors', d: 'New motors with battery backup, or motorising your existing gate.' },
];

const work = [
  ['charcoal-slatted-gate', 'Gates', 'Charcoal slatted sliding gate with matching pedestrian gate', 'big'],
  ['staircase-balustrade', 'Balustrades & stairs', 'Staircase balustrade with rectangular feature bars', ''],
  ['waterfront-railing', 'Railings', 'Railing along a waterfront pool deck', ''],
  ['landing-balustrade', 'Balustrades & stairs', 'Landing balustrade with square posts and caps', 'tall'],
  ['modern-bar-sliding-gate', 'Gates', 'Vertical-bar sliding gate with matching fence panel', ''],
  ['decorative-sliding-gate', 'Gates', 'Sliding gate with decorative scrollwork and spear tops', ''],
  ['galvanised-palisade-wall', 'Fencing', 'Galvanised palisade panels on a boundary wall', ''],
  ['mesh-fencing-security-gates', 'Fencing', 'Mesh fencing with double security gates for ground-floor units', 'big'],
  ['loft-balustrade', 'Balustrades & stairs', 'Loft balustrade with horizontal bars and a timber cap', 'tall'],
  ['white-sliding-gate', 'Gates', 'White sliding gate with bar infill', ''],
  ['blue-slatted-fence', 'Fencing', 'Slatted fence panels between wall piers', ''],
  ['staircase-timber-handrail', 'Balustrades & stairs', 'Steel staircase with timber treads and handrail', ''],
  ['galvanised-sliding-gate', 'Gates', 'Galvanised sliding gate between brick piers', ''],
  ['timber-clad-gate-spikes', 'Gates', 'Galvanised sliding gate clad in timber, with spikes on top', 'tall'],
  ['outdoor-stair-railing', 'Railings', 'Outdoor stair railing and terrace balustrade', ''],
  ['charcoal-wall-fencing', 'Fencing', 'Charcoal bar fencing along a boundary wall', ''],
  ['waterfront-railing-steps', 'Railings', 'Railing with a stair section down to the water', 'wide'],
  ['mesh-fencing-gates-2', 'Fencing', 'Mesh fencing and security gates along a walkway', ''],
].map(([f, c, t, z]) => ({ src: `/assets/work/${f}.jpg`, sm: `/assets/work/${f}-sm.jpg`, c, t, z }));
// Extra photos added in site.config.js show up at the end, under "All".
(S.work || []).forEach(w => w && w.src && work.push({ src: w.src, sm: w.src, c: w.category || 'Other', t: w.caption || 'Recent job', z: '' }));

const why = [
  ['You deal with Vincent', 'No call centre, no salesman. The owner quotes, builds and fits your job himself.'],
  ['Built in our own workshop', 'Every gate and panel is cut and welded at 31 Proses Street, Vredenburg, to your measurements.'],
  ['Measured properly', 'A site visit before the price, so the gate fits your opening, slope and wall the first time.'],
  ['Local for the long run', 'We’re down the road, not a long drive away. Easy to reach if something needs looking at later.'],
];

const finishes = [
  ['Hot-dip galvanised', 'Zinc-coated inside and out. The toughest choice right on the coast.', 'Best near the sea'],
  ['Galvanised and painted', 'Galvanising underneath, paint in your colour on top. Long life and the look you want.', 'Longest life + colour'],
  ['Primer and paint', 'Lower upfront cost. Works further inland, but needs repainting more often near the sea.', 'Budget option'],
];

const steps = [
  ['Send a message', 'WhatsApp or call with a photo of the spot and rough measurements.'],
  ['Site visit and price', 'Vincent comes out, measures properly, talks finish and options, then gives you the price.'],
  ['Built in Vredenburg', 'Your gate or fence is cut, welded and finished in our workshop.'],
  ['Fitted and tested', 'Installed, checked and, with a motor, set up with your remotes and shown to you.'],
];

const towns = ['Vredenburg', 'Saldanha', 'Langebaan', 'St Helena Bay', 'Paternoster', 'Jacobsbaai', 'Hopefield', 'Velddrif', 'Laaiplek'];

const faqs = [
  ['What should I send to get a price?', 'A couple of photos of the opening or fence line, rough measurements (width of the driveway, length of fence), and which town you’re in. That’s enough for Vincent to give you an idea and book a visit to measure properly.'],
  ['Palisade or ClearVu: which one?', 'Palisade is the strong, classic spear-top fence that’s easy to see through. ClearVu is a tight mesh that’s much harder to climb or cut, with a cleaner modern look. ClearVu usually costs more. Vincent can show you both and price each for your site.'],
  ['Sliding gate or swing gate?', 'A sliding gate needs space along the inside of the wall but no room to swing, and it isn’t pushed around by the wind. A swing gate needs clear space to open into, and suits shorter walls or pedestrian entrances. A slope in the driveway can decide it, which is one reason we measure on site.'],
  ['Can you put a motor on my existing gate?', 'Often, yes, as long as the gate runs freely and is in good condition. Send a photo or video of it opening and closing and Vincent will tell you whether it can be motorised as it is or needs some work first.'],
  ['Will my gate motor work when the power is off?', 'Gate motors normally run off a battery that the mains keeps charged, so they keep opening and closing through a power cut until the battery runs low. Ask about battery size if you get long outages.'],
  ['Why does the finish matter so much here?', 'Salt in the air on the West Coast rusts unprotected steel quickly. Galvanising protects the steel itself, so a galvanised gate lasts much longer near the sea than one that’s only painted.'],
  ['Do you do work inside the house too?', 'Yes. Staircases, balustrades, loft and landing railings are a big part of what we build, in plain steel or with timber handrails and treads. Send a photo of the space and the height of the drop.'],
  ['How long does a job take?', 'It depends on the size of the job and the finish (galvanising adds time because the steel goes away to be dipped). Vincent will give you a timeline along with the price.'],
];

/* ── render ─────────────────────────────────────────────── */
$('#svc').innerHTML = services.map(s => `<article class="card"><img src="/assets/work/${s.img}-sm.jpg" alt="${s.t}: example of our work" loading="lazy" width="720" height="540"><div><h3>${s.t}</h3><p>${s.d}</p><ul>${s.l.map(x => `<li>${x}</li>`).join('')}</ul><div class="acts"><button type="button" data-see="${s.c}">See examples</button><button type="button" data-quote="${s.t}">Quote for this</button></div></div></article>`).join('');
$('#also').innerHTML = also.map(a => `<div>${icons[a.k].replaceAll('#2B2F33', '#fff')}<div><h3>${a.t}</h3><p>${a.d}</p></div></div>`).join('');
$('#whylist').innerHTML = why.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('');
$('#fin').innerHTML = finishes.map(([b, t, e]) => `<div class="fin"><b>${b}</b><span>${t}</span><em>${e}</em></div>`).join('');
$('#steps').innerHTML = steps.map(([b, t]) => `<li><h3>${b}</h3><p>${t}</p></li>`).join('');
$('#towns').innerHTML = towns.map((t, i) => i === 0 ? `<li class="home">${t}<small>Workshop</small></li>` : `<li>${t}</li>`).join('');
$('#faqs').innerHTML = faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
$('#f-town').innerHTML = [...towns, 'Somewhere else'].map(t => `<option>${t}</option>`).join('');
$('#f-need').innerHTML = [...services.map(s => s.t), ...also.map(a => a.t), 'Repair or other'].map((t, i) => `<label><input type="checkbox" id="need-${i}" value="${t}"><span>${t}</span></label>`).join('');
$('#yr').textContent = new Date().getFullYear();

/* ── site details from site.config.js ───────────────────── */
const has = {
  phone: !!S.phone, whatsapp: !!S.whatsapp, email: !!S.email,
  hours: !!(S.hours && S.hours.length), facebook: !!S.facebook, instagram: !!S.instagram,
};
$$('[data-need]').forEach(el => { if (!has[el.dataset.need]) el.hidden = true; else el.hidden = false; });

const fill = { phone: S.phone, email: S.email, address: S.address, hours: (S.hours || []).join('\n') };
$$('[data-fill]').forEach(el => { el.textContent = fill[el.dataset.fill] || ''; });

const waNum = String(S.whatsapp || '').replace(/\D/g, '');
const telNum = String(S.phone || '').replace(/[^\d+]/g, '');
const waLink = text => `https://wa.me/${waNum}${text ? '?text=' + encodeURIComponent(text) : ''}`;
const links = {
  tel: telNum ? `tel:${telNum}` : '#quote',
  wa: waNum ? waLink('Hi Vincent, I’d like a quote for ') : '#quote',
  mail: S.email ? `mailto:${S.email}` : '#quote',
  fb: S.facebook || '#', ig: S.instagram || '#',
};
$$('[data-link]').forEach(a => {
  a.href = links[a.dataset.link];
  if (/^https?:/.test(a.href)) { a.target = '_blank'; a.rel = 'noopener'; }
});

/* work gallery + photo viewer */
const cats = ['All', ...new Set(work.map(w => w.c))];
let cat = 'All', shown = work, cur = 0;
const grid = $('#grid'), lb = $('#lb');
$('#filters').innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === 'All'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
const drawGrid = () => {
  shown = cat === 'All' ? work : work.filter(w => w.c === cat);
  grid.innerHTML = shown.map((w, i) => `<button class="tile ${w.z}" data-i="${i}" aria-label="View photo: ${esc(w.t)}"><img src="${esc(w.sm)}" alt="${esc(w.t)}" loading="lazy"><em>${esc(w.c)}</em><span>${esc(w.t)}</span></button>`).join('');
};
let cut = true;
const more = $('#more');
const drawCut = () => { grid.classList.toggle('cut', cut); more.hidden = !cut || shown.length <= 8; more.textContent = `Show all ${shown.length} photos`; };
drawGrid(); drawCut();
more.addEventListener('click', () => { cut = false; drawCut(); });
const setCat = c => {
  cat = cats.includes(c) ? c : 'All';
  $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x.dataset.c === cat));
  drawGrid(); drawCut();
};
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setCat(b.dataset.c); });
const showPhoto = i => {
  cur = (i + shown.length) % shown.length;
  const w = shown[cur];
  $('#lbimg').src = w.src; $('#lbimg').alt = w.t;
  $('#lbcap').textContent = `${w.t}  ·  ${cur + 1} of ${shown.length}`;
};
grid.addEventListener('click', e => {
  const t = e.target.closest('.tile'); if (!t) return;
  showPhoto(+t.dataset.i);
  if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
});
$('#lbx').addEventListener('click', () => lb.close());
$('#lbp').addEventListener('click', () => showPhoto(cur - 1));
$('#lbn').addEventListener('click', () => showPhoto(cur + 1));
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') showPhoto(cur + 1); if (e.key === 'ArrowLeft') showPhoto(cur - 1); });
let tx = null;
lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showPhoto(cur + (d < 0 ? 1 : -1)); tx = null; });

/* structured data for Google */
const ld = {
  '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness',
  name: 'Vincent’s Gates & Fencing',
  image: (S.url || '') + '/assets/work/charcoal-slatted-gate.jpg',
  slogan: 'Built Strong. Built Local.',
  address: { '@type': 'PostalAddress', streetAddress: '31 Proses Street', addressLocality: 'Vredenburg', postalCode: '7380', addressRegion: 'Western Cape', addressCountry: 'ZA' },
  areaServed: towns.map(t => ({ '@type': 'City', name: t })),
  makesOffer: [...services, ...also].map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.t } })),
};
if (S.phone) ld.telephone = S.phone;
if (S.email) ld.email = S.email;
if (S.url) ld.url = S.url;
if (S.owner) ld.founder = { '@type': 'Person', name: S.owner };
const sameAs = [S.facebook, S.instagram].filter(Boolean); if (sameAs.length) ld.sameAs = sameAs;
const sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ld);
document.head.appendChild(sc);

/* ── mobile menu ────────────────────────────────────────── */
const nav = $('#nav'), menu = $('#menu');
menu.addEventListener('click', () => {
  const o = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', o);
  menu.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
});
nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });

/* ── quote form → WhatsApp / email ──────────────────────── */
const form = $('#qform'), err = $('#f-err'), out = $('#out');
const fields = ['f-name', 'f-town', 'f-phone', 'f-when', 'f-msg'];
const KEY = 'vgf-quote-draft';
let lastMsg = '';
// keep an unsent draft in this browser so a visitor doesn't lose it
const saveDraft = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...Object.fromEntries(fields.map(f => [f, $('#' + f).value])), needs: $$('#f-need input:checked').map(i => i.value) })); } catch {} };
try {
  const d = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (d) { fields.forEach(f => { if (d[f]) $('#' + f).value = d[f]; }); $$('#f-need input').forEach(i => { i.checked = (d.needs || []).includes(i.value); }); }
} catch {}
form.addEventListener('input', e => { e.target.classList?.remove('bad'); $('#f-need').classList.remove('bad'); saveDraft(); });
form.addEventListener('change', saveDraft);

const quoteFor = t => {
  const box = $$('#f-need input').find(i => i.value === t);
  if (box) box.checked = true;
  saveDraft();
  $('#quote').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('#f-name').focus({ preventScroll: true }), 600);
};
$('#svc').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.see) { setCat(b.dataset.see); $('#work').scrollIntoView({ behavior: 'smooth' }); }
  if (b.dataset.quote) quoteFor(b.dataset.quote);
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#f-name').value.trim();
  const town = $('#f-town').value;
  const phone = $('#f-phone').value.trim();
  const when = $('#f-when').value;
  const needs = $$('#f-need input:checked').map(i => i.value);
  const msg = $('#f-msg').value.trim();
  const problems = [];
  if (!name) { problems.push('your name'); $('#f-name').classList.add('bad'); }
  if (phone && phone.replace(/\D/g, '').length < 9) { problems.push('a full phone number'); $('#f-phone').classList.add('bad'); }
  if (!needs.length && !msg) { problems.push('what you need'); $('#f-need').classList.add('bad'); }
  if (problems.length) {
    err.textContent = 'Please add ' + problems.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.';
    form.querySelector('.bad input, input.bad, .bad')?.focus?.();
    return;
  }
  err.textContent = '';
  lastMsg = [
    `Hi Vincent, I’d like a quote please.`,
    ``,
    `Name: ${name}`,
    `Town: ${town}`,
    phone ? `Phone: ${phone} (${when.toLowerCase()})` : '',
    needs.length ? `Need: ${needs.join(', ')}` : '',
    msg ? `Details: ${msg}` : '',
  ].filter((l, i) => l || i === 1).join('\n');
  const btns = [];
  if (waNum) btns.push(`<a class="btn" target="_blank" rel="noopener" href="${waLink(lastMsg)}">Send on WhatsApp</a>`);
  if (S.email) btns.push(`<a class="btn ghost" href="mailto:${esc(S.email)}?subject=${encodeURIComponent('Quote request – ' + name)}&body=${encodeURIComponent(lastMsg)}">Send by email</a>`);
  if (!btns.length && S.phone) btns.push(`<span>Copy the message below and send it to <b>${esc(S.phone)}</b>.</span>`);
  if (waNum) btns.push(`<p class="saved">Tip: after it opens, send a photo of the spot in the same chat. It helps Vincent price it faster.</p>`);
  $('#outbtns').innerHTML = btns.join('');
  $('#outtxt').textContent = lastMsg;
  out.hidden = false;
  out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(lastMsg); $('#copy').textContent = 'Copied'; }
  catch { $('#copy').textContent = 'Select the text above to copy'; }
  setTimeout(() => { $('#copy').textContent = 'Copy message'; }, 2500);
});

/* ── header state, active menu item, mobile action bar ── */
const hdr = $('.top'), mbar = $('#mbar');
const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const navLinks = $$('#nav a[href^="#"]:not(.btn)');
const spy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach(a => { const t = $(a.getAttribute('href')); if (t) spy.observe(t); });
// hide the phone action bar while the quote form is on screen
const formSeen = new IntersectionObserver(es => es.forEach(en => mbar.classList.toggle('away', en.isIntersecting)), { threshold: .15 });
formSeen.observe($('#quote'));

if (!S.phone && !S.whatsapp && !S.email) console.warn('site.config.js: add a phone, WhatsApp number or email so customers can reach you.');
}
