// Site interactions. Small on purpose: nothing here runs on every scroll frame except the header check.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
const header = $('[data-header]'), bar = $('[data-actionbar]'), menu = $('[data-menu]'), opener = $('[data-menu-open]');
let last = scrollY, queued = false;
const onScroll = () => {
  queued = false; const y = scrollY, open = menu?.classList.contains('is-open');
  header?.classList.toggle('is-solid', y > 40);
  if (!open) header?.classList.toggle('is-hidden', y > 500 && y > last + 4 ? true : y < last - 4 || y < 500 ? false : header.classList.contains('is-hidden'));
  bar?.classList.toggle('is-shown', y > 400); last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

/* menu */
const setMenu = (open) => { if (!menu) return; menu.classList.toggle('is-open', open); menu.inert = !open; opener?.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) $('a,button', menu)?.focus({ preventScroll: true }); else opener?.focus({ preventScroll: true }); };
if (menu) { menu.inert = true; opener?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))); $('[data-menu-close]')?.addEventListener('click', () => setMenu(false)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); }); addEventListener('pagehide', () => { menu.classList.remove('is-open'); document.documentElement.style.overflow = ''; }); }

/* reveals, once each. Children of [data-stagger] get their delay from their place in the row */
$$('[data-stagger]').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i % 6)));
$$('[data-lines]').forEach((h) => $$('.ln', h).forEach((l, i) => l.firstElementChild?.style.setProperty('--i', i)));
const items = $$('[data-lines],[data-rise],[data-wipe],[data-draw]').filter((el) => !el.closest('[data-rail]'));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
items.forEach((el) => io.observe(el));
// a wipe starts fully clipped, which some browsers count as "not on screen": watch its parent instead
items.filter((el) => el.hasAttribute('data-wipe')).forEach((el) => { io.unobserve(el); new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { el.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(el.parentElement); });

// inside a rail, show the whole row at once: cards off to the side would otherwise stay hidden until swiped to
$$('[data-rail]').forEach((r) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { $$('[data-rise],[data-wipe],[data-draw]', r).forEach((el) => el.classList.add('in')); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(r));

/* rails: arrows and mouse drag. Touch already works */
$$('[data-rail]').forEach((rail) => {
  const n = rail.dataset.rail, prev = $(`[data-rail-prev="${n}"]`), next = $(`[data-rail-next="${n}"]`), step = () => (rail.children[1]?.offsetLeft ?? 316) - (rail.children[0]?.offsetLeft ?? 0);
  const update = () => { const max = rail.scrollWidth - rail.clientWidth; if (prev) prev.disabled = rail.scrollLeft < 4; if (next) next.disabled = rail.scrollLeft > max - 4; };
  const go = (d) => rail.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1)); next?.addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true }); addEventListener('resize', update); update();
  let down = false, x0 = 0, l0 = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { down = true; x0 = e.clientX; l0 = rail.scrollLeft; } });
  addEventListener('pointermove', (e) => { if (down && (rail.classList.contains('is-dragging') || Math.abs(e.clientX - x0) > 6)) { rail.classList.add('is-dragging'); rail.scrollLeft = l0 - (e.clientX - x0); } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (!rail.classList.contains('is-dragging')) return; rail.classList.remove('is-dragging'); const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; rail.addEventListener('click', block, { capture: true, once: true }); setTimeout(() => rail.removeEventListener('click', block, { capture: true }), 60); });
  $$('img', rail).forEach((i) => (i.draggable = false));
});

/* map: <div data-map="https://maps.google.com/maps?q=...&output=embed" data-map-title="Map showing ..."> loads when nearly on screen */
$$('[data-map]').forEach((m) => new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const f = document.createElement('iframe'); f.title = m.dataset.mapTitle; f.src = m.dataset.map; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; m.append(f); }, { rootMargin: '300px' }).observe(m));

/* forms: check in place, then a sending state */
$$('[data-form]').forEach((form) => {
  form.noValidate = true;
  const check = (i) => { const v = i.value.trim(); let ok = !(i.required && !v); if (ok && i.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (ok && i.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 6; i.closest('.field')?.classList.toggle('is-invalid', !ok); i.setAttribute('aria-invalid', String(!ok)); return ok; };
  const inputs = $$('.field input, .field textarea, .field select', form);
  inputs.forEach((i) => { i.addEventListener('blur', () => i.value && check(i)); i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i)); });
  form.addEventListener('submit', (e) => { const bad = inputs.filter((i) => !check(i)); if (bad.length) { e.preventDefault(); bad[0].focus(); return; } const b = $('[data-submit]', form); if (b) { b.disabled = true; b.textContent = 'Sending'; } });
});
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* the keypad: each button brings up one of our jobs, the bottom right pair dims it, Off turns the lights out */
$$('[data-scenes]').forEach((root) => {
  const stage = $('.stage', root), keys = $$('[data-scene]', root), say = $('[data-say]', root), up = $('[data-dim="up"]', root), down = $('[data-dim="down"]', root), levels = [0, .3, .55, .75]; let level = 0;
  const load = (img) => { if (img?.dataset.src) { img.srcset = img.dataset.srcset; img.src = img.dataset.src; delete img.dataset.src; } };
  const dim = (v) => stage.style.setProperty('--dim', v), sync = () => { up.disabled = level === 0; down.disabled = level === levels.length - 1; };
  const press = (k) => {
    keys.forEach((o) => o.setAttribute('aria-pressed', String(o === k))); const n = k.dataset.scene;
    if (n === 'off') { dim(.94); level = levels.length - 1; } else { const img = $(`[data-pic="${n}"]`, stage); load(img); const show = () => $$('img', stage).forEach((i) => i.classList.toggle('on', i === img)); img.complete ? show() : img.addEventListener('load', show, { once: true }); level = 0; dim(0); }
    sync(); say.innerHTML = $(`template[data-for="${n}"]`, root).innerHTML;
  };
  const turn = (d) => { const off = keys.find((k) => k.dataset.scene === 'off'); if (off.getAttribute('aria-pressed') === 'true') { press(keys.find((k) => $(`[data-pic="${k.dataset.scene}"]`, stage)?.classList.contains('on'))); level = levels.length - 2; } else level = Math.min(levels.length - 1, Math.max(0, level + d)); dim(levels[level]); sync(); };
  keys.forEach((k) => { k.addEventListener('click', () => press(k)); k.addEventListener('pointerenter', () => load($(`[data-pic="${k.dataset.scene}"]`, stage))); });
  up.addEventListener('click', () => turn(-1)); down.addEventListener('click', () => turn(1)); sync();
});

/* the four photo pages on the home page: the photo follows the name you're on */
$$('[data-names]').forEach((l) => { const d = $$('.door', l), on = (x) => d.forEach((o) => o.classList.toggle('on', o === x)); d.forEach((x) => { x.addEventListener('pointerenter', () => on(x)); x.addEventListener('focus', () => on(x)); }); });

/* photo pages: tap to enlarge, swipe or arrow through */
const box = $('[data-box]');
if (box) {
  const shots = $$('[data-shot]'), pic = $('img', box), cap = $('p', box); let at = 0, x = null;
  const show = (i) => { at = (i + shots.length) % shots.length; const s = $('img', shots[at]); pic.src = shots[at].dataset.shot; pic.alt = s.alt; cap.textContent = $('.cap', shots[at]).textContent; };
  shots.forEach((s, i) => s.addEventListener('click', () => { show(i); box.showModal(); document.documentElement.style.overflow = 'hidden'; }));
  box.addEventListener('close', () => { document.documentElement.style.overflow = ''; shots[at].focus({ preventScroll: true }); });
  $('[data-shut]', box).addEventListener('click', () => box.close()); $('[data-back]', box).addEventListener('click', () => show(at - 1)); $('[data-on]', box).addEventListener('click', () => show(at + 1));
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  box.addEventListener('pointerdown', (e) => (x = e.clientX)); box.addEventListener('pointerup', (e) => { if (x !== null && Math.abs(e.clientX - x) > 50) show(at + (e.clientX < x ? 1 : -1)); x = null; });
}
