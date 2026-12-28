// One file makes every page, so the header, footer and SEO tags can never drift apart. Run: npm run build
// This is wiring only. The look, the sections and the words are yours to design for this business.
import fs from 'node:fs';
import path from 'node:path';
import { pages, extra } from './pages.mjs';
import { icon, arrow } from './parts.mjs';

export const S = {
  url: 'https://sarniasites.github.io/harben-electrical-services/',
  name: 'Harben Electrical Services Ltd', area: 'Jersey', type: 'Electrician',
  tel: '+441534787788', telShow: '01534 787788', local: '787788', mobile: '+447797752741', mobileShow: '07797 752741',
  email: 'office@harbenelectrical.co.uk', facebook: 'https://www.facebook.com/profile.php?id=100063759811457',
  address: { addressLocality: 'St Ouen', addressRegion: 'Jersey', addressCountry: 'JE' },   // street address left out until the owner confirms which one is right (see README)
  hours: null,
  formEmail: process.env.FORM_EMAIL || 'hello@sarnia.site',   // draft enquiries go to the studio. FORM_EMAIL=name@example.com npm run build changes it
  transition: 'wipe',
  fonts: ['assets/fonts/rethink-sans.woff2'],
};
const V = Date.now().toString(36);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- helpers every page gets -------------------------------------------------------------------
const ctx = (p) => {
  const depth = p.file.split('/').length - 1, r = depth ? '../'.repeat(depth) : './';
  const to = (slug) => (slug === '' ? r : `${r}${slug}/`);
  // <img> with two sizes. name is 'work/brakes' or 'stock/slate-valley'; expects name.webp and name-sm.webp
  const img = (name, alt, { sizes = '(min-width: 768px) 50vw, 100vw', cls = '', eager = false, vt = '' } = {}) => {
    const [w, h] = size(`images/${name}.webp`), [sw] = size(`images/${name}-sm.webp`);
    return `<img src="${r}images/${name}.webp" srcset="${r}images/${name}-sm.webp ${sw}w, ${r}images/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" class="${vt ? 'pic ' : ''}${cls}"${vt ? ` style="view-transition-name:pic-${vt}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const lines = (...l) => l.map((t) => `<span class="ln"><span>${t}</span></span>`).join(' ');
  return { r, to, img, lines, S, page: p };
};
// width and height straight from the WebP header, so nothing shifts while loading
function size(f) {
  const b = fs.readFileSync(f), k = b.toString('latin1', 12, 16);
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
}

// ---- header, footer, head ----------------------------------------------------------------------
const MARK = '<svg viewBox="302 405 1310 1048" fill="currentColor" aria-hidden="true"><path d="M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z"/></svg>';
export const credit = `<a class="credit" href="https://sarniasites.com" target="_blank" rel="noopener">${MARK}<span>Made by Sarnia Sites</span></a>`;
const navItems = () => pages.filter((p) => p.nav);
const here = (p, q) => (p === q || (q.slug && p.slug.startsWith(q.slug + '/')) ? ' aria-current="page"' : '');
const link = (c, q, label) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${label || q.nav || q.label}</a>`;
const listed = () => pages.filter((p) => p.slug && !p.slug.includes('/'));

const header = (c) => `<header class="site-header" data-header><div class="wrap bar">
<a class="logo" href="${c.to('')}" aria-label="Harben Electrical, home"><img src="${c.r}images/brand/logo.svg" width="2948" height="388" alt="Harben Electrical"></a>
<nav class="links" aria-label="Main">${navItems().map((q) => link(c, q)).join('')}</nav>
<a class="btn btn-line" href="tel:${S.tel}">${S.telShow}</a>
<div class="ml-auto flex items-center gap-1 min-[1060px]:hidden"><a class="round" href="tel:${S.tel}" aria-label="Call ${S.telShow}">${icon('phone')}</a>
<button class="round opener" type="button" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Menu"><i class="block"><span></span><span></span></i></button></div></div></header>
<div class="menu" id="menu" data-menu><div class="flex items-center justify-between" style="height:var(--header-h)"><a class="logo" href="${c.to('')}" aria-label="Harben Electrical, home"><img src="${c.r}images/brand/logo.svg" width="2948" height="388" alt="" style="width:178px"></a><button class="round" type="button" data-menu-close aria-label="Close menu">${icon('close')}</button></div>
<nav class="mt-4" aria-label="Menu">${link(c, pages[0], 'Home')}${listed().map((q) => link(c, q, q.label)).join('')}</nav>
<p class="mt-auto pt-8 text-lg"><a class="inline" href="tel:${S.tel}">${S.telShow}</a><br><a class="inline" href="mailto:${S.email}">${S.email}</a></p></div>`;
const footer = (c) => `<footer class="foot on-dark"><div class="wrap pt-16 pb-8 grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
<div class="col-span-2 md:col-span-1"><img src="${c.r}images/brand/logo-full.svg" width="2948" height="514" alt="Harben Electrical Services Ltd" class="w-60" loading="lazy"><p class="soft mt-5 max-w-xs">Domestic and commercial electricians in St Ouen, Jersey. NICEIC approved contractor.</p></div>
<ul>${listed().slice(0, 5).map((q) => `<li>${link(c, q, q.label)}</li>`).join('')}</ul>
<ul>${listed().slice(5).map((q) => `<li>${link(c, q, q.label)}</li>`).join('')}</ul>
<ul class="col-span-2 md:col-span-1"><li><a href="tel:${S.tel}">Office ${S.telShow}</a></li><li><a href="tel:${S.mobile}">Dayle ${S.mobileShow}</a></li><li><a href="mailto:${S.email}">${S.email}</a></li><li><a href="${S.facebook}" target="_blank" rel="noopener">Facebook</a></li><li><a href="${S.facebook}&sk=reviews" target="_blank" rel="noopener">Leave a review</a></li></ul></div>
<div class="wrap pb-10 flex flex-wrap items-center justify-between gap-4 text-sm"><p class="soft">&copy; <span data-year>${new Date().getFullYear()}</span> ${esc(S.name)}</p>${credit}</div></footer>
<div class="dock" data-actionbar><a class="btn btn-act" href="tel:${S.tel}">${icon('phone')}${S.telShow}</a><a class="btn btn-line" href="${c.to('contact')}#details">Send details</a></div>`;

const jsonld = (p) => {
  const id = S.url + '#business', out = [];
  const biz = { '@type': S.type, '@id': id, name: S.name, url: S.url, image: S.url + 'images/og-image.jpg', areaServed: S.area };
  if (S.tel) biz.telephone = S.tel; if (S.email) biz.email = S.email; if (S.facebook) biz.sameAs = [S.facebook];
  if (S.address) biz.address = { '@type': 'PostalAddress', ...S.address };
  if (S.hours) biz.openingHoursSpecification = S.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  out.push(biz);
  if (p.service) out.push({ '@type': 'Service', name: p.service, provider: { '@id': id }, areaServed: S.area, url: S.url + p.slug + '/' });
  if (p.slug) out.push({ '@type': 'BreadcrumbList', itemListElement: ['', ...p.slug.split('/').map((_, i, l) => l.slice(0, i + 1).join('/'))].map((slug, i) => ({ '@type': 'ListItem', position: i + 1, name: slug ? pages.find((q) => q.slug === slug).label : 'Home', item: S.url + (slug ? slug + '/' : '') })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': out });
};
const head = (c) => { const p = c.page, url = S.url + (p.slug ? p.slug + '/' : ''), og = S.url + (p.og || 'images/og-image.jpg'); return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>${p.base ? `<base href="${new URL(S.url).pathname}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(S.name)}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#252525"><link rel="icon" href="${c.r}images/favicon.ico" sizes="32x32"><link rel="icon" href="${c.r}images/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.r}images/apple-touch-icon.png"><link rel="manifest" href="${c.r}images/site.webmanifest">
${S.fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${c.r}${f}" crossorigin>`).join('')}${p.heroPhone ? `<link rel="preload" as="image" media="(max-width: 899px) and (orientation: portrait)" href="${c.r}images/${p.heroPhone}.webp" fetchpriority="high">` : ''}${p.hero ? `<link rel="preload" as="image"${p.heroPhone ? ' media="(min-width: 900px), (orientation: landscape)"' : ''} href="${c.r}images/${p.hero}.webp" imagesrcset="${c.r}images/${p.hero}-sm.webp ${size(`images/${p.hero}-sm.webp`)[0]}w, ${c.r}images/${p.hero}.webp ${size(`images/${p.hero}.webp`)[0]}w" imagesizes="${p.heroSizes || '100vw'}" fetchpriority="high">` : ''}
<link rel="stylesheet" href="${c.r}assets/css/styles.css?v=${V}">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[target],[download]"}}]},"eagerness":"moderate"}]}</script>
${p.noindex ? '' : `<script type="application/ld+json">${jsonld(p)}</script>`}`; };

// ---- write everything --------------------------------------------------------------------------
for (const p of pages) p.file = p.slug ? `${p.slug}/index.html` : 'index.html';
for (const p of [...pages, ...extra]) {
  const c = ctx(p), body = p.body(c);
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, `<!doctype html>
<html lang="en-GB" data-pt="${S.transition}"><head>${head(c)}</head>
<body>${p.base ? '' : '<a class="sr-only focus:not-sr-only" href="#main">Skip to content</a>'}${header(c)}<main id="main">${body}</main>${footer(c)}
<script type="module" src="${c.r}assets/js/main.js?v=${V}"></script></body></html>\n`);
}
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${S.url}${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}sitemap.xml\n`);
fs.writeFileSync('.gitignore', 'node_modules/\n.DS_Store\n');
console.log(`${pages.length} pages + thanks + 404`);
