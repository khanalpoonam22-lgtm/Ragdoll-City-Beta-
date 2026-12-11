// Top-down supercar art: Lamborghini-style wedge, Ferrari-style GT and a Bugatti Chiron-style hypercar.
// All cars point to +x (the nose). Length is about 88px, width about 38px at scale 1.
const TAU = Math.PI * 2;
const cache = new Map();
const probe = document.createElement('canvas'); probe.width = probe.height = 1;
const pg = probe.getContext('2d', { willReadFrequently: true });
export function rgb(c) {
  let v = cache.get(c); if (v) return v;
  pg.clearRect(0, 0, 1, 1); pg.fillStyle = '#888'; pg.fillStyle = c; pg.fillRect(0, 0, 1, 1);
  const d = pg.getImageData(0, 0, 1, 1).data; v = [d[0], d[1], d[2]]; cache.set(c, v); return v;
}
// k>0 lightens toward white, k<0 darkens toward black
export function shade(c, k) {
  const [r, g, b] = rgb(c), t = k > 0 ? 255 : 0, a = Math.abs(k);
  return `rgb(${Math.round(r + (t - r) * a)},${Math.round(g + (t - g) * a)},${Math.round(b + (t - b) * a)})`;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

function shadow(g, rx, ry) {
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(2, 4, rx, ry, 0, 0, TAU); g.fill();
}
function wheel(g, x, y, w, h, chrome) {
  g.fillStyle = '#07080a'; rr(g, x - w / 2, y - h / 2, w, h, 2.4); g.fill();
  g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x - w / 2 + 1.5, y - h / 2 + .4, w - 3, .9);
  g.fillStyle = chrome ? '#d9dde2' : '#7d848c'; rr(g, x - w * .27, y + (y < 0 ? h * .12 : -h * .5), w * .54, h * .38, 1.2); g.fill();
}
function paint(g, color, y0, y1) {
  const gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, shade(color, .38)); gr.addColorStop(.32, shade(color, .06)); gr.addColorStop(.7, color); gr.addColorStop(1, shade(color, -.45));
  return gr;
}
function gloss(g, y0, y1) {
  const gl = g.createLinearGradient(0, y0, 0, y1);
  gl.addColorStop(0, 'rgba(255,255,255,.28)'); gl.addColorStop(.38, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(0,0,0,.3)');
  g.fillStyle = gl; g.fill();
}
function glass(g, x0, x1) {
  const gr = g.createLinearGradient(x0, -10, x1, 10);
  gr.addColorStop(0, '#0d1d29'); gr.addColorStop(.5, '#25445a'); gr.addColorStop(1, '#0a141c'); return gr;
}
function mirrors(g, x, w, color) {
  g.fillStyle = shade(color, -.25); rr(g, x - 3, -w - 2.8, 6, 3.4, 1.4); g.fill(); rr(g, x - 3, w - .6, 6, 3.4, 1.4); g.fill();
}

// ---------------------------------------------------------------- LAMBORGHINI
export function drawLambo(g, x, y, a, color, s = 1) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  shadow(g, 46, 24);
  for (const [wx, wy] of [[-26, -17.5], [-26, 17.5], [27, -17.5], [27, 17.5]]) wheel(g, wx, wy, 16, 7.5, false);
  mirrors(g, 11, 18.5, color);
  // sharp wedge body
  g.beginPath(); g.moveTo(43, -4.5); g.lineTo(41, -8.5); g.lineTo(31, -13.5); g.lineTo(25, -17.5); g.lineTo(9, -18); g.lineTo(-9, -17); g.lineTo(-26, -18); g.lineTo(-36, -14); g.lineTo(-41, -9); g.lineTo(-41.5, 0); g.lineTo(-41, 9);
  g.lineTo(-36, 14); g.lineTo(-26, 18); g.lineTo(-9, 17); g.lineTo(9, 18); g.lineTo(25, 17.5); g.lineTo(31, 13.5); g.lineTo(41, 8.5); g.lineTo(43, 4.5); g.closePath();
  g.fillStyle = paint(g, color, -18, 18); g.fill(); gloss(g, -18, 18); g.lineWidth = 1.2; g.strokeStyle = shade(color, -.7); g.stroke();
  // hood: raised centre wedge with crease lines and vents
  g.beginPath(); g.moveTo(40, -3); g.lineTo(31, -8); g.lineTo(19, -9.5); g.lineTo(19, 9.5); g.lineTo(31, 8); g.lineTo(40, 3); g.closePath(); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill();
  g.strokeStyle = shade(color, -.55); g.lineWidth = 1; g.beginPath(); g.moveTo(41, -4); g.lineTo(30, -8.5); g.lineTo(18, -10); g.moveTo(41, 4); g.lineTo(30, 8.5); g.lineTo(18, 10); g.stroke();
  g.fillStyle = '#0c0e11'; g.beginPath(); g.moveTo(27, -2); g.lineTo(21, -3.5); g.lineTo(21, 3.5); g.lineTo(27, 2); g.closePath(); g.fill();
  // splitter + hex headlight Y signature
  g.fillStyle = '#0b0c0f'; g.beginPath(); g.moveTo(43.4, -5.5); g.lineTo(44.5, 0); g.lineTo(43.4, 5.5); g.lineTo(40, 6); g.lineTo(40, -6); g.closePath(); g.fill();
  g.strokeStyle = '#f4f7ff'; g.lineWidth = 1.5; g.lineCap = 'round';
  for (const m of [-1, 1]) { g.beginPath(); g.moveTo(37, m * 11); g.lineTo(32.5, m * 9.2); g.lineTo(28.5, m * 12.8); g.moveTo(32.5, m * 9.2); g.lineTo(35.5, m * 6.4); g.stroke(); }
  g.lineCap = 'butt';
  // windshield, roof, engine bay
  g.beginPath(); g.moveTo(17, -11); g.lineTo(5, -10); g.lineTo(-3, -9.5); g.lineTo(-3, 9.5); g.lineTo(5, 10); g.lineTo(17, 11); g.lineTo(21, 6); g.lineTo(21, -6); g.closePath();
  g.fillStyle = glass(g, -3, 21); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .8; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.moveTo(15, -9.5); g.lineTo(9, -9.5); g.lineTo(13, 9.5); g.lineTo(17, 9.5); g.fill();
  g.fillStyle = shade(color, -.18); g.fillRect(-14, -8.5, 11, 17); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(-14, -8.5, 11, 2);
  g.beginPath(); g.moveTo(-15, -9.5); g.lineTo(-30, -11.5); g.lineTo(-35.5, -6); g.lineTo(-35.5, 6); g.lineTo(-30, 11.5); g.lineTo(-15, 9.5); g.closePath(); g.fillStyle = '#0d1116'; g.fill();
  g.strokeStyle = '#3b4650'; g.lineWidth = 1; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-17 - i * 3.6, -10 + i * .4); g.lineTo(-17 - i * 3.6, 10 - i * .4); g.stroke(); }
  g.fillStyle = '#b5121b'; g.fillRect(-26, -2.2, 8, 4.4); // glowing V12
  // flank intakes
  g.fillStyle = '#0a0b0d';
  for (const m of [-1, 1]) { g.beginPath(); g.moveTo(-1, m * 17.6); g.lineTo(-10, m * 17.8); g.lineTo(-18, m * 13.5); g.lineTo(-8, m * 11.8); g.closePath(); g.fill(); }
  // hex taillights + diffuser + exhaust
  g.fillStyle = '#ff2a35'; for (const m of [-1, 1]) { g.beginPath(); g.moveTo(-41.5, m * 4.2); g.lineTo(-39.3, m * 8.8); g.lineTo(-36.5, m * 11); g.lineTo(-36.5, m * 8); g.lineTo(-39, m * 3.6); g.closePath(); g.fill(); }
  g.fillStyle = '#d6d9de'; for (const m of [-3.4, 3.4]) { g.beginPath(); g.arc(-42, m, 2, 0, TAU); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(-42, m, 1.1, 0, TAU); g.fill(); g.fillStyle = '#d6d9de'; }
  g.restore();
}

// ---------------------------------------------------------------- FERRARI
export function drawFerrari(g, x, y, a, color, s = 1) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  shadow(g, 47, 23);
  for (const [wx, wy] of [[-27, -17], [-27, 17], [26, -17], [26, 17]]) wheel(g, wx, wy, 15, 7.2, true);
  mirrors(g, 9, 17.6, color);
  g.beginPath(); g.moveTo(44, 0); g.quadraticCurveTo(43, -6.5, 35, -10.5); g.lineTo(23, -15); g.quadraticCurveTo(10, -18.5, -6, -17.6); g.lineTo(-26, -17.2); g.quadraticCurveTo(-37, -15.5, -41, -8.5);
  g.lineTo(-42.5, 0); g.lineTo(-41, 8.5); g.quadraticCurveTo(-37, 15.5, -26, 17.2); g.lineTo(-6, 17.6); g.quadraticCurveTo(10, 18.5, 23, 15); g.lineTo(35, 10.5); g.quadraticCurveTo(43, 6.5, 44, 0); g.closePath();
  g.fillStyle = paint(g, color, -18, 18); g.fill(); gloss(g, -18, 18); g.lineWidth = 1.2; g.strokeStyle = shade(color, -.65); g.stroke();
  // long hood with twin vents and centre crease
  g.strokeStyle = shade(color, -.5); g.lineWidth = 1; g.beginPath(); g.moveTo(42, 0); g.lineTo(19, 0); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.moveTo(41, -2); g.quadraticCurveTo(28, -9, 16, -8); g.lineTo(16, -1); g.lineTo(41, -1); g.fill(); g.beginPath(); g.moveTo(41, 2); g.quadraticCurveTo(28, 9, 16, 8); g.lineTo(16, 1); g.lineTo(41, 1); g.fill();
  g.fillStyle = '#0b0c0e'; for (const m of [-1, 1]) { g.beginPath(); g.moveTo(28, m * 4); g.lineTo(18, m * 5.2); g.lineTo(18, m * 8); g.lineTo(28, m * 7); g.closePath(); g.fill(); }
  // nose: black grille, slim headlights, prancing-horse shield
  g.fillStyle = '#0a0b0d'; rr(g, 41, -4.5, 3.6, 9, 1.5); g.fill();
  g.fillStyle = '#fff6d6'; for (const m of [-1, 1]) { g.beginPath(); g.moveTo(37.5, m * 6.6); g.quadraticCurveTo(33, m * 11, 27, m * 11.4); g.quadraticCurveTo(31, m * 7.6, 37.5, m * 5.6); g.closePath(); g.fill(); }
  g.fillStyle = '#f7d23a'; g.beginPath(); g.moveTo(38.4, -2); g.lineTo(38.4, 1.2); g.lineTo(36.7, 2.8); g.lineTo(35, 1.2); g.lineTo(35, -2); g.closePath(); g.fill(); g.fillStyle = '#111'; g.fillRect(36, -1, 1.3, 1.8);
  // cabin: windshield, body-colour roof, rear glass
  g.fillStyle = glass(g, -17, 17);
  g.beginPath(); g.moveTo(17, -11.5); g.quadraticCurveTo(10, -12.8, 6, -11.6); g.lineTo(6, 11.6); g.quadraticCurveTo(10, 12.8, 17, 11.5); g.lineTo(20.5, 6); g.lineTo(20.5, -6); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-6, -11.5); g.lineTo(-14, -9.5); g.lineTo(-17, -5); g.lineTo(-17, 5); g.lineTo(-14, 9.5); g.lineTo(-6, 11.5); g.closePath(); g.fill();
  g.fillStyle = shade(color, -.1); g.fillRect(-6, -11.5, 12, 23); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-6, -11.5, 12, 2.4);
  g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = .8; g.beginPath(); g.moveTo(17, -11.5); g.quadraticCurveTo(10, -12.8, 6, -11.6); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.moveTo(16, -10); g.lineTo(11, -10); g.lineTo(13, 10); g.lineTo(18, 9); g.fill();
  // flank intake scallops
  g.fillStyle = '#0b0c0e'; for (const m of [-1, 1]) { g.beginPath(); g.moveTo(-1, m * 17.3); g.quadraticCurveTo(-8, m * 17.8, -14, m * 15); g.quadraticCurveTo(-8, m * 13, -1, m * 13.6); g.closePath(); g.fill(); }
  // engine cover with louvres
  g.beginPath(); g.moveTo(-18, -9); g.lineTo(-32, -10.6); g.quadraticCurveTo(-37, -7, -37, 0); g.quadraticCurveTo(-37, 7, -32, 10.6); g.lineTo(-18, 9); g.closePath(); g.fillStyle = '#10151a'; g.fill();
  g.strokeStyle = '#46505a'; g.lineWidth = 1; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-20 - i * 2.9, -9.2 + i * .35); g.lineTo(-20 - i * 2.9, 9.2 - i * .35); g.stroke(); }
  // round twin taillights + quad exhaust
  for (const m of [-1, 1]) { g.fillStyle = '#16181b'; g.beginPath(); g.arc(-40.2, m * 6.6, 3.9, 0, TAU); g.fill(); g.fillStyle = '#ff2f38'; g.beginPath(); g.arc(-40.2, m * 6.6, 2.7, 0, TAU); g.fill(); g.fillStyle = '#ffd1d4'; g.beginPath(); g.arc(-40.9, m * 5.9, .8, 0, TAU); g.fill(); }
  g.fillStyle = '#c9ced4'; for (const m of [-3.6, -1.2, 1.2, 3.6]) { g.beginPath(); g.arc(-42.4, m, 1.05, 0, TAU); g.fill(); }
  g.restore();
}

// ---------------------------------------------------------------- BUGATTI CHIRON
export function drawChiron(g, x, y, a, color, s = 1) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  shadow(g, 49, 25);
  for (const [wx, wy] of [[-28, -18.5], [-28, 18.5], [27, -18.5], [27, 18.5]]) wheel(g, wx, wy, 17, 8.4, true);
  mirrors(g, 8, 19.5, color);
  const body = () => { g.beginPath(); g.moveTo(45, 0); g.quadraticCurveTo(44, -6, 36, -10.5); g.lineTo(26, -14.5); g.quadraticCurveTo(18, -19.5, 6, -20); g.lineTo(-18, -20); g.quadraticCurveTo(-34, -20, -40, -13); g.lineTo(-44.5, -7); g.lineTo(-45, 0); g.lineTo(-44.5, 7); g.lineTo(-40, 13); g.quadraticCurveTo(-34, 20, -18, 20); g.lineTo(6, 20); g.quadraticCurveTo(18, 19.5, 26, 14.5); g.lineTo(36, 10.5); g.quadraticCurveTo(44, 6, 45, 0); g.closePath(); };
  body(); g.fillStyle = paint(g, color, -20, 20); g.fill(); gloss(g, -20, 20); g.lineWidth = 1.2; g.strokeStyle = '#05080f'; g.stroke();
  // carbon spine: the Chiron's centre ridge runs nose to tail
  g.save(); body(); g.clip();
  g.fillStyle = '#0a0d14'; g.beginPath(); g.moveTo(45, -2.2); g.lineTo(20, -4.4); g.lineTo(-30, -6); g.lineTo(-46, -7); g.lineTo(-46, 7); g.lineTo(-30, 6); g.lineTo(20, 4.4); g.lineTo(45, 2.2); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = .7; for (let i = -40; i < 44; i += 3) { g.beginPath(); g.moveTo(i, -7); g.lineTo(i + 5, 7); g.stroke(); }
  g.restore();
  // signature C-line flank arcs
  g.strokeStyle = '#06090f'; g.lineWidth = 3.2; g.lineCap = 'round';
  for (const m of [-1, 1]) { g.beginPath(); g.moveTo(12, m * 18); g.quadraticCurveTo(-3, m * 9.5, -22, m * 18); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = .8; for (const m of [-1, 1]) { g.beginPath(); g.moveTo(11, m * 16.6); g.quadraticCurveTo(-3, m * 8, -21, m * 16.6); g.stroke(); }
  g.lineCap = 'butt';
  // horseshoe grille in chrome + side intakes
  g.fillStyle = '#05070b'; g.strokeStyle = '#e6e9ee'; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(45.4, -6.2); g.quadraticCurveTo(38.5, -6.2, 38.5, 0); g.quadraticCurveTo(38.5, 6.2, 45.4, 6.2); g.lineTo(45.4, 3.6); g.quadraticCurveTo(42, 3.4, 42, 0); g.quadraticCurveTo(42, -3.4, 45.4, -3.6); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#05070b'; for (const m of [-1, 1]) { rr(g, 39.8, m > 0 ? 8 : -12.2, 5, 4.2, 1.6); g.fill(); }
  // quad LED headlights
  g.strokeStyle = '#eef6ff'; g.lineWidth = 1.5; g.lineCap = 'round';
  for (const m of [-1, 1]) { g.beginPath(); g.moveTo(37, m * 11); g.lineTo(30, m * 13.6); g.moveTo(34.5, m * 9); g.lineTo(28.5, m * 11); g.stroke(); }
  g.lineCap = 'butt';
  // canopy
  g.fillStyle = glass(g, -18, 20);
  g.beginPath(); g.moveTo(17, -12.5); g.quadraticCurveTo(9, -14, 3, -12.6); g.lineTo(3, 12.6); g.quadraticCurveTo(9, 14, 17, 12.5); g.lineTo(21, 6.4); g.lineTo(21, -6.4); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-5, -12.4); g.lineTo(-15, -10); g.lineTo(-18, -5); g.lineTo(-18, 5); g.lineTo(-15, 10); g.lineTo(-5, 12.4); g.closePath(); g.fill();
  g.fillStyle = '#0a0d14'; g.fillRect(-5, -12.5, 8, 25); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-5, -12.5, 8, 2);
  g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.moveTo(16, -10.5); g.lineTo(11, -10.5); g.lineTo(13, 10.5); g.lineTo(18, 9.5); g.fill();
  // W16 engine under glass
  g.beginPath(); g.moveTo(-19, -9.5); g.lineTo(-33, -11); g.lineTo(-38.5, -6); g.lineTo(-38.5, 6); g.lineTo(-33, 11); g.lineTo(-19, 9.5); g.closePath(); g.fillStyle = '#0d1219'; g.fill();
  g.fillStyle = '#7e8b99'; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(-23 - i * 3.6, -3.3 + r * 6.6, 1.3, 0, TAU); g.fill(); }
  // active rear wing
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-40, -17, 5, 36); g.fillStyle = '#080b11'; g.fillRect(-41, -18, 5, 36); g.fillStyle = shade(color, -.1); g.fillRect(-38.4, -18, 1.6, 36);
  // full-width tail light band + exhaust
  g.fillStyle = '#ff2430'; g.fillRect(-44.6, -15, 1.8, 30); g.fillStyle = '#ffd2d6'; g.fillRect(-44.6, -1, 1.8, 2);
  g.fillStyle = '#d0d5db'; for (const m of [-6, -2.2, 2.2, 6]) { g.beginPath(); g.arc(-46, m, 1.2, 0, TAU); g.fill(); }
  g.restore();
}

// Shown on car-shop panels
export function carTitle(c) { return c.chiron ? 'Bugatti Chiron' : c.ferrari ? 'Ferrari' : c.lam ? 'Supercar' : 'Car'; }
