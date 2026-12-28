// Small drawn parts shared by every page.
import fs from 'node:fs';
const I = {
  phone: '<path d="M5 3.5h3.2l1.7 4.3-2.2 1.5a11.5 11.5 0 0 0 5 5l1.5-2.2 4.3 1.7V17a3 3 0 0 1-3.2 3A15.6 15.6 0 0 1 2 6.7 3 3 0 0 1 5 3.5z"/>',
  close: '<path d="M5 5l14 14M19 5L5 19"/>', prev: '<path d="M14.5 5l-7 7 7 7"/>', next: '<path d="M9.5 5l7 7-7 7"/>', up: '<path d="M5 15l7-7 7 7"/>', down: '<path d="M5 9l7 7 7-7"/>',
};
export const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
// the text-link arrow: a tube that runs out and turns back
export const arrow = '<svg viewBox="0 0 30 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1 4.5h21.5a2.5 2.5 0 0 1 0 5H8"/><path d="M22 1l6.5 6L22 13" stroke-linejoin="round"/></svg>';
export const go = (href, label) => `<a class="go" href="${href}"><span>${label}</span>${arrow}</a>`;
// tube round a corner: starts, turns the bend, turns back beside itself
export const tube = '<svg class="tube" data-draw viewBox="0 0 240 240" aria-hidden="true"><path pathLength="1" d="M10 15.5H96A128.5 128.5 0 0 1 224.5 144V186A5 5 0 0 0 235 186V144A139 139 0 0 0 96 5H10A5.25 5.25 0 0 0 10 15.5z"/></svg>';
export const strip = '<span class="strip" data-rise aria-hidden="true"></span>';
export const coil = `<svg class="coil" data-draw viewBox="0 0 600 420" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${[0, 22, 60, 82, 120, 142].map((o, i) => `<path style="--i:${i}" pathLength="1" d="M620 ${40 + o}H${330}A${190 - o} ${190 - o} 0 0 0 ${330} ${420 - o}H620"/>`).join('')}</svg>`;
const D = JSON.parse(fs.readFileSync('src/digits.json'));
const digits = (lit) => [...'787788'].map((n, i) => `<g transform="translate(${i * 152 + (n === '7' ? 4 : -6)} 0)">${D[n].map((d) => `<path${lit ? ` pathLength="1" style="--i:${i}"` : ''} d="${d}"/>`).join('')}</g>`).join('');
export const bigNumber = `<svg viewBox="6 0 890 224" aria-hidden="true"><g>${digits(false)}</g></svg><svg class="lit" data-draw viewBox="6 0 890 224" aria-hidden="true" style="position:absolute;inset:0">${digits(true)}</svg>`;
