// One-line print for the cabin wall (Personal Website, room.js). A classic script: it sets window.LINEART.
// draw(t, put) paints the 32 x 92 picture at t seconds through put(x, y, '#rrggbb'); the picture depends only on t and loops
// every T seconds. A single ink line on cream paper draws a subject, keeps it gently alive, then flows without lifting into
// the next: urban and alternative art. Two are homages (a piece by the Berlin crew 1UP, Banksy's Girl with Balloon); the other
// nine are original drawings in the idioms of the street: a stencil fox, trainers on a wire, a mural, a mixtape, pixacao, a sound
// system, a skate deck, a painted train and yarn bombing. Red marks the accents; some areas are sprayed in red.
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

  // ---- eleven works, each in one line; they return their strokes at time t (u = seconds since the subject was reached)
  const heartPts = (cx, cy, k, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI + TAU * i / n, s = Math.sin(a); return [cx + 16 * s * s * s * k, cy - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * k]; });
  const SUBJECTS = [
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
    (t, u) => {                                                          // stencil: a fox with a spray can puts a red star on the wall
      const n = clamp((u - 1.6) / 3), st = Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + i * TAU * .4; return [15.5 + Math.cos(a) * 12, 23 + Math.sin(a) * 13]; });
      const k = n * 5, w = Math.floor(k), part = n >= 1 ? st : [...st.slice(0, w + 1), [st[w][0] + (st[w + 1][0] - st[w][0]) * (k - w), st[w][1] + (st[w + 1][1] - st[w][1]) * (k - w)]];
      const e = Math.sin(t * 5) > .9 ? 1.4 : 0, tl = Math.sin(t * 1.4) * 1.2, puff = Math.floor(t * 8);
      return [
        S(part, 'red'), S(part.map(([x, y]) => [x + .9, y + .5]), 'red'),
        S([[8, 87], [6.6, 80], [8, 72], [11, 66], [9.6, 61], [8, 56], [8.4, 46 + e], [12.4, 51], [16, 51], [20, 46], [20.4, 55], [26, 59.4], [20, 62.4], [18.4, 66], [20, 74], [20.6, 87], [8, 87]], 'ink', { fill: INK, holes: [[[15, 68], [17.6, 71], [18, 80], [15, 80], [13.6, 74], [15, 68]], [[17, 55], [19, 55], [19, 57], [17, 57], [17, 55]]] }),
        S([[8, 86], [3.6, 85], [2 + tl * .4, 77], [4 + tl, 67], [6.6, 74], [7.6, 80], [8, 86]], 'ink', { fill: INK }), S([[2.6 + tl * .7, 72], [4 + tl, 66.4], [5.6 + tl * .4, 72]], 'red', { fill: RED }),
        S([[19, 71], [25.6, 68]]), S([[19, 72.4], [25.6, 69.4]]), S([[25, 61.6], [29, 61.6], [29, 72], [25, 72], [25, 61.6]], 'ink', { fill: RED }), S([[26, 60], [28, 60]]),
        ...(n < 1 ? [0, 1, 2, 3].map(i => S([[25 + rnd(puff, i) * 4, 50 + rnd(i, puff) * 7], [25.6 + rnd(puff, i) * 4, 50 + rnd(i, puff) * 7]], 'red')) : []),
      ];
    },
    (t) => {                                                             // a pair of trainers thrown over a wire, swinging above the rooftops
      const sag = x => 15 + Math.sin((x - 1) / 30 * Math.PI) * 3, a0 = Math.sin(t * 1.5) * .13, a1 = Math.sin(t * 1.5 - .5) * .16;
      const rot = (pts, a, ox) => pts.map(([x, y]) => { const c = Math.cos(a), s = Math.sin(a), dx = x + ox - 16, dy = y - 18; return [16 + dx * c - dy * s, 18 + dx * s + dy * c]; });
      const shoe = (dx, y, a, f) => { const m = p => rot(p.map(([x, z]) => [x, z + y]), a, dx); return [
        S(m([[-6, 0], [1, 0], [1.6, 5], [5, 7.6], [9.4, 9], [10, 12], [-6, 12], [-6, 0]]), 'ink', { fill: f }), S(m([[-6.6, 12], [10.4, 12], [10, 14.4], [-6.4, 14.4], [-6.6, 12]]), 'ink', { fill: '#ffffff' }),
        S(m([[-1, 3], [2, 3]]), 'ink'), S(m([[0, 5.6], [3.4, 5.4]]), 'ink'), S(m([[6.4, 8], [6.4, 11.4]]), 'ink')]; };
      const b = Math.abs(Math.sin(t * 3)) > .96 ? 1 : 0;
      return [
        S(Array.from({ length: 16 }, (_, i) => [1 + i * 2, sag(1 + i * 2)])),
        S([[5, 15], [4, 11], [5.4, 8], [7.4, 7.4 + b], [9, 8.4 + b], [7.6, 9.4], [8, 13], [6.8, 15], [5, 15]], 'ink', { fill: INK }),
        S(rot([[0, 18], [-2, 30]], a0, 15)), S(rot([[0, 18], [2, 44]], a1, 17)),
        ...shoe(14, 30, a0, RED), ...shoe(18, 47, a1, INK),
        S([[1, 78], [6, 78], [6, 73], [9, 73], [9, 78], [13, 78], [13, 70], [21, 70], [21, 80], [25, 80], [25, 75], [30, 75]], 'soft'), S([[16, 74], [18, 74]], 'soft'), S([[16, 78], [18, 78]], 'soft'), S([[3, 83], [5, 83]], 'soft'), S([[26, 84], [28, 84]], 'soft'),
      ];
    },
    (t, u) => {                                                          // a mural on a fire wall: a red whale dives down the house while the painter rides the lift
      const y = 46 + Math.sin(t * .55) * 22, f = Math.sin(t * 1.2) * 1.2, arm = Math.sin(t * 6) * 1.2;
      return [
        S([[2.4, 87], [2.4, 13], [8, 6], [16, 6], [22, 13], [22, 87]]), S([[17, 7], [17, 3], [20, 3], [20, 10]]),
        S([[12, 29], [10, 25], [5, 23.6 - f], [4, 17 - f], [8, 17], [12, 21.6], [16, 17], [20.4, 17 + f], [19.4, 23.6 + f], [14.4, 25], [13, 29], [16, 36], [19.4, 45], [20.6, 56], [20, 66], [16.6, 73], [12, 75], [7.6, 73], [4.6, 66], [4.4, 55], [6.4, 45], [9.6, 36], [12, 29]], 'red', { fill: RED, holes: [[[13, 55], [19, 55], [19, 66], [16, 71.6], [13, 72], [13, 55]], [[6, 61], [8, 61], [8, 63], [6, 63], [6, 61]]] }),
        S([[15, 56], [15, 71]], 'red'), S([[17, 56], [17, 69]], 'red'), S([[7, 62], [7, 62.4]]),
        S([[6, 50], [10, 47], [11.6, 52 + f], [9, 58 + f], [8.6, 52], [6, 50]], 'ink', { fill: INK }),
        S([[9, 87], [9, 79], [14, 79], [14, 87]], 'soft'), S([[27, 82], [30, 68 + (y - 46) * .2], [26.6, y + 4]]), S([[23, 87], [23, 82], [30.4, 82], [30.4, 87], [23, 87]], 'ink', { fill: INK }),
        S([[23.6, y], [23.6, y + 4], [29.4, y + 4], [29.4, y], [23.6, y]]), S(arc(26.8, y - 5, 1, 1.2, 0, TAU, 8), 'ink', { fill: INK }), S([[26.8, y - 3.6], [26.8, y]]), S([[26.8, y - 2.6], [23.4, y - 3.4 + arm], [21, y - 3 + arm]]), S([[20.6, y - 4 + arm], [20.6, y - 2 + arm]], 'red'),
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
    (t) => {                                                             // a mixtape: the reels turn and the tape runs out into a red tangle
      const spool = (cx, k) => [S(arc(cx, 17.6, 2.6, 2.9, 0, TAU, 14)), ...[0, 1, 2].map(i => { const a = t * 1.8 * k + i * TAU / 3; return S([[cx, 17.6], [cx + Math.cos(a) * 2.2, 17.6 + Math.sin(a) * 2.4]]); })];
      const tape = Array.from({ length: 90 }, (_, i) => { const q = i / 89, r = Math.min(1, q * 5) * (10.6 - q * 2); return [16 + Math.sin(q * 25 + t * .5) * r * (.8 + .2 * Math.sin(q * 9)), 29 + q * 56 + Math.sin(q * 50 + t * .9) * 3.6 * Math.min(1, q * 6)]; });
      return [
        S([[2.4, 6], [29.6, 6], [29.6, 28.6], [2.4, 28.6], [2.4, 6]]), S([[5, 8.6], [27, 8.6], [27, 12], [5, 12], [5, 8.6]], 'red', { fill: RED }),
        S([[6.4, 14], [25.6, 14], [25.6, 21.4], [6.4, 21.4], [6.4, 14]], 'soft'), ...spool(10.4, 1), ...spool(21.6, 1),
        S([[7.6, 28.6], [9.4, 24.4], [22.6, 24.4], [24.4, 28.6]]), S(tape, 'red'),
      ];
    },
    (t) => {                                                             // pixacao, the tall letters of Sao Paulo's facades: RUA, "street", with the writer still on the rope
      const s = Math.sin(t * 1.1) * 1.6, b = p => [S(p), S(p.map(([x, y]) => [x + 1, y]))], ry = 74 + Math.sin(t * .7) * 1.2;
      return [
        S([[2, 91], [2, 4], [30, 4], [30, 91]], 'soft'), ...[27, 47, 68].map(y => S([[4, y], [28, y]], 'soft')),
        ...b([[6, 25], [6, 7], [19, 7], [24, 11], [19, 16], [7, 16], [24, 25]]),
        ...b([[6, 29], [6, 41], [10, 45], [20, 45], [24, 41], [24, 29]]),
        ...b([[5, 66], [14, 49], [17, 49], [25, 66]]), ...b([[9, 59.4], [20, 59.4]]),
        S([[22, 60], [22 + s * .4, 66], [21 + s, ry]]), S(arc(21 + s, ry + 1, 1.5, 1.6, 0, TAU, 8), 'red', { fill: RED }), S([[20 + s, ry + 3], [22 + s, ry + 3], [22 + s, ry + 8], [20 + s, ry + 8], [20 + s, ry + 3]], 'red', { fill: RED }),
        S([[20 + s, ry + 4], [15 + s, ry + 1], [12 + s, ry - 1]]), S([[10.4 + s, ry - 2], [13 + s, ry - 2]], 'red'), S([[18.4 + s, ry + 13], [20 + s, ry + 8]]), S([[22 + s, ry + 8], [24 + s, ry + 12]]),
        S([[5, 73], [9 + s, 73]], 'red'), S([[5, 74], [9 + s, 74]], 'red'),
      ];
    },
    (t) => {                                                             // a street sound system: stacked speakers whose cones jump on the beat
      const b = Math.pow(Math.max(0, Math.sin(t * TAU * .9)), 6), c = Math.pow(Math.max(0, Math.sin(t * TAU * 1.8 + 1)), 6);
      const box = (y0, y1) => S([[4, y0], [28, y0], [28, y1], [4, y1], [4, y0]]), h = b * .8;
      return [
        S([[9, 15], [9, 7], [23, 7], [23, 15]]), S([[4, 15], [28, 15], [28, 27], [4, 27], [4, 15]]), S([[7, 18], [15, 18], [15, 24], [7, 24], [7, 18]], 'red', { fill: RED }),
        S(arc(20, 21, 1.4, 1.5, 0, TAU, 8)), S(arc(24.6, 21, 1.4, 1.5, 0, TAU, 8)),
        box(29, 49), S(arc(10.6, 39, 4.6, 6, 0, TAU, 20)), S(arc(21.4, 39, 4.6, 6, 0, TAU, 20)), S(arc(10.6, 39, 1.4 + c * 1.6, 1.8 + c * 2, 0, TAU, 12), 'red', { fill: RED }), S(arc(21.4, 39, 1.4 + c * 1.6, 1.8 + c * 2, 0, TAU, 12), 'red', { fill: RED }),
        box(51, 86), S(arc(16, 68.4, 10 + h, 14 + h, 0, TAU, 36)), S(arc(16, 68.4, 8 + h, 11.4 + h, 0, TAU, 32), 'soft'), S(arc(16, 68.4, 3.4 + b * 2.4, 4.6 + b * 3, 0, TAU, 20), 'red', { fill: RED }),
        S([[6, 86], [6, 88]]), S([[26, 86], [26, 88]]),
      ];
    },
    (t) => {                                                             // a skate deck: a red snake winds down the board between the wheels
      const mid = q => 16 + Math.sin(q * 10.4 - t * 1.6) * 5.2 * (1 - q * .12), n = 34, side = k => Array.from({ length: n + 1 }, (_, i) => { const q = i / n; return [mid(q) + k * 2.1 * Math.min(1, (1 - q) * 5), 27 + q * 43]; });
      const hx0 = mid(0), tg = Math.sin(t * 7) > .2 ? 3 : 1.4;
      return [
        S([[6, 15], [7.4, 9], [11, 5.4], [16, 4.4], [21, 5.4], [24.6, 9], [26, 15], [26, 77], [24.6, 83], [21, 86.6], [16, 87.6], [11, 86.6], [7.4, 83], [6, 77], [6, 15]]),
        ...[[2.6, 14], [26, 14], [2.6, 72], [26, 72]].map(([x, y]) => S([[x, y], [x + 3.4, y], [x + 3.4, y + 6], [x, y + 6], [x, y]], 'ink', { fill: INK })),
        ...[[14, 9], [18, 9], [14, 12], [18, 12], [14, 74], [18, 74], [14, 78], [18, 78]].map(([x, y]) => S([[x, y], [x, y + .4]])),
        S([...side(-1), ...side(1).reverse()], 'red', { fill: RED }), S([[hx0 - 2, 30], [hx0 - 4, 26], [hx0 - 3, 21], [hx0, 19], [hx0 + 3, 21], [hx0 + 4, 26], [hx0 + 2, 30], [hx0 - 2, 30]], 'red', { fill: RED }),
        S([[hx0 - 2, 23], [hx0 - 2, 24]]), S([[hx0 + 2, 23], [hx0 + 2, 24]]), S([[hx0, 19], [hx0, 18.4 - tg], [hx0 - 1.4, 17 - tg]], 'red'), S([[hx0, 18.4 - tg], [hx0 + 1.4, 17 - tg]], 'red'),
        ...[.16, .32, .48, .64, .8].map(q => S([[mid(q) - .8, 27 + q * 43], [mid(q) + .8, 27 + q * 43]])),
      ];
    },
    (t) => {                                                             // the last underground train, painted end to end, rattling out of the tunnel
      const r = Math.sin(t * 9) * .3, on = Math.sin(t * 2.2) > -.8, m = p => p.map(([x, y]) => [x + r, y]), blink = Math.sin(t * .9) > 0;
      return [
        S([[1.6, 90], [1.6, 30], [4, 16], [10, 7], [16, 5], [22, 7], [28, 16], [30.4, 30], [30.4, 90]], 'soft'),
        S(m([[6, 74], [6, 27], [8, 21], [12, 18.6], [20, 18.6], [24, 21], [26, 27], [26, 74], [6, 74]])),
        S(m([[11, 21.4], [21, 21.4], [21, 25.4], [11, 25.4], [11, 21.4]]), 'ink', { fill: INK }), S(m(blink ? [[13, 23.4], [15, 23.4]] : [[17, 23.4], [19, 23.4]]), 'red'),
        S(m([[8, 29], [14.6, 29], [14.6, 45], [8, 45], [8, 29]]), 'ink', { fill: INK }), S(m([[17.4, 29], [24, 29], [24, 45], [17.4, 45], [17.4, 29]]), 'ink', { fill: INK }), S(m([[16, 27], [16, 47]])),
        S(m([[6.6, 51], [10, 48], [14, 51.4], [18, 47.6], [21, 51], [25.6, 48.6], [25.6, 62], [21, 65], [17.6, 61.6], [13, 65.4], [9.4, 62], [6.6, 64], [6.6, 51]]), 'red', { fill: RED }), S(m([[9, 59], [11, 52], [13, 59], [15, 52], [17, 59], [20, 52.4], [23, 59]])),
        S(m(arc(9.6, 69.4, 1.6, 1.8, 0, TAU, 10)), 'ink', on ? { fill: '#ffffff' } : {}), S(m(arc(22.4, 69.4, 1.6, 1.8, 0, TAU, 10)), 'ink', on ? { fill: '#ffffff' } : {}),
        S([[9, 76], [5, 90]]), S([[23, 76], [27, 90]]), S([[7, 80], [25, 80]], 'soft'), S([[5.6, 85], [26.4, 85]], 'soft'),
      ];
    },
    (t) => {                                                             // yarn bombing: somebody knitted a striped sleeve for the street sign, and the sign looks pleased
      const bl = Math.abs((t % 3.6) - 2.8) < .13, sw = Math.sin(t * 1.3) * 2, k = Math.sin(t * 1.1) * .8;
      const band = (y, h) => S([[13, y], [19, y], [19, y + h], [13, y + h], [13, y]], 'red', { fill: RED });
      return [
        S(arc(16, 20, 12.4, 14, 0, TAU, 40)), S(arc(16, 20, 10.4, 11.8, 0, TAU, 40), 'red'),
        ...(bl ? [S([[10.4, 17], [13, 17]]), S([[19, 17], [21.6, 17]])] : [S(arc(11.8, 16.6, 1.1, 1.8, 0, TAU, 8), 'ink', { fill: INK }), S(arc(20.2, 16.6, 1.1, 1.8, 0, TAU, 8), 'ink', { fill: INK })]),
        S([[9.6, 23], [12, 26 + k], [16, 27.4 + k], [20, 26 + k], [22.4, 23]]),
        S([[13, 34], [13, 86]]), S([[19, 34], [19, 86]]), ...[38, 47, 56, 65, 74].map(y => band(y, 4.6)),
        ...[44.6, 53.6, 62.6, 71.6, 80.6].map(y => S([[13, y], [14, y + 1], [15, y], [16, y + 1], [17, y], [18, y + 1], [19, y]], 'soft')),
        S([[19, 80], [22 + sw * .3, 82], [24 + sw, 78], [26 + sw * .6, 82], [24, 87], [27.6, 87.4]], 'red'), S(arc(27, 84.6, 2.6, 2.8, 0, TAU, 14), 'red', { fill: RED }),
        S([[3, 88], [29, 88]]), S([[6, 88], [5, 84]], 'soft'), S([[7, 88], [8.4, 83]], 'soft'),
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
