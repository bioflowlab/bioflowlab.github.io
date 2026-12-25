/* One-time welcome: fish shed vortices that spell the laboratory's name, then wash downstream. */
function startWelcome(onWash, onDone) {
const WIDE = ['Welcome to', 'BioFlow Dynamics', 'Laboratory'], TALL = ['Welcome to', 'BioFlow', 'Dynamics', 'Laboratory'];
const SWIM = 3.4, GAP = .5, SETTLE = 1, HOLD = 2.4, WASH = 2.6; // seconds
const cv = document.getElementById('cv'), c = cv.getContext('2d');
let W = 0, H = 0, r = 1, V = [], rows = [], fs = 0, gap = 0, t = 0, last = 0, run = true, dust = [];

// One vortex: a two-armed spiral with a soft halo
function sprite(rgb, core, dir) {
  const s = document.createElement('canvas'); s.width = s.height = 96;
  const g = s.getContext('2d'); g.translate(48, 48);
  const h = g.createRadialGradient(0, 0, 0, 0, 0, 47);
  h.addColorStop(0, `rgba(${rgb},.75)`); h.addColorStop(.45, `rgba(${rgb},.3)`); h.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = h; g.fillRect(-48, -48, 96, 96);
  g.strokeStyle = core; g.lineCap = 'round';
  for (let a = 0; a < 2; a++) for (let i = 0; i < 40; i++) {
    const p = q => { const R = 3 + 33 * q, th = dir * (a * Math.PI + 5.2 * Math.pow(q, .7)); return [R * Math.cos(th), R * Math.sin(th)]; };
    g.lineWidth = 9 * (1 - i / 48); g.globalAlpha = 1 - i / 60;
    g.beginPath(); g.moveTo(...p(i / 40)); g.lineTo(...p((i + 1.3) / 40)); g.stroke();
  }
  return s;
}
const SP = [sprite('45,165,235', '#a5e4ff', 1), sprite('240,130,50', '#ffd49a', -1)];

// Zhang-Suen thinning: reduces lettering to its centre lines
function thin(m, w, h) {
  let on = []; for (let i = 0; i < m.length; i++) if (m[i]) on.push(i);
  for (let go = true; go;) {
    go = false;
    for (let s = 0; s < 2; s++) {
      const del = [];
      for (const i of on) {
        const a = m[i - w], b = m[i - w + 1], d = m[i + 1], e = m[i + w + 1], f = m[i + w], g = m[i + w - 1], k = m[i - 1], l = m[i - w - 1];
        const n = a + b + d + e + f + g + k + l; if (n < 2 || n > 6) continue;
        const q = (!a && b) + (!b && d) + (!d && e) + (!e && f) + (!f && g) + (!g && k) + (!k && l) + (!l && a);
        if (q !== 1) continue;
        if (s ? (a && d && k) || (a && f && k) : (a && d && f) || (d && f && k)) continue;
        del.push(i);
      }
      if (del.length) { go = true; for (const i of del) m[i] = 0; on = on.filter(i => m[i]); }
    }
  }
  return on;
}

function layout() {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
  r = Math.min(devicePixelRatio || 1, 2); W = w; H = h; cv.width = w * r; cv.height = h * r;
  const L = w / h > 1.05 ? WIDE : TALL, face = '500 100px Inter,"Helvetica Neue",Arial,sans-serif', pad = Math.min(56, w * .05);
  c.setTransform(1, 0, 0, 1, 0, 0); c.font = face;
  fs = Math.min((w - 2 * pad) / Math.max(...L.map(s => c.measureText(s).width)) * 100, h * .9 / (L.length * 1.12));
  gap = fs * .068; V = []; rows = [];
  const Z = 90, lh = fs * 1.12, top = (h - lh * L.length) / 2; // lettering is thinned at 90 px, then scaled
  L.forEach((s, n) => {
    const o = document.createElement('canvas'), g = o.getContext('2d', { willReadFrequently: true });
    g.font = face; const tw = g.measureText(s).width * Z / 100;
    o.width = Math.ceil(tw + 20); o.height = Z * 1.5;
    g.font = face.replace('100px', Z + 'px'); g.fillText(s, 10, Z * 1.05);
    const d = g.getImageData(0, 0, o.width, o.height).data, m = new Uint8Array(o.width * o.height);
    for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 120 ? 1 : 0;
    const on = thin(m, o.width, o.height), w2 = o.width, k = fs / Z, x0 = (w - tw * k) / 2 - 10 * k, y0 = top + n * lh - fs * .12;
    const left = new Set(on), dist = gap / k, pts = [], N8 = [1, -1, w2, -w2, w2 + 1, w2 - 1, -w2 + 1, -w2 - 1];
    on.sort((a, b) => a % w2 - b % w2);
    for (const st of on) { // walk each stroke so that neighbours alternate in spin
      if (!left.has(st)) continue;
      const Q = [st]; left.delete(st);
      while (Q.length) {
        const i = Q.pop(), x = i % w2, y = (i / w2) | 0;
        if (!pts.some(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 < dist * dist)) pts.push([x, y]);
        for (const q of N8) if (left.has(i + q)) { left.delete(i + q); Q.push(i + q); }
      }
    }
    const yc = y0 + Z * .72 * k, a = x0, b = x0 + w2 * k;
    rows.push({ y: yc, a, b });
    pts.forEach((p, i) => V.push({ x: x0 + p[0] * k, y: y0 + p[1] * k, n, s: i % 2, u: Math.random(), w: Math.random() }));
  });
  for (const v of V) v.t0 = v.n * GAP + SWIM * tailTime(v.x);
  dust = Array.from({ length: Math.round(Math.min(260, w * h / 3500)) }, () => ({ x: Math.random() * w, y: Math.random() * h, v: 14 + Math.random() * 26 }));
}
const flen = () => Math.max(34, fs * .85);
const tailTime = x => (x + flen() * .2) / (W + flen() * 1.6);  // fraction of the swim at which the tail passes x
const formed = () => (rows.length - 1) * GAP + SWIM + SETTLE;
const wave = (x, n) => Math.sin(x / fs * 2.1 + n * 2) * fs * .16;

function fish(row, n, f) {
  const L = flen(), tail = f * (W + L * 1.6) - L * .2, a = [], b = [];
  for (let i = 0; i <= 36; i++) {
    const s = i / 36, x = tail + L * (1 - s), amp = L * (.015 + .11 * s * s);
    const y = row.y + wave(x, n) + amp * Math.sin(s * 6 - t * 15);
    const h = L * (.27 * Math.sqrt(s) * Math.max(0, 1 - s / .95) + .008 + .07 * Math.max(0, (s - .85) / .15) ** 2);
    a.push([x, y - h]); b.unshift([x, y + h]);
  }
  c.beginPath(); a.concat(b).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath();
  const g = c.createLinearGradient(0, row.y - L * .15, 0, row.y + L * .15); g.addColorStop(0, '#f6fafd'); g.addColorStop(1, '#9fb8d0');
  c.fillStyle = g; c.fill();
  c.fillStyle = '#0a1a2c'; c.beginPath(); c.arc(a[4][0], (a[4][1] + b[32][1]) / 2 - L * .02, L * .016, 0, 7); c.fill();
}

function draw(dt) {
  c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, W, H);
  const end = formed() + HOLD, wash = Math.max(0, t - end);
  c.strokeStyle = 'rgba(170,205,235,.28)'; c.lineWidth = 1; c.beginPath();
  for (const p of dust) {
    p.x += p.v * dt * (1 + Math.min(7, wash * 5)); if (p.x > W + 20) { p.x = -10; p.y = Math.random() * H; }
    c.moveTo(p.x, p.y); c.lineTo(p.x - p.v * .35 * (1 + Math.min(3, wash * 2)), p.y);
  }
  c.stroke();
  c.globalCompositeOperation = 'lighter';
  for (const v of V) {
    const e = t - v.t0; if (e <= 0) continue;
    const q = Math.min(1, e / SETTLE), k = 1 - (1 - q) ** 3, sg = v.s ? 1 : -1;
    // shed at the tail, curl into place
    const sy = rows[v.n].y + wave(v.x, v.n) + sg * fs * .1, sx = v.x, dx = sx - v.x, dy = sy - v.y, th = sg * (1 - k) * k * 5;
    let x = v.x + (1 - k) * (dx * Math.cos(th) - dy * Math.sin(th)), y = v.y + (1 - k) * (dx * Math.sin(th) + dy * Math.cos(th));
    let size = gap * 2.15 * (1 + 1.1 * (1 - k) * Math.min(1, e * 5)), al = Math.min(1, e * 4);
    x += Math.sin(t * 1.3 + v.y * .03) * gap * .07; y += Math.sin(t * 1.7 + v.x * .02) * gap * .1;
    if (wash) { // released downstream, right-hand side first
      const g = Math.max(0, wash - (1 - v.x / W) * 1.3 - v.u * .35);
      x += g * g * W * .16; y += sg * Math.sin(g * 3 + v.w * 2) * fs * .22 * Math.min(1, g); size *= 1 + g * .9; al *= Math.max(0, 1 - g / 2.3);
    }
    if (al <= 0 || x > W + size) continue;
    const a = (t * 3.4 + v.u * 6.28) * -sg, C = Math.cos(a) * r, S = Math.sin(a) * r;
    c.globalAlpha = al; c.setTransform(C, S, -S, C, x * r, y * r);
    c.drawImage(SP[v.s], -size / 2, -size / 2, size, size);
  }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.setTransform(r, 0, 0, r, 0, 0);
  rows.forEach((o, n) => { const f = (t - n * GAP) / SWIM; if (f > 0 && f < 1.06) fish(o, n, f); });
  if (wash) onWash(Math.min(1, wash / WASH));
  if (t > end + WASH) { run = false; onDone(); }
}
function tick(now) {
  if (!run) return;
  requestAnimationFrame(tick);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (document.hidden || !W) return;
  t += dt; draw(dt);
}
const fresh = () => { layout(); if (W) draw(0); };
let q = 0;
new ResizeObserver(() => { clearTimeout(q); q = setTimeout(() => { if (cv.clientWidth !== W || cv.clientHeight !== H) fresh(); }, W ? 150 : 0); }).observe(cv);
document.fonts.load('500 100px Inter').then(() => { if (run && t < .3) fresh(); }, () => {});
requestAnimationFrame(tick);
return () => { run = false; };
}
