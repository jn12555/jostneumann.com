// Live figure for the post "Grants as a tool to de-risk investment" (posts/grants-to-de-risk-investment.html). The post
// page mounts it, and so does room.js when the post is read on the paper. It is drawn in the page, on a 320x180 pixel
// canvas in the style of the scene: five chapters that play while the figure is in view; readers can jump between them,
// pause, or send a shock of their own and see where the loss lands. Illustrative only: positions, sizes and the risk
// gauge show no data. Every frame is a function of the time t, so jumping and pausing are exact.
const W = 320, H = 180, LEN = 5, ALL = 25, GROUND = 150, LX = 40, CX = 112, HALF = 89;
const PAL = { text: '#ece4d8', lamp: '#ffb35a', screen: '#7ff5d2', paper: '#ffe7a8', red: '#e0604a' };
const STEPS = [
  ['Risk keeps capital away', 'Seasonal income, currency risk and no track record: commercial investors stay away.'],
  ['The grant takes the first loss', 'Grant funding absorbs part of the early losses and pays for technical assistance, such as bookkeeping.'],
  ['Concessional finance follows', 'With part of the risk covered, finance on softer terms becomes possible.'],
  ['Commercial investment lands', 'With part of the losses covered and records in place, the risk falls within what commercial capital accepts.'],
  ['The grant withdraws', 'Once results build up and the market can price the risk, the grant exits and commercial finance stays.'],
];
const RISKS = [['Seasonality', 52, 38, .4], ['Currency risk', 134, 34, .8], ['No track record', 52, 56, 1.2], ['Small deals', 132, 56, 1.6]];

function hex(c) { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mix(a, b, t) { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
function rgba(c, a) { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a))})`; }
const dark = (c, t = .28) => mix(c, '#100c1c', t), lite = (c, t = .25) => mix(c, '#ffffff', t);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = v => { v = clamp(v); return v < .5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2; };
const span = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
function hash(n) { n = (n | 0) ^ 0x9e3779b9; n = Math.imul(n ^ (n >>> 16), 0x85ebca6b); n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35); n ^= n >>> 16; return (n >>> 0) / 4294967296; }
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const canopyY = x => 102 + ((x - CX) / HALF) ** 2 * 7;

// ---------- the view behind: dusk panorama with snow, pines and river, as on the website ----------
function range(base, minH, maxH, n, seed) {
  const q = mulberry32(seed), step = (W + 24) / n, pts = [[-12, 200]], faces = [];
  for (let i = 0; i <= n; i++) {
    const px = -12 + i * step + (q() - .5) * step * .4, peak = base - (minH + q() * (maxH - minH));
    const sx = px + step * (.12 + q() * .1), sy = peak + 2 + q() * 5, vx = px + step * (.45 + q() * .1), vy = base - q() * minH * .7;
    pts.push([px - step * .3, (peak + vy) / 2 + (q() - .5) * 5], [px, peak], [sx, sy], [vx, vy]);
    faces.push([[px, peak], [sx, sy], [vx, vy], [px + step * .08, base + 8]]);
  }
  pts.push([W + 12, 200]);
  return { pts, faces };
}
const FAR = range(70, 20, 44, 6, 31), MID = range(92, 12, 26, 9, 37);
const PINES = []; { const q = mulberry32(11); for (let x = -4; x < W + 4; x += 3 + q() * 4) PINES.push([x, 9 + q() * 10, 3 + q() * 2]); }
const poly = (g, pts, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.closePath(); g.fill(); };
function backdrop(g, R, t) {
  const sky = g.createLinearGradient(0, 0, 0, 104);
  sky.addColorStop(0, '#26304f'); sky.addColorStop(.45, '#6b5d82'); sky.addColorStop(.85, '#f0a77a'); sky.addColorStop(1, '#f6c48e');
  g.fillStyle = sky; g.fillRect(0, 0, W, 106);
  for (const [Rg, col, snowTop] of [[FAR, mix('#6e6688', '#f0a77a', .4), 46], [MID, '#6e6688', 70]]) {
    poly(g, Rg.pts, col);
    for (const f of Rg.faces) poly(g, f, mix(col, '#100c1c', .2));
    g.save(); g.beginPath(); g.moveTo(Rg.pts[0][0], Rg.pts[0][1]); for (const p of Rg.pts) g.lineTo(p[0], p[1]); g.closePath(); g.clip();
    g.fillStyle = 'rgba(232,220,234,.75)'; g.fillRect(0, 0, W, snowTop); g.restore();
  }
  for (const [x, h, w] of PINES) { poly(g, [[x, 108 - h], [x - w, 108 - h * .35], [x + w, 108 - h * .35]], '#1e2c27'); poly(g, [[x, 108 - h * .7], [x - w * 1.35, 108], [x + w * 1.35, 108]], '#1e2c27'); }
  const river = g.createLinearGradient(0, 108, 0, 180);
  river.addColorStop(0, '#e7ae86'); river.addColorStop(.3, '#9a7f92'); river.addColorStop(1, '#3e4a62');
  g.fillStyle = river; g.fillRect(0, 108, W, 72);
  for (let y = 110; y < GROUND; y += 3) for (let i = 0; i < 6; i++) R(((hash(y * 7 + i) * W + t * (3 + y * .02) * (i % 2 ? 1 : -.6)) % W + W) % W, y, 4 + (y - 108) / 8, 1, 'rgba(255,226,196,.18)');
  R(0, 0, W, H, 'rgba(14,11,18,.36)');   // dark glass keeps the figure legible
}
function frame(R) {   // the timber frame of the glass wall
  R(0, 0, W, 5, '#3a2a20'); R(0, 5, W, 1, '#5a4232');
  R(0, 0, 4, H, '#3a2a20'); R(W - 4, 0, 4, H, '#3a2a20'); R(3, 0, 1, H, '#5a4232');
  R(0, H - 5, W, 5, '#3a2a20'); R(0, H - 6, W, 1, '#5a4232');
}

// ---------- sprites ----------
const ENV = [6, 10, 12, 14, 14, 14, 14, 13, 12, 10, 8, 6, 4];   // a hot-air balloon, row widths from the top
function balloon(R, x, y, col, load) {   // y is the bottom of the basket
  x = Math.round(x); y = Math.round(y);
  const top = y - 23;
  ENV.forEach((w, i) => { R(x - w / 2, top + i, w / 2, 1, lite(col, .12)); R(x, top + i, w / 2, 1, dark(col, .22)); R(x - 1, top + i, 2, 1, lite(col, .45)); });
  R(x - 3, top + 13, 1, 6, '#2a2028'); R(x + 2, top + 13, 1, 6, '#2a2028');
  R(x - 3, y - 4, 6, 4, '#6a4a30'); R(x - 3, y - 4, 6, 1, '#8a6a48');
  if (load) { R(x - 2, y - 6, 4, 2, col); R(x - 2, y - 6, 4, 1, lite(col, .4)); }
}
function person(R, x, y, shirt, carry) {
  x = Math.round(x); y = Math.round(y);
  R(x, y - 6, 2, 2, '#e3c2a0'); R(x, y - 4, 2, 3, shirt); R(x, y - 1, 1, 1, '#2a2028'); R(x + 1, y - 1, 1, 1, '#2a2028');
  if (carry) R(x + 2, y - 4, 2, 2, carry);
}
function line(R, x0, y0, x1, y1, col) {
  const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
  for (let i = 0; i <= n; i++) R(Math.round(lerp(x0, x1, i / n)), Math.round(lerp(y0, y1, i / n)), 1, 1, col);
}

// ---------- one frame of the story at time t (seconds, 0 to 25); `sa` is the age of a reader's shock in seconds ----------
function scene(g, R, t, sa, seed) {
  const grantIn = ease(span(t, 5.2, 6.8)), grantOut = ease(span(t, 23, 24.2));
  const canopy = ease(span(t, 6.4, 7.6)) * (1 - ease(span(t, 22.4, 23.4)));
  const health = 1 - .45 * span(t, 7.6, 22);                                                     // the grant is drawn down as it absorbs losses
  const intr = 1 - .1 * span(t, 9, 10) - .15 * span(t, 14, 16) - .45 * ease(span(t, 20, 22.4));   // risk of the enterprise itself
  const faced = intr * (1 - .5 * canopy);                                                        // risk the investors face
  const rain = 1 - .72 * ease(span(t, 20.4, 23));
  const years = span(t, 20, 24), night = t >= 20 && t < 24 ? (.5 - .5 * Math.cos(years * 8 * Math.PI)) * .8 : 0;
  const bob = k => Math.sin(t * 1.6 + k) * 1.5;
  const storey = ease(span(t, 17.6, 19.2)), wing = ease(span(t, 12.6, 14.2)), lit = span(t, 13.6, 14.2), board = ease(span(t, 9, 9.4));
  const roofBase = 134 - 12 * storey;
  const shock = sa < 1.8 ? sa : -1;

  // balloons: grant (teal), concessional (pale gold), commercial (amber)
  const gb = { x: lerp(232, CX, grantIn) + 30 * grantOut, y: lerp(-14, 80, grantIn) - 118 * grantOut + bob(1) * .6 };
  const ci = ease(span(t, 10.6, 12)), cb = { x: lerp(262, 142, ease(span(t, 10.2, 11.4))), y: lerp(84 + bob(2), GROUND, ci) };
  const ap = ease(span(t, .6, 2)), fl = ease(span(t, 2.6, 3.8)), mi = ease(span(t, 15.2, 17));
  let mx = lerp(lerp(236, 196, ap), 236, fl), my = lerp(lerp(44, 74, ap), 44, fl);
  if (t > 2 && t < 2.7) mx += Math.sin(t * 60) * 1.2;   // hit by the rain, it turns away
  mx = lerp(mx, 196, mi); my = lerp(my + bob(3) * (t < .6 || fl > .99 ? 1 : 0), GROUND, mi);
  const mb = { x: mx, y: my };

  // where a falling drop stops: the canopy, a balloon, the roof, the ground
  const obstacles = [cb, mb].map(b => ({ x0: b.x - 7, x1: b.x + 7, y: b.y - 23 }));
  if (grantIn > 0) obstacles.push({ x0: gb.x - 7, x1: gb.x + 7, y: gb.y - 23 });
  const hit = x => {
    let y = GROUND, c = false;
    if (canopy > 0 && Math.abs(x - CX) <= HALF * canopy) { const cy = canopyY(x); if (cy < y) { y = cy; c = true; } }
    for (const o of obstacles) if (x >= o.x0 && x <= o.x1 && o.y > 30 && o.y < y) { y = o.y; c = false; }
    if (x >= LX - 4 && x <= LX + 34) { const ry = roofBase - Math.max(0, 14 - Math.abs(x - (LX + 15)) * 14 / 19); if (ry < y) { y = ry; c = false; } }
    if (wing > 0 && x >= LX + 29 && x <= LX + 53) { const wy = GROUND - 12 * wing - 2; if (wy < y) { y = wy; c = false; } }
    return [y, c];
  };

  backdrop(g, R, t);
  // the storm cloud of risks; it thins out as the enterprise builds a record
  const ca = .12 + .83 * rain;
  if (rain < 1) { const sun = g.createRadialGradient(150, 30, 0, 150, 30, 140); sun.addColorStop(0, `rgba(255,214,160,${(1 - rain) * .35})`); sun.addColorStop(1, 'rgba(255,214,160,0)'); g.fillStyle = sun; g.fillRect(0, 0, W, GROUND); }
  for (let k = 0; k < 11; k++) {
    const x = 26 + k * 18 + Math.sin(t * .5 + k) * 2, r = 9 + hash(k + 3) * 6;
    g.fillStyle = rgba(mix('#2c2838', '#8a8098', 1 - rain), ca); g.beginPath(); g.arc(x, 20 + hash(k) * 4, r, 0, 7); g.fill();
    g.fillStyle = rgba('#5a5268', ca * .7); g.fillRect(Math.round(x - r * .6), Math.round(12 + hash(k) * 4), Math.round(r * 1.1), 1);
  }
  const amb = t < 5 ? Math.max(0, 1 - Math.abs(t - 1.3) * 9) + Math.max(0, 1 - Math.abs(t - 3.4) * 9) : 0;   // lightning in the first chapter
  // ground and plot
  R(4, GROUND, W - 8, 25, '#2b2a22'); R(4, GROUND, W - 8, 1, '#55623c'); R(4, GROUND + 1, W - 8, 1, '#3c4630');
  for (let i = 0; i < 40; i++) R(6 + hash(i * 5) * (W - 12), GROUND - 1, 1, 1, '#55623c');
  R(4, GROUND + 8, W - 8, 1, '#26251e'); R(4, GROUND + 15, W - 8, 1, '#232219');   // soil, grass and a few flowers in front
  for (let i = 0; i < 70; i++) { const x = 6 + hash(i * 17 + 3) * (W - 12), y = GROUND + 3 + hash(i * 29) * 18, h = 1 + Math.round(hash(i * 31) * 2); R(x, y - h, 1, h, i % 3 ? '#3c4630' : '#4a5838'); }
  for (let i = 0; i < 14; i++) R(8 + hash(i * 41 + 7) * (W - 16), GROUND + 4 + hash(i * 43) * 16, 1, 1, ['#ffe7a8', '#e8a0b8', '#c8d8f0'][i % 3]);
  R(LX + 13, GROUND + 1, 4, 2, '#4a3f30'); R(LX + 12, GROUND + 3, 6, 2, '#433829'); R(LX + 11, GROUND + 5, 8, 3, '#3d3325');   // a path from the door
  // the enterprise: a small lodge that grows with each layer of finance
  const shake = shock >= 0 && canopy < .5 && shock < .5 ? Math.round(Math.sin(shock * 80) * 1.5 * (1 - shock * 2)) : 0;
  const lx = LX + shake, win = lit > .5 ? PAL.paper : '#2a2430';
  if (wing > 0) {
    const h = 12 * wing; R(lx + 30, GROUND - h, 22, h, '#5e4230'); R(lx + 29, GROUND - h - 2, 24, 2, '#2e3a30');
    if (wing > .9) R(lx + 37, GROUND - 9, 5, 5, win);
    if (wing < 1) for (let i = 0; i < 3; i++) R(lx + 30 + hash(i + Math.floor(t * 12)) * 22, GROUND - h - 3, 1, 1, PAL.paper);
  }
  R(lx, roofBase, 30, GROUND - roofBase, '#6a4a30'); R(lx + 29, roofBase, 1, GROUND - roofBase, '#4e3624');
  if (storey > .9) { R(lx + 6, 125, 5, 4, win); R(lx + 19, 125, 5, 4, win); R(lx, 133, 30, 1, '#4e3624'); }
  if (storey > 0 && storey < 1) for (let i = 0; i < 3; i++) R(lx + hash(i + Math.floor(t * 12)) * 30, roofBase - 2, 1, 1, PAL.paper);
  R(lx + 23, roofBase - 12, 3, 6, '#3a2a20');
  poly(g, [[lx - 4, roofBase], [lx + 15, roofBase - 14], [lx + 34, roofBase]], '#2e3a30');
  poly(g, [[lx + 15, roofBase - 14], [lx + 34, roofBase], [lx + 26, roofBase]], '#24302a');
  R(lx + 6, 140, 5, 5, win); R(lx + 19, 140, 5, 5, win); R(lx + 13, 143, 4, 7, '#3a2618');
  if (lit > .5) for (let k = 0; k < 4; k++) { const a = (t * .8 + k / 4) % 1; R(lx + 24 + a * 6, roofBase - 14 - a * 16, 2 + a * 2, 2, rgba('#c8c0cc', .5 * (1 - a))); }
  if (board > 0) {   // technical assistance leaves a ledger: books, prices, reporting
    R(99, GROUND - 10 * board, 1, 10 * board, '#5a4232');
    if (board > .6) { R(94, 133, 11, 7, '#d3c8ae'); R(94, 133, 11, 1, '#efe6d0'); [[95, 138], [97, 137], [99, 137], [101, 135], [103, 134]].forEach(([x, y]) => R(x, y, 2, 1, '#2f7f68')); }
  }
  const guests = t > 19 ? (t > 21 ? 4 : 2) : 0;   // guests arrive once the lodge has grown
  for (let k = 0; k < guests; k++) { const p = (t * .12 + k * .27) % 1, x = 104 + Math.abs(p * 2 - 1) * 34; person(R, x, GROUND, ['#6aa8e8', '#c86a8a', '#8ac86a', '#e8c86a'][k]); }

  // the grant's canopy over the whole stack, and its ropes
  if (canopy > 0 && grantIn > 0) {
    const half = HALF * canopy, fl2 = shock >= 0 && shock < .4 && canopy > .5 ? 1 - shock / .4 : 0;
    for (let x = Math.round(CX - half); x <= Math.round(CX + half); x++) {
      if (hash(x * 13) > health + .35) continue;   // first losses taken: the canopy thins
      const y = Math.round(canopyY(x));
      R(x, y, 1, 1, rgba(mix(PAL.screen, '#ffffff', fl2), .55 + .4 * health)); R(x, y + 1, 1, 3, rgba(PAL.screen, .1 + .1 * health + .3 * fl2));
    }
    const ends = [CX - half, CX + half]; ends.forEach(x => line(R, gb.x, gb.y, x, canopyY(x), rgba(PAL.screen, .45)));
  }
  balloon(R, cb.x, cb.y, PAL.paper, t < 12.2);
  balloon(R, mb.x, mb.y, PAL.lamp, t < 17.2);
  if (grantIn > 0) balloon(R, gb.x, gb.y, PAL.screen, false);
  if (t >= 7.4 && t < 9) {   // technical assistance comes down the rope and walks to the lodge
    const d = span(t, 7.4, 8.2), w = span(t, 8.2, 9), x = lerp(CX, 99, w), y = lerp(gb.y + 7, GROUND, d);
    if (d < 1) line(R, CX, gb.y, CX, y - 6, rgba(PAL.screen, .6));
    person(R, x, y, PAL.screen, PAL.paper);
  }
  const coins = (t0, x0, y0, x1, y1, col) => { for (let j = 0; j < 8; j++) { const p = span(t, t0 + j * .13, t0 + j * .13 + .7); if (p > 0 && p < 1) { const x = lerp(x0, x1, p), y = lerp(y0, y1, p) - Math.sin(Math.PI * p) * 22; R(x, y, 2, 2, col); R(x, y, 1, 1, '#fff8e8'); } } };
  coins(12.1, cb.x, GROUND - 6, LX + 40, 140, PAL.paper);
  coins(17.1, 196, GROUND - 6, LX + 15, 128, PAL.lamp);

  // rain of risks, and where each drop lands
  const drop = (i, s, speed, chance) => {
    if (hash(i * 11 + 5 + s) > chance) return;
    const x = Math.round(24 + hash(i * 3 + 1 + s) * 186), cyc = 150 / speed, y = 30 + (((t + hash(i * 7 + 2 + s) * cyc) % cyc) / cyc) * 150;
    land(x, y);
  };
  const land = (x, y) => {
    const [stop, c] = hit(x);
    if (y < stop - 2) R(x, y, 1, 3, rgba(PAL.red, .85));
    else if (y - stop < 6) { if (c) { R(x - 1, stop - 1, 3, 1, lite(PAL.screen, .5)); R(x, stop - 2, 1, 1, '#ffffff'); } else R(x - 1, stop - 1, 3, 1, rgba(PAL.red, .7)); }
  };
  for (let i = 0; i < 80; i++) drop(i, 0, 90 + hash(i * 13) * 40, .9 * rain);
  // the burst of a reader's shock falls on the shock's own clock, so it also runs while the story is paused
  if (shock >= 0) for (let i = 0; i < 60; i++) {
    const s = seed * 101, x = Math.round(24 + hash(i * 3 + 1 + s) * 186), y = 30 + (shock - hash(i * 7 + 2 + s) * .7) * 190;
    if (y >= 30) land(x, y);
  }

  // a reader's shock: a bolt from the cloud to the canopy or, without it, to the lodge
  let impact = null;
  if (shock >= 0) {
    const onC = canopy > .5, ix = onC ? CX + (hash(seed) - .5) * 90 : LX + 15, iy = onC ? canopyY(ix) : roofBase - 14;
    impact = { x: ix, y: iy, onC };
    if (shock < .3) {
      let px = ix + 12, py = 26;
      for (let s = 1; s <= 6; s++) { const nx = s === 6 ? ix : lerp(ix + 12, ix, s / 6) + (hash(seed * 7 + s) - .5) * 14, ny = lerp(26, iy, s / 6); line(R, px, py, nx, ny, '#fff6d8'); line(R, px + 1, py, nx + 1, ny, rgba('#fff6d8', .4)); px = nx; py = ny; }
    }
    for (let i = 0; i < 16; i++) {
      const a = Math.PI + hash(seed + i * 3) * Math.PI, d = shock * 34 * (.4 + hash(seed + i * 5));
      R(ix + Math.cos(a) * d, iy + Math.sin(a) * d + shock * shock * 30, 1, 1, rgba(onC ? lite(PAL.screen, .4) : PAL.red, 1 - shock / 1.4));
    }
  }
  const flash = Math.max(amb * .22, shock >= 0 ? .4 - shock * 1.6 : 0);
  if (flash > 0) R(0, 0, W, H, rgba('#fff0dc', flash));
  // years passing: day and night
  if (night > 0) {
    R(0, 0, W, H, `rgba(10,12,34,${night * .5})`);
    const glow = (x, y, w, h) => { R(x - 1, y - 1, w + 2, h + 2, rgba(PAL.paper, .25 * night)); R(x, y, w, h, PAL.paper); };
    glow(lx + 6, 140, 5, 5); glow(lx + 19, 140, 5, 5); glow(lx + 37, GROUND - 9, 5, 5); glow(lx + 6, 125, 5, 4); glow(lx + 19, 125, 5, 4);
  }
  // risk gauge: the risk investors face; the ticks mark what concessional and commercial capital accept
  R(298, 64, 9, 84, '#1a1520'); R(299, 66, 7, 80, '#2a2330');
  const fh = Math.round(faced * 80), fc = faced > .6 ? PAL.red : faced > .4 ? '#b9a88e' : '#e6ddcc';   // levels, not lenders: neutral below the marks
  R(299, 146 - fh, 7, fh, fc); R(299, 146 - fh, 7, 1, lite(fc, .4));
  R(293, 98, 6, 1, PAL.paper); R(293, 114, 6, 1, PAL.lamp);
  frame(R);
  const fade = clamp(1 - span(t, 0, .5) + span(t, 24.4, 25));
  if (fade > 0) R(0, 0, W, H, `rgba(18,15,22,${fade})`);
  return { gb, cb, mb, grantIn, grantOut, impact, canopy, fade };
}

// ---------- the figure in the page ----------
export function mount(fig, opts = {}) {
  if (!fig || fig.dataset.mounted) return;
  fig.dataset.mounted = '1';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const old = fig.querySelector('img, video'); if (old) old.remove();
  const stage = document.createElement('div'); stage.className = 'live-stage';
  const cv = document.createElement('canvas'); cv.setAttribute('role', 'img');
  stage.append(cv);
  const tag = (txt, cls) => { const s = document.createElement('span'); s.className = 'live-tag' + (cls ? ' ' + cls : ''); s.textContent = txt; s.setAttribute('aria-hidden', 'true'); stage.append(s); return s; };
  const tGrant = tag('Grant', 'g'), tConc = tag('Concessional', 'c'), tComm = tag('Commercial', 'm'), tRisk = tag('Risk', 'r'), tYear = tag('', 'y'), tShock = tag('', 's');
  const tRisks = RISKS.map(r => tag(r[0], 'k'));
  const bar = document.createElement('div'); bar.className = 'live-bar';
  bar.innerHTML = '<button class="chip live-play" type="button"></button><ol class="live-steps"></ol><button class="chip live-shock" type="button">Send a shock</button>';
  const steps = bar.querySelector('.live-steps'), play = bar.querySelector('.live-play'), shockBtn = bar.querySelector('.live-shock');
  const fills = STEPS.map(([title], i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', `Chapter ${i + 1}: ${title}`); b.innerHTML = '<span><i></i></span>';
    b.addEventListener('click', () => jump(i)); li.append(b); steps.append(li); return b;
  });
  const text = document.createElement('p'); text.className = 'live-text';
  text.innerHTML = '<b class="live-n"></b> <span class="live-title"></span> <span class="live-say"></span>';
  const cap = fig.querySelector('figcaption');
  const live = document.createElement('span'); live.className = 'live-sr'; live.setAttribute('aria-live', 'polite'); stage.append(live);   // a shock, announced
  if (cap) cap.append(reduce ? ' Select a chapter to see it.' : ' Select a chapter to jump to it, or send a shock to see where the loss lands.');
  fig.insertBefore(stage, cap); fig.insertBefore(bar, cap); fig.insertBefore(text, cap);
  if (reduce) { play.hidden = true; shockBtn.hidden = true; }

  const low = document.createElement('canvas'); low.width = W; low.height = H;
  const g = low.getContext('2d'), o = cv.getContext('2d');
  const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  let said = -9, t = reduce ? 4.3 : 0, playing = !reduce, visible = false, last = 0, lastDraw = 0, raf = 0, shockAt = -9, seed = 1, chapter = -1;
  const now = () => performance.now() / 1000;
  const tagW = { c: 0, m: 0, h: 0 };   // label sizes in canvas pixels
  const size = () => { const px = W / (stage.clientWidth || W); tagW.c = tConc.offsetWidth * px; tagW.m = tComm.offsetWidth * px; tagW.h = tConc.offsetHeight * px; const k = Math.max(1, Math.ceil(stage.clientWidth * (devicePixelRatio || 1) / W)); if (cv.width !== W * k) { cv.width = W * k; cv.height = H * k; } };
  const pos = (el, x, y, a) => { el.style.left = (x / W * 100) + '%'; el.style.top = (y / H * 100) + '%'; el.style.opacity = a; };
  function draw() {
    const sa = now() - shockAt, s = scene(g, R, t, sa, seed);
    o.imageSmoothingEnabled = false; o.drawImage(low, 0, 0, cv.width, cv.height);
    const vis = 1 - s.fade;
    pos(tGrant, s.gb.x, s.gb.y - 25, s.grantIn > .5 && s.grantOut < .5 ? vis : 0);
    pos(tConc, s.cb.x, s.cb.y - 25, vis);
    const near = Math.abs(s.mb.x - s.cb.x) < (tagW.c + tagW.m) / 2 + 2;   // side by side on a small screen: the commercial label stops above the concessional one
    pos(tComm, s.mb.x, near ? Math.min(s.mb.y - 25, s.cb.y - 26 - tagW.h) : s.mb.y - 25, vis); pos(tRisk, 302.5, 62, vis);
    RISKS.forEach((r, i) => pos(tRisks[i], r[1], r[2], span(t, r[3], r[3] + .3) * (1 - span(t, 4.4, 5)) * vis));
    const yr = t >= 20 && t < 24.4; if (yr) tYear.textContent = 'Year ' + (1 + Math.min(4, Math.floor(span(t, 20, 24) * 4.999)));
    pos(tYear, 40, 26, yr ? vis : 0);
    if (s.impact && sa < 1.6) { const msg = s.impact.onC ? 'The grant takes the first loss' : t >= 20 ? 'Risk now priced' : 'No one covers the loss'; if (tShock.textContent !== msg || said !== shockAt) { tShock.textContent = msg; if (said !== shockAt) { said = shockAt; live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 60); } } pos(tShock, s.impact.x, s.impact.y - 8, 1 - span(sa, 1.1, 1.6)); }
    else tShock.style.opacity = 0;
    const ch = Math.min(4, Math.floor(t / LEN));
    fills.forEach((b, i) => { b.firstChild.firstChild.style.width = (i < ch ? 100 : i > ch ? 0 : (t - ch * LEN) / LEN * 100) + '%'; b.classList.toggle('on', i === ch); });
    if (ch !== chapter) {
      chapter = ch; fills.forEach((b, i) => b.setAttribute('aria-current', i === ch ? 'step' : 'false'));
      text.querySelector('.live-n').textContent = ch + 1; text.querySelector('.live-title').textContent = STEPS[ch][0]; text.querySelector('.live-say').textContent = STEPS[ch][1];
      cv.setAttribute('aria-label', `Illustrative diagram, chapter ${ch + 1} of 5: ${STEPS[ch][0]}. ${STEPS[ch][1]}`);
    }
  }
  function loop(ts) {
    raf = 0;
    if (!cv.isConnected) { stop(); return; }   // the reader closed or the page changed
    const s = ts / 1000, dt = Math.min(.1, s - (last || s)); last = s;
    if (playing) t = (t + dt) % ALL;
    if (s - lastDraw >= 1 / 31) { lastDraw = s; draw(); }   // about thirty frames a second, like the scene
    if (visible && !document.hidden && (playing || now() - shockAt < 1.8)) raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf && visible) { last = 0; raf = requestAnimationFrame(loop); } };
  function jump(i) { t = reduce ? i * LEN + 4.3 : i * LEN; if (!reduce) { playing = true; label(); } draw(); kick(); }
  function label() { play.textContent = playing ? 'Pause' : 'Play'; }
  play.addEventListener('click', () => { playing = !playing; label(); kick(); });
  const shockNow = () => { if (reduce) return; shockAt = now(); seed = 1 + Math.floor(Math.random() * 999); kick(); };
  shockBtn.addEventListener('click', shockNow);
  cv.addEventListener('click', shockNow);
  label();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { if (!cv.isConnected) { stop(); return; } es.forEach(e => { visible = e.isIntersecting; if (visible) kick(); }); }, { root: opts.root || null, threshold: .15 }) : null;
  if (io) io.observe(stage); else visible = true;
  const off = new AbortController(), fit = () => { if (!cv.isConnected) { stop(); return; } size(); draw(); };
  const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null; if (ro) ro.observe(stage);
  function stop() { visible = false; if (raf) cancelAnimationFrame(raf); raf = 0; off.abort(); if (io) io.disconnect(); if (ro) ro.disconnect(); }   // the page holds on to nothing
  document.addEventListener('visibilitychange', kick, { signal: off.signal });
  addEventListener('resize', fit, { signal: off.signal });
  if (document.fonts) document.fonts.ready.then(fit);
  size(); draw(); kick();
  return { stop, seek(v) { t = v; draw(); }, pause() { playing = false; label(); }, get t() { return t; } };
}
