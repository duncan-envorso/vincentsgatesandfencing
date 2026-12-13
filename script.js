{
/* All content is already in the HTML (built by build.mjs). This file only adds behaviour. */
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ── mobile menu ─────────────────────────────────────── */
const nav = $('#nav'), menu = $('#menu');
menu?.addEventListener('click', () => {
  const o = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', o);
  menu.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
});
nav?.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });

/* ── gallery filters (home) ──────────────────────────── */
const grid = $('#grid'), more = $('#more');
let cut = true;
const visibleTiles = g => $$('.tile', g).filter(t => !t.hidden);
const applyCut = () => {
  if (!grid) return;
  const vis = visibleTiles(grid);
  vis.forEach((t, i) => t.classList.toggle('extra', cut && i >= 8));
  grid.classList.toggle('cut', cut);
  if (more) { more.hidden = !cut || vis.length <= 8; more.textContent = `Show all ${vis.length} photos`; }
};
const setCat = c => {
  if (!grid) return;
  const btns = $$('#filters button');
  const ok = btns.some(b => b.dataset.c === c) ? c : 'All';
  btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.c === ok));
  $$('.tile', grid).forEach(t => { t.hidden = ok !== 'All' && t.dataset.c !== ok; });
  applyCut();
};
$('#filters')?.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setCat(b.dataset.c); });
more?.addEventListener('click', () => { cut = false; applyCut(); });
applyCut();

/* ── photo viewer (any .grid of .tile links) ─────────── */
const lb = $('#lb');
let list = [], cur = 0;
const showPhoto = i => {
  cur = (i + list.length) % list.length;
  const t = list[cur];
  $('#lbimg').src = t.getAttribute('href');
  $('#lbimg').alt = t.querySelector('img').alt;
  $('#lbcap').textContent = `${t.querySelector('img').alt}  ·  ${cur + 1} of ${list.length}`;
};
document.addEventListener('click', e => {
  const t = e.target.closest('.grid .tile');
  if (!t || !lb || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  list = visibleTiles(t.closest('.grid'));
  showPhoto(list.indexOf(t));
  if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
});
if (lb) {
  $('#lbx').addEventListener('click', () => lb.close());
  $('#lbp').addEventListener('click', () => showPhoto(cur - 1));
  $('#lbn').addEventListener('click', () => showPhoto(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') showPhoto(cur + 1); if (e.key === 'ArrowLeft') showPhoto(cur - 1); });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showPhoto(cur + (d < 0 ? 1 : -1)); tx = null; });
}

/* ── quote form → WhatsApp / email (home) ────────────── */
const form = $('#qform');
if (form) {
  const err = $('#f-err'), out = $('#out');
  const WA = form.dataset.wa, EMAIL = form.dataset.email, PHONE = form.dataset.phone;
  const fields = ['f-name', 'f-town', 'f-phone', 'f-when', 'f-msg'];
  const KEY = 'vgf-quote-draft';
  let lastMsg = '';
  const saveDraft = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...Object.fromEntries(fields.map(f => [f, $('#' + f).value])), needs: $$('#f-need input:checked').map(i => i.value) })); } catch {} };
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d) { fields.forEach(f => { if (d[f]) $('#' + f).value = d[f]; }); $$('#f-need input').forEach(i => { i.checked = (d.needs || []).includes(i.value); }); }
  } catch {}
  // /?need=Palisade%20fencing#quote ticks that service
  const need = new URLSearchParams(location.search).get('need');
  if (need) { const box = $$('#f-need input').find(i => i.value === need); if (box) { box.checked = true; saveDraft(); } }

  form.addEventListener('input', e => { e.target.classList?.remove('bad'); $('#f-need').classList.remove('bad'); saveDraft(); });
  form.addEventListener('change', saveDraft);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#f-name').value.trim(), town = $('#f-town').value, phone = $('#f-phone').value.trim(), when = $('#f-when').value;
    const needs = $$('#f-need input:checked').map(i => i.value), msg = $('#f-msg').value.trim();
    const problems = [];
    if (!name) { problems.push('your name'); $('#f-name').classList.add('bad'); }
    if (phone && phone.replace(/\D/g, '').length < 9) { problems.push('a full phone number'); $('#f-phone').classList.add('bad'); }
    if (!needs.length && !msg) { problems.push('what you need'); $('#f-need').classList.add('bad'); }
    if (problems.length) {
      err.textContent = 'Please add ' + problems.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.';
      return;
    }
    err.textContent = '';
    lastMsg = [
      `Hi Vincent, I’d like a quote please.`, ``,
      `Name: ${name}`, `Town: ${town}`,
      phone ? `Phone: ${phone} (${when.toLowerCase()})` : '',
      needs.length ? `Need: ${needs.join(', ')}` : '',
      msg ? `Details: ${msg}` : '',
    ].filter((l, i) => l || i === 1).join('\n');
    const btns = [];
    if (WA) btns.push(`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(lastMsg)}">Send on WhatsApp</a>`);
    if (EMAIL) btns.push(`<a class="btn ghost" href="mailto:${esc(EMAIL)}?subject=${encodeURIComponent('Quote request – ' + name)}&body=${encodeURIComponent(lastMsg)}">Send by email</a>`);
    if (!btns.length && PHONE) btns.push(`<span>Copy the message below and send it to <b>${esc(PHONE)}</b>.</span>`);
    if (WA) btns.push(`<p class="saved">Tip: after it opens, send a photo of the spot in the same chat. It helps Vincent price it faster.</p>`);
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
}

/* ── header state, active menu item, mobile action bar ── */
const hdr = $('.top'), mbar = $('#mbar');
const onScroll = () => hdr?.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const navLinks = $$('#nav a[href^="/#"]:not(.btn)');
if (location.pathname === '/' || location.pathname.endsWith('/index.html')) {
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '/#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => { const t = document.getElementById(a.getAttribute('href').slice(2)); if (t) spy.observe(t); });
} else {
  navLinks.concat($$('#nav a[href^="/"]:not(.btn)')).forEach(a => { if (a.getAttribute('href') === location.pathname) a.classList.add('on'); });
}
const q = $('#quote');
if (q && mbar) {
  const formSeen = new IntersectionObserver(es => es.forEach(en => mbar.classList.toggle('away', en.isIntersecting)), { threshold: .15 });
  formSeen.observe(q);
}
}
