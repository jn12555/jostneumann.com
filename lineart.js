// One-line print for the cabin wall (Personal Website, room.js). A classic script: it sets window.LINEART.
// draw(t, put) paints the 32 x 92 picture at t seconds through put(x, y, '#rrggbb'); the picture depends only on t and loops
// every T seconds. A single ink line on cream paper draws a subject, keeps it gently alive, then flows without lifting into
// the next, in homage to famous works: Hokusai's Great Wave, Van Gogh's Starry Night, Banksy's Girl with Balloon, Picasso's
// Dove of Peace, a graffiti piece by the Berlin crew 1UP, Munch's Scream, the bust of Nefertiti, Leonardo's Vitruvian Man, Klimt's
// Tree of Life, the Cueva de las Manos and Vermeer's Girl with a Pearl Earring. Red marks the accents; some areas are sprayed in red.
(function () {
  const W = 32, H = 92, N = 480, MORPH = 1.9, HOLD = 7.6, SEG = MORPH + HOLD, TAU = Math.PI * 2;
  const PAPER = '#f3eee5', GRAIN = '#e6e0d4', INK = '#1d1d22', SOFT = '#7a756c', RED = '#d6402f';
  const hx = c => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const rnd = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
  const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const arc = (cx, cy, rx, ry, a0, a1, n, f) => Array.from({ length: n + 1 }, (_, k) => { const a = a0 + (a1 - a0) * k / n, rr = f ? f(a) : 1; return [cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr]; });
  const S = (pts, tag = 'ink', o = {}) => ({ pts, tag, ...o });         // one stroke of the line; between strokes the pen moves unseen; o.fill sprays its inside

  // ---- eleven homages, each in one line; they return their strokes at time t (u = seconds since the subject was reached)
  const heartPts = (cx, cy, k, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI + TAU * i / n, s = Math.sin(a); return [cx + 16 * s * s * s * k, cy - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * k]; });
  const SUBJECTS = [
    (t) => {                                                             // after Hokusai, The Great Wave off Kanagawa: the curling wave, Fuji in the trough, a red seal
      const sw = Math.sin(t * 1.4) * .7, ph = t * 2.2;
      const wave = [[3, 82], [4, 70], [6, 58], [9, 46], [13, 36], [17, 29], [21, 25 + sw * .4], [25 + sw * .6, 24.2], [28 + sw, 26.4], [29.4 + sw, 30.4],
        [28.2 + sw, 33.6], [26.8 + sw * .8, 31.2], [26.2 + sw * .8, 35], [24.6 + sw * .6, 32.4], [24, 36.4], [22.4, 33.8], [21.8, 37.8], [20.2, 35.4],
        [19, 39.5], [17.6, 44.5], [17, 51], [18, 58], [20.5, 65], [24, 71], [29, 75]];
      const sea = Array.from({ length: 14 }, (_, i) => [3 + i * 2, 85 + Math.sin(ph + i * 1.6) * 1.1]);
      return [
        S(wave), S([[6, 74], [9, 60], [13, 49], [17.5, 40]]), S([[10, 79], [12, 68], [15, 58]]), S([[14, 33], [18.5, 29.5], [23, 28]]),
        S([[20, 84], [24, 77], [25.5, 76], [27, 77], [29, 82]]), S([[23, 79], [24.2, 78.2], [25.4, 79.6], [26.6, 78.2], [27.6, 79.2]]),
        S([[6, 83], [15, 81]]), S(sea),
        S([[25, 4], [29, 4], [29, 12], [25, 12], [25, 4]], 'red', { fill: RED }),
      ];
    },
    (t) => {                                                             // after Van Gogh, The Starry Night: the cypress, a turning swirl, stars and a red crescent
      const rot = t * .55, sp = (cx, cy, r0, r1, turns, n) => Array.from({ length: n + 1 }, (_, i) => { const q = i / n, a = rot + q * turns * TAU, r = r0 + (r1 - r0) * q; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * .85]; });
      const star = (x, y, i) => S(arc(x, y, .8 + .5 * Math.max(0, Math.sin(t * 2.4 + i * 1.7)), .8 + .5 * Math.max(0, Math.sin(t * 2.4 + i * 1.7)), 0, TAU, 8));
      const flow = Array.from({ length: 10 }, (_, i) => [12 + i * 1.9, 51 + Math.sin(t * 1.3 + i * .9) * 1.2]);
      return [
        S([[6, 86], [4.5, 78], [5.5, 72], [3.5, 64], [5, 56], [3.8, 48], [5.6, 40], [5, 32], [6.8, 24], [7.6, 14], [8.8, 24], [10.6, 32], [9.6, 40], [11.4, 48], [10, 56], [11.6, 64], [9.8, 72], [10.8, 78], [9.5, 86]].map(([x, y]) => [7.6 + (x - 7.6) * 1.55 + Math.sin(t * 2 + y * .3) * .35, y])),
        S([[6.4, 80], [6, 66], [7, 52], [6.6, 38], [7.6, 24]].map(([x, y]) => [7.6 + (x - 7.6) * 1.55, y])), S([[8.6, 76], [9, 60], [8.4, 46], [8.6, 32]].map(([x, y]) => [7.6 + (x - 7.6) * 1.55, y])),
        S(sp(19, 30, .8, 7.5, 2, 44)), S(sp(25, 43, .6, 3.4, 1.4, 20)), S(flow),
        S([...arc(25.5, 13, 3, 3, -.9, Math.PI + .9, 16), ...arc(26.6, 12.2, 2.4, 2.4, Math.PI + .7, -.7, 14)], 'red', { fill: RED }),
        star(14, 15, 0), star(20.5, 11, 1), star(12.5, 38, 2), star(27.5, 30, 3),
        S([[11, 64], [16, 61], [22, 63], [29, 60]]),
        S([[11, 74], [13, 74], [13, 70], [15, 68], [17, 70], [17, 74], [19, 74], [19, 71], [21, 69.5], [23, 71], [23, 74], [24.5, 74], [24.5, 66], [25.5, 61], [26.5, 66], [26.5, 74], [29, 74]]),
      ];
    },
    (t) => {                                                             // after Banksy, Girl with Balloon: the red heart drifts away, the girl reaches after it
      const bx = 21 + Math.sin(t * .5) * 1.6, by = 24 + Math.sin(t * .7) * 2, heart = heartPts(bx, by, .28), tip = heart[0];
      const hair = Math.sin(t * 1.6) * .8, swing = Math.sin(t * .9) * 1.4;
      return [
        S(heart, 'red', { fill: RED }),
        S([tip, [tip[0] - 1 + swing, tip[1] + 11], [16.5 + swing * .5, 50], [15.4, 61]]),
        S(arc(9, 65.5, 2.5, 2.6, 0, TAU, 14)), S([[7, 64], [4.2, 63 + hair], [3.2, 65 + hair]]), S([[7.2, 66.5], [4.6, 67.5 + hair]]),
        S([[9.6, 69.5], [12.6, 66], [15.2, 62.5]]), S([[8.4, 69.5], [5.4, 74]]),
        S([[8.6, 68.5], [5.6, 80], [12.8, 80], [10, 68.5]]),
        S([[7.6, 80], [7.2, 86], [5.6, 86]]), S([[10.6, 80], [11, 86], [12.6, 86]]),
      ];
    },
    (t) => {                                                             // after Picasso, Dove of Peace: one line, the wings beating, a red olive branch
      const f = Math.sin(t * 1.7) * 2.6;
      const big = st => ({ ...st, pts: st.pts.map(([x, y]) => [16 + (x - 16) * 1.14, 42 + (y - 42) * 1.14]) });
      return [
        S([[5, 54], [9, 50.5], [13, 47], [11, 37], [14, 30 - f * .3], [17, 26 - f * .6], [22.5, 21.5 - f], [19.5, 31], [18.4, 39], [21, 39.5], [24, 39], [27, 40.6], [24.2, 42.6], [19.5, 47], [13, 51.5], [5, 57], [8.4, 53.2]]),
        S([[15.4, 44], [15.8, 35], [18.6, 28.5 - f * .6], [20.2, 26 - f * .8]]),
        S(arc(24.3, 40.1, .45, .45, 0, TAU, 6)),
        S([[26.6, 41.2], [28, 45], [28.6, 49]], 'red'),
        S(arc(26.2, 44.2, 1.3, .7, 0, TAU, 8), 'red', { fill: RED }), S(arc(29.2, 46.3, 1.3, .7, 0, TAU, 8), 'red', { fill: RED }), S(arc(27, 48.4, 1.3, .7, 0, TAU, 8), 'red', { fill: RED }),
        S([[8, 72], [11, 70.5], [14, 72], [17, 70.5]], 'soft'), S([[15, 78], [18, 76.5], [21, 78], [24, 76.5]], 'soft'),
      ].map(big);
    },
    (t, u) => {                                                          // a graffiti piece by 1UP: block letters with a 3D shadow, sprayed red, with drips
      const ONE = [[9, 11], [16, 7], [19.5, 7], [19.5, 26], [23, 26], [23, 31], [9, 31], [9, 26], [13, 26], [13, 15], [9, 16], [9, 11]];
      const U = [[6, 35], [12, 35], [12, 50], [20, 50], [20, 35], [26, 35], [26, 52.5], [22, 57], [10, 57], [6, 52.5], [6, 35]];
      const P = [[7, 61], [21, 61], [26, 65], [26, 72], [21, 76], [13, 76], [13, 84], [7, 84], [7, 61]];
      const HOLE = [[13, 66], [19, 66], [20, 68], [20, 69.5], [19, 71], [13, 71], [13, 66]];
      const sh = pts => pts.map(([x, y]) => [x + 1.6, y + 1.6]), drip = clamp((u - 3) / 4);
      return [
        S(sh(ONE), 'soft'), S(sh(U), 'soft'), S(sh(P), 'soft'),
        S(ONE, 'ink', { fill: RED }), S(U, 'ink', { fill: RED }), S(P, 'ink', { fill: RED, holes: [HOLE] }), S(HOLE),
        S([[15, 31], [15, 31.5 + 3 * drip]], 'red'), S([[11, 57], [11, 57.5 + 2.4 * drip]], 'red'), S([[21, 56], [21, 56.5 + 3.4 * drip]], 'red'), S([[9, 84], [9, 84.5 + 2.6 * drip]], 'red'),
      ];
    },
    // ---- added 21 December 2026: six more, all after works in the public domain
    (t) => {                                                             // after Munch, The Scream: the red sky rolls, the figure sways, the mouth opens
      const wv = (y, a, k) => Array.from({ length: 14 }, (_, i) => [3 + i * 2, y + Math.sin(i * .62 + k + t * .9) * a]);
      const sw = Math.sin(t * 1.1) * .8, m = .5 + .5 * Math.sin(t * 1.6), x = 17 + sw * .5;
      return [
        S([...wv(7, 1.6, 0), ...wv(11, 1.8, .7).reverse()], 'red', { fill: RED }), S([...wv(16, 1.9, 1.5), ...wv(19, 1.7, 2.1).reverse()], 'red', { fill: RED }), S(wv(24.5, 1.5, 2.9), 'red'),
        S([[29, 31], [24, 30.6], [18, 32.4], [12, 31], [3, 33]], 'soft'),
        S([[4, 38], [4, 45]]), S([[4, 38], [5, 38], [5, 45]]), S([[8, 40], [8, 47]]),
        S([[2.6, 50], [7.4, 56]]), S([[2.6, 58], [6.4, 63]]), S([[2.6, 68], [6, 72.4]]),
        S(arc(x, 48, 6.2, 10, -Math.PI / 2, TAU - Math.PI / 2, 36, a => 1 - .3 * Math.max(0, Math.sin(a)) * Math.abs(Math.cos(a)))),
        S(arc(x - 2.6, 45, 1, 1.5, 0, TAU, 8)), S(arc(x + 2.6, 45, 1, 1.5, 0, TAU, 8)), S(arc(x, 53.2, 1.1, 1.4 + m * 1.2, 0, TAU, 10), 'ink', { fill: INK }),
        S([[x - 5, 60], [x - 6.6, 55], [x - 7.4, 49.6], [x - 9, 56], [x - 10 + sw, 66], [x - 7, 74]]),
        S([[x + 5, 60], [x + 6.6, 55], [x + 7.4, 49.6], [x + 9, 56], [x + 10 + sw, 66], [x + 7, 74]]),
        S([[x - 5, 60], [x - 6 + sw, 67], [x - 7, 74], [x - 5.4 - sw, 80], [x - 8, 88]]), S([[x + 5, 60], [x + 6 + sw, 67], [x + 7, 74], [x + 5.4 - sw, 80], [x + 8, 88]]),
      ];
    },
    (t) => {                                                             // after the bust of Nefertiti (Thutmose, Neues Museum, Berlin): the tall crown, a red ribbon, a slow blink
      const shut = Math.max(0, 1 - Math.abs((t % 3.4) - 2.6) * 7), g = Math.sin(t * 1.3) * .3;
      return [
        S([[22.4, 35], [21.4, 7.4], [12, 6.4], [3, 9.4], [9.4, 40]]),
        S([[22.2, 24.4], [22.4, 28.6], [7.4, 31.6], [6.4, 27], [22.2, 24.4]], 'red', { fill: RED }),
        S([[9.4, 40], [15, 36.6], [22.4, 35]]),
        S([[22.4, 35], [23.2, 40], [23, 42], [25.4, 46], [26.4, 48.4], [24.2, 49.6], [25.6, 51.6], [24.2, 52.8], [25.2, 54.6], [23.8, 56], [24.2, 59], [21.6, 61], [16.6, 58.4], [13, 53.4], [12, 49]]),
        S([[17.6, 41.4], [20, 40.2], [22, 41]]), S([[17.4, 44.6], [19.6, 43.8], [22, 44.8]]), ...(shut < .5 ? [S([[20, 45], [20.6, 45]])] : []),
        S([[22.8, 52.6], [24.6, 52.8]], 'red'),
        S(arc(11.6, 46, 1.4, 2.6, 0, TAU, 10)),
        S([[9.4, 40], [9.6, 52], [8.8, 62], [6.6, 69], [3.6, 77], [3.4, 88], [28, 88], [27.4, 81], [22, 74.6], [18.6, 68], [18.6, 60]]),
        S([[7, 68.6], [12.6, 72.4], [19.2, 70]], 'soft'), S([[5, 73.4], [12.6, 77.4], [22.6, 75.4]], 'red'), S([[3.8, 80], [13, 84.6], [27.4, 82]], 'soft'),
        ...[[7.6, 77.6], [11.4, 80], [15.4, 80.6], [19.4, 79.8], [23.2, 78.6]].map(([x, y], i) => S(arc(x, y + (i % 2 ? g : -g), .7, .9, 0, TAU, 6), 'red', { fill: RED })),
      ];
    },
    (t) => {                                                             // after Leonardo, Vitruvian Man: arms and legs move between his two poses, inside the circle and the square
      const q = .5 - .5 * Math.cos(t * 1.5), cx = 16;
      const arm = (s, a) => S([[cx + s * 2, 38], [cx + s * (2 + 10 * Math.cos(a)), 38 - 10 * Math.sin(a)]]);
      const leg = (s, a) => S([[cx, 48.6], [cx + s * 13 * Math.sin(a), 47 + 14 * Math.cos(a)], [cx + s * (13 * Math.sin(a) + 1.6), 47 + 14 * Math.cos(a)]]);
      const words = (y, k) => S(Array.from({ length: 25 }, (_, i) => [4 + i, y + Math.sin(i * 2.3 + k * 1.9) * .9 * (rnd(i, k) < .22 ? 0 : 1)]), 'soft');
      return [
        ...[8, 13, 18].map(words),
        S(arc(cx, 47, 13.6, 14.6, -Math.PI / 2, TAU - Math.PI / 2, 48), 'red'),
        S([[4, 31.4], [28, 31.4], [28, 61.6], [4, 61.6], [4, 31.4]], 'soft'),
        S(arc(cx, 34.4, 1.4, 1.9, 0, TAU, 10), 'ink', { fill: INK }), S([[cx, 36.6], [cx - 2, 38], [cx - 1.4, 47.6], [cx + 1.4, 47.6], [cx + 2, 38], [cx, 36.6]]),
        arm(-1, q * .56), arm(1, q * .56), leg(-1, .1 + q * .5), leg(1, .1 + q * .5),
        ...[69, 74, 79, 84].map((y, k) => words(y, k + 6)),
      ];
    },
    (t) => {                                                             // after Klimt, The Tree of Life: spirals that wind and unwind, red leaves, a dark bird
      const curl = (x0, y0, cx, cy, r, dir, a0, k) => { const w = Math.sin(t * .8 + k) * .5, n = 30; return S([[x0, y0], ...Array.from({ length: n + 1 }, (_, i) => { const p = i / n, a = a0 + dir * p * (TAU * 1.55 + w), rr = r * (1 - p * .86); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; })]); };
      const leaf = (x, y, k) => { const d = Math.sin(t * 1.2 + k) * .4; return S([[x, y - 1.8 + d], [x + 1.5, y + 1 + d], [x - 1.5, y + 1 + d], [x, y - 1.8 + d]], 'red', { fill: RED }); };
      return [
        S([[8, 87], [12, 83], [13.4, 74], [13, 64], [13.6, 54], [14.6, 44]]), S([[25, 87], [20.4, 83], [19, 74], [19.4, 64], [18.4, 54], [17.4, 44]]),
        S([[15.4, 82], [16.4, 72], [15.6, 62], [16.4, 50]], 'soft'),
        curl(14.6, 44, 9, 36, 5.6, -1, Math.PI * .4, 0), curl(17.4, 44, 23.4, 34, 5.6, 1, Math.PI * .6, 1),
        curl(15.4, 38, 10.4, 20, 6.6, 1, Math.PI * .75, 2), curl(16.6, 38, 23, 17, 5.8, -1, Math.PI * .3, 3),
        curl(18.6, 58, 25, 51, 3.8, 1, Math.PI * .7, 4), curl(13.4, 58, 7, 54, 3.8, -1, Math.PI * .3, 5),
        S([[16, 44], [16, 26], [16.6, 9]]),
        leaf(5, 45, 0), leaf(28, 43, 1), leaf(16, 7, 2), leaf(4.6, 29, 3), leaf(28, 25.6, 4), leaf(27, 60, 5), leaf(5, 63, 6),
        S([[24, 78], [28.4, 76.4], [27, 80], [23, 81.4], [22, 85], [24, 78]], 'ink', { fill: INK }),
        S([[3, 87], [29, 87]]),
      ];
    },
    (t) => {                                                             // after the Cueva de las Manos, Patagonia: hands blown and printed in red, guanacos running by
      const hand = (x, y, m, d = 0) => [[-5, 20], [-6, 14], [-10, 10 - d], [-9, 8 - d], [-5, 10.4], [-6, 3 + d], [-4, 3 + d], [-3, 9], [-2, 0 - d], [0, 0 - d], [1, 9], [2, 1 + d], [4, 1 + d], [4.6, 10], [6, 4 - d], [8, 4 - d], [7, 14], [5, 20], [-5, 20]].map(([a, b]) => [x + a * m, y + b]);
      const print = (x, y, m, d = 0) => [[-5, 20], [-6, 13], [-11, 10 - d], [-11, 9 - d], [-7, 10], [-7, 2 + d], [-6, 2 + d], [-5, 9], [-3, 9], [-3, -1 - d], [-2, -1 - d], [-1, 9], [1, 9], [1, d], [2, d], [3, 9.4], [5, 9.8], [6, 4 - d], [7, 4 - d], [7, 14], [5, 20], [-5, 20]].map(([a, b]) => [x + a * m, y + b]);
      const run = (x, y, k) => { const p = Math.sin(t * 5 + k) * 1.8; return [S([[x + 11.4, y - 6], [x + 11.4, y - 7], [x + 9.4, y - 7], [x + 9.4, y - 6], [x + 11.4, y - 6], [x + 9.4, y - 7], [x + 8, y - 1.6], [x + 1, y - 1.6], [x - .6, y]]), S([[x + 8, y - 1.6], [x + 7.4, y + 1], [x + 1, y + .8], [x + 1, y - 1.6]], 'ink', { fill: INK }), S([[x + 7.4, y], [x + 7.6 + p, y + 5]]), S([[x + 6.4, y], [x + 6 - p, y + 5]]), S([[x + 2, y], [x + 2 + p, y + 5]]), S([[x + 1, y], [x + .6 - p, y + 5]])]; };
      const d = Math.sin(t * 1.1) * .6;
      return [
        S(arc(16, 17, 12.4, 13.4, 0, TAU, 44, q => 1 + .06 * Math.sin(q * 7) + .04 * Math.sin(q * 12 + 1)), 'red', { fill: RED, holes: [hand(16.6, 6.4, 1, d)] }),
        ...run(5 + Math.sin(t * .6) * 1.6, 44, 0), ...run(14.6 + Math.sin(t * .6 + .5) * 1.6, 56, 1.6),
        S(print(14.6, 67, -1, d), 'red', { fill: RED }),
      ];
    },
    (t) => {                                                             // after Vermeer, Girl with a Pearl Earring: the turban and its long tail, red lips, the pearl that catches the light
      const d = Math.sin(t * .9) * .8, gl = Math.sin(t * 2) > .2, open = Math.abs((t % 4.1) - 3) > .12;
      const eye = x => [S([[x - 1.6, 41], [x, 40], [x + 1.6, 41]]), ...(open ? [S([[x - .4, 42], [x + .4, 42]])] : [])];
      return [
        S([[7.4, 34], [6.4, 40], [6.6, 47], [8, 52], [10.6, 56.4], [13.8, 58.6], [17.6, 56.6], [21, 51], [22, 44]]),
        S([[7.4, 34], [8, 25], [12, 18.6], [18.6, 16.4], [23.8, 19.6], [26, 27], [25, 35], [22, 44], [19, 34], [13, 31.4], [7.4, 34]], 'ink', { fill: '#d9cdb8' }),
        S([[8.4, 28], [14.6, 25.6], [21, 29], [24, 36.4]]), S([[11.4, 20.4], [17.6, 20.4], [24.6, 27]], 'soft'),
        S([[21, 17.4], [22.4, 11.6], [26.4, 11.4], [28.6, 17], [29 + d * .3, 32], [28.4 + d * .7, 46], [29 + d, 59], [24.6 + d, 57], [25.4 + d * .6, 44], [25, 35]], 'ink'),
        ...eye(10), ...eye(16.6), S([[13, 42.6], [11.4, 47.4], [13.4, 48.2]]),
        S([[10, 52], [11.8, 51], [12.8, 51.5], [14, 51], [16, 52], [13, 54], [10, 52]], 'red', { fill: RED }),
        S([[22, 46], [22, 50]]), S(arc(22, 53, 1.9, 2.5, -Math.PI / 2, TAU - Math.PI / 2, 14), 'ink', { fill: '#ffffff' }), ...(gl ? [S([[21.2, 52], [21.2, 53]], 'red')] : []),
        S([[14, 58.8], [13.6, 64], [6, 70], [3.4, 79], [3, 88]]), S([[20.4, 55.4], [21.6, 64], [26.4, 70], [28.6, 79], [29, 88]]),
        S([[13.6, 64], [17.4, 68], [21.6, 64]]), S([[11, 66], [17, 72], [24, 67]]), S([[10, 77], [11.4, 87]], 'soft'), S([[23, 77], [22, 87]], 'soft'),
      ];
    },
  ];
  const T = SUBJECTS.length * SEG;

  // the strokes as one line of N points, spaced by length (the unseen pen moves count for less)
  function resample(strokes) {
    const V = [];
    strokes.forEach((s, si) => s.pts.forEach((p, k) => V.push({ x: p[0], y: p[1], tag: s.tag, vis: k > 0, si })));
    const cum = [0];
    for (let i = 1; i < V.length; i++) cum.push(cum[i - 1] + Math.hypot(V[i].x - V[i - 1].x, V[i].y - V[i - 1].y) * (V[i].vis ? 1 : .25));
    const L = cum[cum.length - 1], out = []; let j = 1;
    for (let i = 0; i < N; i++) {
      const d = L * i / (N - 1);
      while (j < V.length - 1 && cum[j] < d) j++;
      const a = V[j - 1], b = V[j], seg = cum[j] - cum[j - 1], q = seg ? (d - cum[j - 1]) / seg : 0;
      out.push({ x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q, tag: b.tag, vis: b.vis });
    }
    return out;
  }
  const colour = tag => tag === 'red' ? RED : tag === 'soft' ? SOFT : INK;
  // red areas sprayed in once the line has arrived (even-odd inside test, holes left open), with a little speckle
  const inside = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const yi = pts[i][1], yj = pts[j][1]; if ((yi > y) === (yj > y)) continue; const xi = pts[i][0], xj = pts[j][0]; if (x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  function fills(strokes, put, amt) {
    if (amt <= 0) return;
    for (const s of strokes) {
      if (!s.fill) continue;
      const xs = s.pts.map(p => p[0]), ys = s.pts.map(p => p[1]);
      for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(H - 1, Math.ceil(Math.max(...ys))); y++)
        for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.min(W - 1, Math.ceil(Math.max(...xs))); x++) {
          if (rnd(x * 3 + 1, y * 5 + 2) >= amt || !inside(x + .5, y + .5, s.pts) || (s.holes || []).some(h => inside(x + .5, y + .5, h))) continue;
          put(x, y, rnd(x, y * 2) < .14 ? mix(s.fill, '#ffffff', .28) : s.fill);
        }
    }
  }
  function line(put, x0, y0, x1, y1, col) {                            // Bresenham, so the ink stays crisp
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
    for (let n = 0; n < 200; n++) {
      if (x0 >= 0 && x0 < W && y0 >= 0 && y0 < H) put(x0, y0, col);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; }
    }
  }

  function draw(t, put) {
    const tt = ((t % T) + T) % T, s = Math.floor(tt / SEG), local = tt - s * SEG;
    const prev = (s + SUBJECTS.length - 1) % SUBJECTS.length;
    // paper with a faint grain and a soft darkening at the edges
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const edge = Math.min(x, W - 1 - x, y, H - 1 - y), g = rnd(x, y) < .05 ? .55 : 0;
      put(x, y, mix(PAPER, GRAIN, Math.max(g, edge < 2 ? .45 - edge * .2 : 0)));
    }
    const SB = SUBJECTS[s](t, local), B = resample(SB), SA = local < MORPH ? SUBJECTS[prev](t - local + .001, HOLD + MORPH) : null;
    fills(SB, put, clamp((local - MORPH * .8) / 1.6));                 // this subject's red areas are sprayed in as the line arrives
    if (SA) fills(SA, put, 1 - clamp(local / (MORPH * .55)));          // and the last subject's fade as it leaves
    let P = B;
    if (local < MORPH) {                                               // the line flows from the last subject into this one, a wave along its length
      const A = resample(SA);
      P = B.map((b, i) => {
        const a = A[i], q = ease(clamp((local / MORPH - (i / N) * .4) / .6)), wob = Math.sin(q * Math.PI) * 1.4;
        return { x: a.x + (b.x - a.x) * q + Math.sin(i * .21 + local * 5) * wob * .4, y: a.y + (b.y - a.y) * q - wob, tag: q < .5 ? a.tag : b.tag, vis: q < .5 ? a.vis : b.vis, q };
      });
    }
    for (let i = 1; i < N; i++) if (P[i].vis) line(put, P[i - 1].x, P[i - 1].y, P[i].x, P[i].y, colour(P[i].tag));
    if (local < MORPH) for (const p of P) if (p.q > .15 && p.q < .85 && rnd(p.x * 7 | 0, p.y * 3 | 0) < .04) { const x = Math.round(p.x), y = Math.round(p.y); if (x >= 0 && x < W && y >= 0 && y < H) put(x, y, SOFT); }   // a little ink in the air
  }
  window.LINEART = { W, H, T, SEG, n: SUBJECTS.length, draw };
})();
