// Christmas town at dusk: a papercraft still for 赛博浪漫 design review.
// Built on the papercraft kit (harness.js + lib/, MIT, Copyright (c) 2026 Shikhar). Pieces and prints are this world's own.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, POSTQ } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS, QUALITY } from './harness5.js';

// ---- palette: cold blue-violet snow night, warm gold light, Christmas reds and greens (muted, paper) -------------
const C = {
  snow: '#e6ebf4', snowB: '#d5dceb', snowShade: '#b9c3dc', lane: '#d9d2c6', cobble: '#bdb3a6',
  pine: '#2f5b4a', pineB: '#3d6e56', pineDark: '#1f3d34', trunk: '#5a3a28',
  slate: '#4f5068', roofRed: '#8f3a34', roofTeal: '#2f5560',
  wallRed: '#b8503f', wallCream: '#eadcbc', wallTeal: '#4f8088', wallMustard: '#d6a548', wallPlum: '#8a5470', wallSage: '#93a083',
  timber: '#4a2e22', window: '#ffc86a', windowHot: '#ffe2a0', door: '#5b2f26', wreath: '#2f5b3a', bow: '#c43a34',
  gold: '#e3b450', red: '#c4433a', blue: '#4c6fa8', ink: '#2a1a14', stone: '#8f8ea3',
};
const rnd0 = P2.rng(2024);
let rnd = rnd0;
const between = (a, b) => a + rnd() * (b - a);
const D = P2.draw2;

const XMAS = { ...MOODS.dusk,
  key: '#a9b8ff', ki: 1.9, dir: [-0.8, 0.5, 0.55], fill: '#7a86c8', fi: 1.0, sky: '#5a6ab8', skyG: '#2a2a4a', si: 0.9, leak: '#34408e', wrap: 0.35, glow: 1.7, lamp: 8,
  post: { exposure: 1.0, tint: [0.99, 0.98, 1.03], saturation: 1.08, haze: '#2a2c66', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.45, vignette: 0.14, vignetteColor: '#0c0e26', shadowTint: '#1e2860', shadowLift: 0.03 } };

const FIN = false;   // the ending still: a huge lit tree, aurora sky
const SKYV = new URLSearchParams(location.search).get('sky') || 'dusk';
const LIGHT = {
  dusk: { key: '#ffb27a', fill: '#c88aa8', sky: '#ff9a7a', skyG: '#4a2a5a', leak: '#6a3a5a', post: { tint: [1.04, 0.99, 0.97], saturation: 1.08, haze: '#e08a8a', shadowTint: '#3a2a4e', hazeAmount: 0.25 } },
  violet: { key: '#e0b8f0', fill: '#8a7ac0', sky: '#8a78c0', skyG: '#2a2a58', leak: '#4a3a88', post: { tint: [1.02, 0.99, 1.03], saturation: 1.08, haze: '#7a5a9a', shadowTint: '#2a2a5e', hazeAmount: 0.22 } },
  night: { key: '#a9c0ff', fill: '#6a86d0', sky: '#4a6ab8', skyG: '#142048', leak: '#24408e', post: { tint: [0.98, 0.99, 1.05], saturation: 1.1, haze: '#1c2a58', shadowTint: '#162254' } },
  stars: { key: '#b0b8ff', fill: '#6a78c0', sky: '#4a5090', skyG: '#181c48', leak: '#2a3a80', post: { tint: [0.99, 0.98, 1.03], saturation: 1.06, haze: '#1a2252', shadowTint: '#181e5c' } },
  aurora: { key: '#b8e0d8', fill: '#7a98c0', sky: '#4a8a98', skyG: '#0e2a3e', leak: '#1a4458', post: { tint: [0.98, 1.0, 1.02], saturation: 1.05, haze: '#143a48', shadowTint: '#0e2c4c', hazeAmount: 0.2 } },
};
const XMAS0 = { ...XMAS, post: { ...XMAS.post } };
if (LIGHT[SKYV]) { const L = LIGHT[SKYV]; Object.assign(XMAS, { ...L, post: { ...XMAS.post, ...L.post } }); XMAS.lamp = 1.5; XMAS.glow = 1.0; }

const PLAZA = { x: 0, z: -12 };
const laneX = (z) => PLAZA.x + (z - PLAZA.z) * 0.12 + Math.sin(z * 0.16 + 0.6) * 2.4;

// ---- v5: quality tiers (phone smooth first). 2 desktop full · 1 phone · 0 low-end phone. ?q=0|1|2 forces one. ----------
const QS = new URLSearchParams(location.search);
const MOBILE = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || Math.min(innerWidth, innerHeight) < 600;
// iOS Safari reports 4 cores and hides the memory, so a modern iPhone looked like a low-end phone: on iOS judge by screen size instead (iPhone 6/7/8/SE are the small ones)
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const LOWEND = IOS ? Math.max(screen.width, screen.height) < 812 : ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3);
const TIER = QS.has('q') ? Math.max(0, Math.min(2, +QS.get('q'))) : (MOBILE ? (LOWEND ? 0 : 1) : 2);
const TQ = [
  { prCap: 1.0, res: 0.65, samples: 0, taps: 8,  maxBlur: 5,  ao: 0,   edge: 0,   map: 1024, snow: 50,  soft: 0.18 },
  { prCap: 1.75, res: 0.8,  samples: 2, taps: 14, maxBlur: 8,  ao: 0.5, edge: 0.1, map: 1536, snow: 90,  soft: 0.22 },
  { prCap: 2.0, res: 0,    samples: 4, taps: 40, maxBlur: 12, ao: 1.2, edge: 0.3, map: 2048, snow: 160, soft: 0.26 },
][TIER];
// recent iPhones (A14+ era: iOS device, 3x screen, 6+ GB hint is hidden on iOS so use the screen size) get a sharper render and a higher auto-downgrade floor; older phones and Android keep their tier
const HIFI = TIER === 1 && IOS && !QS.has('q');
QUALITY.minScale = HIFI ? 0.7 : 0.55;
if (HIFI) { TQ.prCap = 2.25; TQ.res = 1.0; }
QUALITY.pitchMin = 0; QUALITY.prCap = TQ.prCap; QUALITY.res = TQ.res; QUALITY.speed = +QS.get('speed') || 1.05;
POSTQ.samples = TQ.samples;
const HX = laneX(41), HZ = 41;                          // where the walker starts (bottom of the frame)
const VDIST = +QS.get('dist') || 50, VPITCH = +QS.get('pitch') || 17;

const H = createHarness({ ground: '#2a3050', stock: '#eef1f7', bounds: { x0: -90, x1: 90, z0: -110, z1: 66 },
  view: { pitch: VPITCH, dist: VDIST, target: [HX, 1.5, HZ - 9 * VDIST / 66], fov: 26, closer: 1.15, follow: [0, -9] }, moods: { ...MOODS, xmas: XMAS }, mood: 'xmas', autoOpen: false, play: true,
  light: { mapSize: TQ.map, softness: TQ.soft },
  lens: { focusBand: 0.42, ramp: 0.32, maxBlur: TQ.maxBlur, taps: TQ.taps, ao: TQ.ao, edgeLine: TQ.edge, depthWeight: 0.8 },
  walkArea: { x0: -24, x1: 24, z0: -8, z1: 47 }, subject: [HX, HZ], focus: [HX, 1.8, HZ] });
// a hook that throws must never stop the render loop: every step hook is guarded and its error is shown under ?bg=1
{ const _on = H.onStep; H.onStep = (fn) => _on((t, dt) => { try { fn(t, dt); } catch (e) { window.__v5err = (e && e.message || e) + ' @' + ((e && e.stack || '').split('\n')[1] || '').trim().slice(-60); if (!window.__v5errLogged) { window.__v5errLogged = 1; console.error('[v5 step]', e); } } }); }
const popup = (pts, paint, o = {}) => H.popup(pts, paint, o);
// ---- lighting by zone: everything starts dark; each letter read lights the next stretch of the lane --------------
let TREEIT = null, TREEFIT = null; const LIT = []; let curLamp = 0, curGlow = 1, litClock = 0;
const NSTN = (window.V5 && window.V5.N) || 5, NF = NSTN + 1, STNZ = NSTN === 3 ? [27, 13.5, 0] : [32, 22.5, 12.5, 3, -5.5], MI = NSTN === 3 ? [0, 2, 3, 5] : [0, 1, 2, 3, 4, 5];
const needOf = (z) => { for (let i = 0; i < NSTN; i++) if (z > STNZ[i] - 7) return i + 1; return NF; };
function litCustom(apply, x, z, n) { const it = { apply, x, z, n: n || needOf(z), v: 0, on: false, at: 0 }; apply(0); LIT.push(it); return it; }
function lit(group, x, z, n) { return litCustom((v) => group.traverse((o) => { if (o.userData.setGlow) o.userData.setGlow(v); }), x, z, n); }
function litStage(n, sz) {
  const L = LIT.filter((i) => i.n === n && !i.on).sort((a, b) => Math.abs(a.z - sz) - Math.abs(b.z - sz));
  L.forEach((i, k) => { i.on = true; i.at = litClock + 0.25 + k * 0.14; if (k < 7 && window.V5) setTimeout(() => { try { V5.audio.ding(k + n); } catch (e) {} }, (0.25 + k * 0.14) * 1000); });
}
function litReset() { for (const i of LIT) { i.on = false; i.v = 0; i.apply(0); } }
H.onStep((t, dt) => {
  litClock += dt;
  for (const i of LIT) { const tg = i.on && litClock >= i.at ? curGlow : 0; if (Math.abs(tg - i.v) > 0.008) { i.v += (tg - i.v) * Math.min(1, dt * 4.5); i.apply(i.v); } }
});

// ---- sky (a painted backdrop sheet behind the world: the brief keeps dusk sky, stars and the moon) -----------
const SKQ = TIER === 2 ? 1 : 0.5;
const SKYIMG = {}, SKN5 = ['dusk', 'violet', 'night', 'stars', 'aurora'];
(window.V5ASSETS && window.V5ASSETS.sky || []).forEach((u, i) => { const im = new Image(); im.onload = () => { SKYIMG[SKN5[i]] = im; const m = skyPlanes[i]; if (m) { const tx = m.material.uniforms.uSky.value; tx.image = skyCanvas(SKN5[i]); tx.needsUpdate = true; } }; im.src = u; });
function skyCanvas(SKYN) {
  const BANDS = SKYN === 'auroraBands'; if (BANDS) SKYN = 'aurora';
  const T = H.THREE, cv = document.createElement('canvas'); cv.width = 2048 * SKQ; cv.height = 1024 * SKQ;
  const g = cv.getContext('2d'), W = 2048, HH = 1024, r = P2.rng(5); g.scale(SKQ, SKQ);
  const grad = (stops) => { const gr = g.createLinearGradient(0, 0, 0, HH); stops.forEach(([t, c]) => gr.addColorStop(t, c)); g.fillStyle = gr; g.fillRect(0, 0, W, HH); };
  const stars = (n, maxY, a0 = 0.35, a1 = 0.95, big = 1.3) => { for (let i = 0; i < n; i++) { const y = 520 + Math.pow(r(), 0.85) * 440; g.fillStyle = `rgba(225,232,255,${(a0 + r() * (a1 - a0)) * 0.7})`; g.beginPath(); g.arc(r() * W, y, 0.5 + r() * big * 0.7, 0, 7); g.fill(); } };
  const glow = (x, y, R, col) => { const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); };
  const moon = (x, y, R) => { glow(x, y, R * 2.4, 'rgba(255,244,215,0.16)'); g.fillStyle = '#fdf3d8'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.fillStyle = '#e8d6ae'; for (const [dx, dy, rr] of [[-0.3, -0.2, 0.2], [0.25, 0.15, 0.15], [-0.05, 0.35, 0.1], [0.3, -0.35, 0.08]]) { g.beginPath(); g.arc(x + dx * R, y + dy * R, rr * R, 0, 7); g.fill(); } };
  const SKY = {
    dusk() { grad([[0, '#d28a82'], [0.5, '#e8aa8c'], [1, '#f6c9a0']]); g.globalCompositeOperation = 'lighter'; glow(1024, 900, 560, 'rgba(255,205,150,0.35)'); g.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 26; i++) { const y = 250 + r() * 520, x = r() * W, w = 260 + r() * 520; const gr = g.createLinearGradient(0, y - 18, 0, y + 18); gr.addColorStop(0, 'rgba(255,170,150,0)'); gr.addColorStop(0.5, `rgba(255,${150 + (y / 6 | 0) % 90},140,0.5)`); gr.addColorStop(1, 'rgba(255,170,150,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, w, 12 + r() * 14, 0, 0, 7); g.fill(); }
      stars(70, 260, 0.3, 0.7); },
    violet() { grad([[0, '#8d46b0'], [0.5, '#c07dcd'], [1, '#e9a6d6']]); g.globalCompositeOperation = 'lighter'; glow(1024, 900, 600, 'rgba(255,170,220,0.28)'); g.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 20; i++) { const y = 300 + r() * 450, x = r() * W, w = 300 + r() * 560; g.fillStyle = `rgba(${220 + r() * 30 | 0},${120 + r() * 60 | 0},${210},0.28)`; g.beginPath(); g.ellipse(x, y, w, 10 + r() * 18, 0, 0, 7); g.fill(); }
      stars(160, 520, 0.3, 0.8); },
    night() { grad([[0, '#02267a'], [0.5, '#1f4b9f'], [1, '#4f7fd0']]); stars(260, 800, 0.35, 0.9, 1.4); moon(1180, 800, 84); },
    stars() { grad([[0, '#0e0650'], [0.5, '#2c277e'], [1, '#4b3b98']]);
      g.save(); g.translate(1024, 520); g.rotate(-0.45); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) glow((r() - 0.5) * 2300, (r() - 0.5) * 150, 120 + r() * 140, `rgba(${170 + r() * 60 | 0},${150 + r() * 50 | 0},255,0.11)`); g.restore();
      g.globalCompositeOperation = 'source-over'; stars(900, 1000, 0.3, 1.0, 1.6);
      for (const [x, y, L, a] of [[1180, 150, 520, 0.5], [820, 330, 440, 0.45], [1400, 470, 560, 0.5], [640, 90, 380, 0.4], [1010, 600, 480, 0.5]]) { const dx = Math.cos(a) * L, dy = Math.sin(a) * L, gr = g.createLinearGradient(x, y, x - dx, y - dy); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.strokeStyle = gr; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - dx, y - dy); g.stroke(); glow(x, y, 26, 'rgba(255,255,255,0.8)'); } },
    aurora() { if (!BANDS) { grad([[0, '#05264a'], [0.4, '#076459'], [0.8, '#128a6c'], [1, '#2a9c89']]); stars(160, 760, 0.25, 0.6, 1.0); } g.globalCompositeOperation = 'lighter';
      // soft wide ribbons (watercolour-like), periodic in x so they can drift sideways; no stripes
      const TP = Math.PI * 2 / W, rib = [[0.74, 0.085, 1, 0.0, '70,230,150', 0.5], [0.80, 0.07, 2, 1.7, '60,210,215', 0.42], [0.69, 0.06, 3, 3.4, '170,120,240', 0.32], [0.84, 0.05, 2, 5.0, '110,240,170', 0.3]];
      for (const [v0, hh, nn, ph, col, pk] of rib) for (let x = 0; x < W; x += 4) {
        const wv = Math.sin(x * TP * nn + ph), cy = HH * (v0 + 0.03 * wv + 0.015 * Math.sin(x * TP * (nn + 2) + ph * 2)), half = HH * hh * (0.75 + 0.25 * Math.sin(x * TP * (nn + 1) + ph * 1.3)),
          al = pk * (BANDS ? 1 : 0.5) * (0.55 + 0.45 * Math.sin(x * TP * (nn + 0.0) * 1 + ph + 1)) * (0.7 + 0.3 * Math.sin(x * TP * 5 + ph * 3)), gr = g.createLinearGradient(0, cy - half, 0, cy + half);
        gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(0.35, `rgba(${col},${al * 0.55})`); gr.addColorStop(0.55, `rgba(${col},${al})`); gr.addColorStop(1, `rgba(${col},0)`);
        g.fillStyle = gr; g.fillRect(x, cy - half, 4, 2 * half); }
      g.globalCompositeOperation = 'source-over'; },
    default() { grad([[0, '#0d1236'], [0.45, '#2b2a68'], [0.75, '#6a4f8c'], [0.92, '#d98a8a'], [1, '#f2b88a']]); stars(520, 660, 0.35, 0.95, 2.6); moon(1200, 300, 56); },
  };
  const IMG = !BANDS && SKYIMG[SKYN]; if (IMG) { try { g.filter = 'saturate(1.18) contrast(1.1)'; } catch (e) {} g.drawImage(IMG, 0, 0, W, HH); try { g.filter = 'none'; } catch (e) {} } else (SKY[SKYN] || SKY.default)();
  return cv;   // gradient only: the far ranges, moon and stars are drawn per pixel by the sky shader
  // the horizon: a sun/moon halo already above; now far ranges and a sea of cloud, cut like paper layers
  const PAL = { dusk: [['#7a4a78', '#5a3668', '#3a2858'], '#ffd8b0', '#c8708a'], violet: [['#5a3a8a', '#412a70', '#2a1c58'], '#f4bde0', '#8a5aa8'], night: [['#22407e', '#192f64', '#10224a'], '#9ab4e8', '#40589a'], stars: [['#34246a', '#271a58', '#1a1244'], '#a898e0', '#4a3a7a'], aurora: [['#14585e', '#0d444e', '#08323c'], '#86dccb', '#2e7478'] }[SKYN] || [['#34246a', '#271a58', '#1a1244'], '#a898e0', '#4a3a7a'];
  let RIM = null;
  if (IMG) { try { const q = g.getImageData(0, Math.round(880 * SKQ), Math.round(W * SKQ), Math.round(30 * SKQ)).data; let r = 0, gg = 0, b = 0, n = 0; for (let k = 0; k < q.length; k += 16) { r += q[k]; gg += q[k + 1]; b += q[k + 2]; n++; } r /= n; gg /= n; b /= n;
    const mx = (t, tc) => 'rgb(' + [r, gg, b].map((v, c) => Math.round(v * (1 - t) + tc[c] * t)).join(',') + ')', tc = [r * 0.3 + 25, gg * 0.25 + 12, b * 0.4 + 45];
    RIM = 'rgb(' + [r, gg, b].map((v) => Math.min(255, Math.round(v * 1.08 + 8))).join(',') + ')'; } catch (e) {} }   // the far ranges keep their dark bodies; only their ridge catches the colour of the sky right above (like sunlit peaks against a sunset)
  const rr = P2.rng(31 + SKYN.length);
  const puff = (x, y, w, h, lit, shade) => { const n = 5 + (rr() * 4 | 0); for (let k = 0; k < n; k++) { const cx = x + (k / (n - 1) - 0.5) * w, rad = h * (0.5 + rr() * 0.5) * (1 - Math.abs(k / (n - 1) - 0.5) * 0.9); g.fillStyle = shade; g.beginPath(); g.arc(cx, y + rad * 0.18, rad, 0, 7); g.fill(); g.fillStyle = lit; g.beginPath(); g.arc(cx, y - rad * 0.1, rad * 0.86, 0, 7); g.fill(); } };
  if (!IMG) { g.globalAlpha = 0.9; for (let i = 0; i < 5; i++) puff(150 + rr() * 1750, 835 + rr() * 90, 260 + rr() * 300, 34 + rr() * 26, PAL[1], PAL[2]); g.globalAlpha = 1; }
  PAL[0].forEach((col, li) => { const base = 930 + li * 22, amp = 70 - li * 18; g.fillStyle = col; g.beginPath(); g.moveTo(0, 1024); for (let x = 0; x <= W; x += 16) { const pk = Math.max(0, Math.sin(x * 0.004 + li * 2.1)) * amp + Math.abs(Math.sin(x * 0.013 + li)) * amp * 0.45; g.lineTo(x, base - pk); } g.lineTo(W, 1024); g.closePath(); g.fill();
    if (RIM) { const al = [0.95, 0.6, 0.35][li] || 0.3; g.save(); g.lineJoin = 'round'; g.beginPath(); for (let x = 0; x <= W; x += 16) { const pk = Math.max(0, Math.sin(x * 0.004 + li * 2.1)) * amp + Math.abs(Math.sin(x * 0.013 + li)) * amp * 0.45; if (x) g.lineTo(x, base - pk); else g.moveTo(x, base - pk); } g.strokeStyle = RIM; g.globalAlpha = 0.3 * al; g.lineWidth = 20; g.stroke(); g.globalAlpha = al; g.lineWidth = 4; g.stroke(); g.restore(); }
    if (li === 0) { g.fillStyle = 'rgba(255,255,255,.22)'; for (let x = 0; x <= W; x += 16) { const pk = Math.max(0, Math.sin(x * 0.004) * amp) + Math.abs(Math.sin(x * 0.013)) * amp * 0.45; if (pk > amp * 0.8) g.fillRect(x, base - pk, 16, 5); } } });
  g.fillStyle = PAL[1]; g.globalAlpha = 0.85; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(rr() * W, 1000 + rr() * 20, 160 + rr() * 220, 12 + rr() * 10, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
  return cv;
}
const SKY_NAMES = ['dusk', 'violet', 'night', 'stars', 'aurora'], skyPlanes = [];

// The sky is not a mesh in the world: one screen-covering triangle drawn at a far depth. Every pixel turns its view ray into a direction (azimuth, elevation), so any pitch, FOV or view offset is covered, and the moon (a disc of fixed angular size), the stars (angular dots, at least ~1 px) and the three far mountain ranges (a function of azimuth, always on the horizon) cannot be stretched by the screen shape. The painted image only supplies the colour gradient by elevation.
const SKYK = [{ st: 0.12, moon: 0 }, { st: 0.7, moon: 2 }, { st: 1.0, moon: 1 }, { st: 1.6, moon: 0 }, { st: 0.5, moon: 0 }];
const HILLC = [['#7a4a78', '#5a3668', '#3a2858'], ['#5a3a8a', '#412a70', '#2a1c58'], ['#22407e', '#192f64', '#10224a'], ['#34246a', '#271a58', '#1a1244'], ['#14585e', '#0d444e', '#08323c']];
const skyGeo = (() => { const g = new H.THREE.BufferGeometry(); g.setAttribute('position', new H.THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); return g; })();
const SKY_FS = `
uniform sampler2D uSky; uniform mat4 uInvP; uniform mat3 uCamR; uniform float uOp, uPx, uSt, uDr, uN, uF; uniform int uMoon, uBands; uniform vec3 uB0, uB1, uB2;
varying vec2 vNdc;
float h11(float x){ return fract(sin(x*127.1)*43758.5453); }
vec2 h22(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
float zOf(float dz){ return ((uF+uN)/(uF-uN) - 2.*uF*uN/((uF-uN)*dz))*0.5+0.5; }
float elV(float el){ return el>=0. ? 0.092+0.908*clamp(el/18.,0.,1.) : max(0.,0.092+el*0.02); }
vec3 skyCol(float el, float az){ return textureLod(uSky, vec2(0.16+0.03*sin(az*1.7), elV(el)), 6.0).rgb; }
void main(){
  vec4 q = uInvP * vec4(vNdc, 1.0, 1.0); vec3 d = normalize(uCamR * normalize(q.xyz / q.w));
  float el = degrees(asin(clamp(d.y,-1.,1.))), az = atan(d.x,-d.z), fw = max(fwidth(el),1e-4);
  if (uBands == 1) { vec3 acc = vec3(0.); float t = uDr;
    for (int i=0;i<3;i++){ float fi=float(i);
      float ec = 7.+7.5*fi + 5.0*sin(az*(4.0+0.8*fi)+t*(0.25+0.1*fi)+fi*2.0) + 1.8*sin(az*(9.+fi*2.)-t*0.35+fi);
      float dd = el-ec, w = dd<0. ? 1.1+fi*0.3 : 7.+3.5*fi; float I = exp(-(dd/w)*(dd/w)); float rays = 0.95+0.05*sin(az*70.+fi*5.);
      vec3 cc = i==0 ? vec3(.12,.80,.62) : (i==1 ? vec3(.14,.55,.80) : vec3(.42,.38,.85));
      acc += cc*I*rays*(0.78-0.12*fi); acc += cc*smoothstep(ec-9.,ec-0.5,el)*step(el,ec)*0.10; }
    gl_FragColor = vec4(acc*0.8*uOp, 1.); gl_FragDepth = zOf(380.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return; }
  vec3 col = skyCol(el, az);
  if (el > 1.5 && uSt > 0.) {
    float cs=1.3, ci=floor(el/cs), elc=(ci+.5)*cs, azs=radians(cs)/max(0.25,cos(radians(elc))), cj=floor(az/azs);
    vec2 hh=h22(vec2(cj,ci)); float on=step(0.72,h11(cj*7.3+ci*1.7));
    vec2 sp2=vec2((cj+.15+.7*hh.x)*azs,(ci+.15+.7*hh.y)*cs), dd=vec2((az-sp2.x)*cos(radians(el)),radians(el-sp2.y));
    float rad=max(0.7/uPx,0.0009*(0.6+hh.x)), s=exp(-dot(dd,dd)/(rad*rad))*on*(0.35+0.65*hh.y);
    float lm=dot(col,vec3(.2126,.7152,.0722)); col += vec3(.92,.94,1.)*s*smoothstep(0.30,0.04,lm)*uSt*1.6;
  }
  if (uMoon > 0) {
    float mAz=(uMoon==1)?0.07:-0.12, mEl=(uMoon==1)?20.:16., R=radians(uMoon==1?1.5:1.2);
    vec2 m=vec2((az-mAz)*cos(radians(el)), radians(el-mEl)); float a=length(m);
    float disc=smoothstep(R,R-1.0/uPx,a);
    if (uMoon==2) { vec2 m2=m-vec2(R*0.55,R*0.1); disc*=smoothstep(R*0.98,R*0.98+1.2/uPx,length(m2)); }
    col += vec3(1.,.93,.75)*(exp(-a/(R*5.))*0.22+exp(-a/(R*1.6))*0.12) + vec3(1.,.96,.82)*disc;
  }
  float skyZ = 380.;
  for (int i=0;i<3;i++){ float fi=float(i);
    float top=((3.2-0.9*fi)+(4.0-1.0*fi)*(max(0.,sin(az*11.0+fi*2.1))+0.45*abs(sin(az*29.0+fi))))*0.5;
    if (el < top+2.) { vec3 body = i==0?uB0:(i==1?uB1:uB2); vec3 rim=skyCol(top+0.6,az)*1.08+0.03; float t=clamp((top-el)/(fw*7.),0.,1.);
      col = mix(col, mix(rim,body,smoothstep(0.,1.,t)), smoothstep(top,top-fw*1.2,el)); if (el < top-fw*0.6) skyZ = 300. - 30.*fi; }
  }
  if (el < 0.) { col = mix(col, uB2, smoothstep(0.,-fw*1.2,el)); skyZ = 240.; }
  gl_FragColor = vec4(col, uOp); gl_FragDepth = zOf(skyZ);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function skyMesh(tex, i, bands) {
  const T = H.THREE, kk = SKYK[i], hc = HILLC[i].map((h) => new T.Color(h));
  const mat = new T.ShaderMaterial({ transparent: bands || i > 0, depthWrite: !bands && i === 0, depthTest: true, blending: bands ? T.AdditiveBlending : T.NormalBlending, fog: false,
    uniforms: { uSky: { value: tex }, uInvP: { value: new T.Matrix4() }, uCamR: { value: new T.Matrix3() }, uOp: { value: 1 }, uPx: { value: 800 }, uZ: { value: 0.98 }, uN: { value: 5 }, uF: { value: 1000 }, uSt: { value: kk.st }, uDr: { value: 0 }, uMoon: { value: kk.moon }, uBands: { value: bands ? 1 : 0 }, uB0: { value: hc[0] }, uB1: { value: hc[1] }, uB2: { value: hc[2] } },
    vertexShader: 'uniform float uZ; varying vec2 vNdc; void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, uZ, 1.0); }', fragmentShader: SKY_FS });
  mat.opacity = bands || i > 0 ? 0 : 1;
  const m = new T.Mesh(skyGeo, mat); m.frustumCulled = false;
  m.onBeforeRender = (r, sc, cam) => { const u = mat.uniforms, n = cam.near, f = cam.far, rt = r.getRenderTarget(), hpx = rt ? rt.height : r.domElement.height;
    u.uInvP.value.copy(cam.projectionMatrixInverse); u.uCamR.value.setFromMatrix4(cam.matrixWorld); u.uOp.value = mat.opacity; u.uPx.value = hpx / 2 * cam.projectionMatrix.elements[5]; u.uDr.value = (m.userData.drift || 0);
    u.uN.value = n; u.uF.value = f; u.uZ.value = (f + n) / (f - n) - 2 * f * n / ((f - n) * 380); };
  return m;
}
function ensureSky(i) {
  if (skyPlanes[i]) return skyPlanes[i];
  const T = H.THREE, tex = new T.CanvasTexture(skyCanvas(SKY_NAMES[i])); tex.colorSpace = T.SRGBColorSpace;
  const m = skyMesh(tex, i, false); m.visible = i === 0; m.renderOrder = -10 + i; H.scene.add(m); return (skyPlanes[i] = m);
}
ensureSky(0);
let AUR = null;   // flowing aurora ribbons (additive, over the sky), alive during the free-viewing finale
function ensureAur() { if (AUR) return AUR; const T = H.THREE, tex = new T.CanvasTexture(skyCanvas('auroraBands')); tex.colorSpace = T.SRGBColorSpace; tex.wrapS = T.RepeatWrapping;
  const m = skyMesh(tex, 4, true); m.renderOrder = -9; m.visible = false; H.scene.add(m); return (AUR = m); }
let aurOn = false;
H.onStep((t, dt) => { if (!AUR) return; const goal = aurOn ? 0.8 + 0.1 * Math.sin(t * 0.7) : 0; AUR.material.opacity += (goal - AUR.material.opacity) * Math.min(1, dt * 1.2); AUR.visible = AUR.material.opacity > 0.01;
  if (AUR.visible) { AUR.userData.drift = t; } });
{ const T = H.THREE, fg = new T.Mesh(new T.PlaneGeometry(2000, 800), new T.MeshBasicMaterial({ color: 0x343c6a, fog: false })); window.__fgMat = fg.material; fg.rotation.x = -Math.PI / 2; fg.position.set(0, -0.6, -330); H.scene.add(fg); }
const FGC = ['#6a4660', '#4a3470', '#2a3a74', '#2a2460', '#1a3a4c'].map((c) => new H.THREE.Color(c));
function skyMix(a, b, k) {
  for (let i = 0; i < 5; i++) { const m = i === a || i === b ? ensureSky(i) : skyPlanes[i]; if (!m) continue;
    if (i === a && i === b) { m.visible = true; if (i) m.material.opacity = 1; }
    else if (i === a) { m.visible = true; if (i) m.material.opacity = 1; }
    else if (i === b) { m.visible = true; m.material.opacity = i ? k : 1; }
    else if (i) m.visible = false; }
  if (a !== 0 && b !== 0 && skyPlanes[0]) skyPlanes[0].visible = true;
}

// ---- printed ground: snow washes, a cobbled lane to the plaza, the plaza's circle, sparkle drifts -------------
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, band, ribbon, drifts }) => {
  washes([C.snow, C.snow, '#dfe5f0', C.snow, '#e8ebf3']);
  torn(band(laneX, (z) => 2.4 + Math.sin(z * 0.3) * 0.25), C.lane, 'rgba(255,255,255,0.5)');
  for (let k = 0; k < 1400; k++) {                        // cobbles, half under snow
    const z = -60 + r() * 100, x = laneX(z) + (r() - 0.5) * 4.0, s = (0.22 + r() * 0.14) * ppu;
    g.fillStyle = P2.rgba(r() < 0.5 ? C.cobble : P2.shade(C.cobble, -0.12), 0.55);
    g.beginPath(); g.ellipse(X(x), Z(z), s * 1.25, s * 0.85, r() * 3, 0, 7); g.fill();
  }
  ribbon(laneX, 1.0, 'rgba(250,250,255,0.45)', undefined, undefined, 0.4);   // a trodden snow line down the middle
  const ring = (rad, k = 60) => Array.from({ length: k }, (_, i) => { const a = i / k * 6.283, w = 1 + 0.03 * Math.sin(a * 5); return [PLAZA.x + Math.cos(a) * rad * w, PLAZA.z + Math.sin(a) * rad * 0.82 * w]; });
  torn(ring(9.5), C.lane, 'rgba(255,255,255,0.5)');
  for (let k = 0; k < 900; k++) { const a = r() * 6.283, rr = Math.sqrt(r()) * 9, x = PLAZA.x + Math.cos(a) * rr, z = PLAZA.z + Math.sin(a) * rr * 0.82, s = (0.2 + r() * 0.12) * ppu;
    g.fillStyle = P2.rgba(r() < 0.5 ? C.cobble : P2.shade(C.cobble, -0.1), 0.5); g.beginPath(); g.ellipse(X(x), Z(z), s * 1.2, s * 0.85, a, 0, 7); g.fill(); }
  torn(ring(3.2, 40), '#f3f5fa');                         // the tree's snow mound
  drifts((x, y) => { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.8)' : P2.rgba(C.snowShade, 0.55); g.beginPath(); g.arc(x, y, 1 + r() * 1.8, 0, 7); g.fill(); });
});

// ---- prints ------------------------------------------------------------------------------------------------------
// a thick snow cap laid over the top of a print: scalloped drip edge and a few icicles under it
function snowCap(P, y0, { drip = 0.06, icicles = true, color = '#f5f7fc' } = {}) {
  const { box, r } = P, n = Math.max(4, Math.round(box.w / (box.h * 0.12)));
  P.layer((g) => {
    g.beginPath(); g.moveTo(box.x0 - 1, box.y1 + 1); g.lineTo(box.x0 - 1, y0);
    const sw = (box.w + 2) / n;
    for (let i = 0; i < n; i++) { const xa = box.x0 - 1 + i * sw; g.quadraticCurveTo(xa + sw / 2, y0 - box.h * drip * (0.7 + r() * 0.8), xa + sw, y0); }
    g.lineTo(box.x1 + 1, box.y1 + 1); g.closePath(); g.fill();
  }, color, { rim: 0.9, lip: 1, shadow: 1.2, shadowColor: 'rgba(40,50,110,0.45)' });
  if (icicles) P.layer((g) => { for (let i = 0; i < n * 1.5; i++) { const x = box.x0 + r() * box.w, l = box.h * (0.04 + r() * 0.07); g.beginPath(); g.moveTo(x - box.w * 0.008, y0 - box.h * 0.01); g.lineTo(x + box.w * 0.008, y0 - box.h * 0.01); g.lineTo(x, y0 - l); g.closePath(); g.fill(); } }, '#dfe8f6', { lip: 0.6, shadow: 0.5, shadowColor: 'rgba(40,50,110,0.35)' });
}
function windowPane(P, x, y, w, h, { arch = false } = {}) {
  P.layer((g) => { D.rect(g, x - w / 2 - w * 0.12, y - h / 2 - h * 0.1, w * 1.24, h * 1.2, w * 0.08); }, C.timber, { lip: 0.6 });
  const pane = (g) => { if (arch) { g.beginPath(); g.moveTo(x - w / 2, y - h / 2); g.lineTo(x - w / 2, y + h * 0.2); g.quadraticCurveTo(x, y + h * 0.75, x + w / 2, y + h * 0.2); g.lineTo(x + w / 2, y - h / 2); g.closePath(); g.fill(); } else D.rect(g, x - w / 2, y - h / 2, w, h); };
  P.layer(pane, C.window, { lip: 0.3, shadow: 0.6 });
  P.draw((g) => { g.fillStyle = 'rgba(255,240,200,0.9)'; D.ell(g, x - w * 0.12, y + h * 0.08, w * 0.22, h * 0.2); g.fillStyle = C.timber; g.fillRect(x - w * 0.04, y - h / 2, w * 0.08, h); g.fillRect(x - w / 2, y - h * 0.03, w, h * 0.06); });
  P.glow((g) => { pane(g); });
  P.layer((g) => D.rect(g, x - w / 2 - w * 0.18, y - h / 2 - h * 0.2, w * 1.36, h * 0.14, h * 0.04), '#f5f7fc', { rim: 0.6, shadowColor: 'rgba(40,50,110,0.4)' });   // snow on the sill
}
function paintFront({ wall, wallH, windows = 2, timber = true, wreath = true }) {
  return (P) => {
    const { box, r } = P, cx = (box.x0 + box.x1) / 2;
    P.gradient(P2.shade(wall, 0.06), P2.shade(wall, -0.1), 0.4); P.felt(0.7);
    if (timber) P.layer((g) => {                          // half-timber frame
      const t = box.w * 0.035; g.fillRect(box.x0, wallH * 0.48, box.w, t); g.fillRect(box.x0, wallH - t, box.w, t);
      for (const u of [0.04, 0.33, 0.67, 0.96]) g.fillRect(box.x0 + box.w * u - t / 2, 0, t, wallH);
      g.save(); g.lineWidth = t; g.strokeStyle = C.timber; g.beginPath(); g.moveTo(box.x0 + box.w * 0.04, wallH * 0.5); g.lineTo(box.x0 + box.w * 0.33, wallH * 0.97); g.moveTo(box.x0 + box.w * 0.96, wallH * 0.5); g.lineTo(box.x0 + box.w * 0.67, wallH * 0.97); g.stroke(); g.restore();
    }, C.timber, { lip: 0.7 });
    if (box.y1 > wallH + 0.01) {                          // gable triangle: a round window and timber
      windowPane(P, cx, wallH + (box.y1 - wallH) * 0.42, box.w * 0.14, box.w * 0.16, { arch: true });
    }
    const ww = box.w * 0.16, wh = wallH * 0.24;
    const xs = windows === 1 ? [cx - box.w * 0.24] : [box.x0 + box.w * 0.2, box.x1 - box.w * 0.2];
    for (const x of xs) windowPane(P, x, wallH * 0.74, ww, wh);
    const dw = box.w * 0.19, dh = wallH * 0.4, dx = windows === 1 ? cx + box.w * 0.16 : cx;
    P.layer((g) => { g.beginPath(); g.moveTo(dx - dw / 2, 0); g.lineTo(dx - dw / 2, dh * 0.8); g.quadraticCurveTo(dx, dh * 1.12, dx + dw / 2, dh * 0.8); g.lineTo(dx + dw / 2, 0); g.closePath(); g.fill(); }, C.door, { lip: 0.8 });
    P.draw((g) => { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(dx - dw * 0.02, 0, dw * 0.04, dh * 0.85); g.fillStyle = C.gold; D.ell(g, dx + dw * 0.3, dh * 0.42, dw * 0.05, dw * 0.05); });
    if (windows === 2) for (const x of xs) windowPane(P, x, wallH * 0.3, ww, wh * 0.9);
    else windowPane(P, xs[0], wallH * 0.3, ww * 1.3, wh * 0.9);
    if (wreath) {                                         // a wreath on the door with a red bow
      const wy = dh * 0.72, wr = dw * 0.3;
      P.layer((g) => { g.beginPath(); g.arc(dx, wy, wr, 0, 7); g.arc(dx, wy, wr * 0.55, 0, 7, true); g.fill(); }, C.wreath, { lip: 0.8 });
      P.layer((g) => { for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; D.ell(g, dx + Math.cos(a) * wr * 0.78, wy + Math.sin(a) * wr * 0.78, wr * 0.12, wr * 0.12); } }, C.red, { lip: 0.6 });
      P.layer((g) => { D.poly(g, [[dx, wy - wr * 0.7], [dx - wr * 0.5, wy - wr * 1.0], [dx - wr * 0.45, wy - wr * 0.45]]); D.poly(g, [[dx, wy - wr * 0.7], [dx + wr * 0.5, wy - wr * 1.0], [dx + wr * 0.45, wy - wr * 0.45]]); }, C.bow, { lip: 0.6 });
    }
    // a garland of warm bulbs under the eave
    const gy = wallH * 0.98;
    P.draw((g) => { g.strokeStyle = '#2a2a2a'; g.lineWidth = box.w * 0.008; g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, x = box.x0 + box.w * u, y = gy - Math.abs(Math.sin(u * Math.PI * 3)) * wallH * 0.06; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); });
    const bulbs = []; for (let i = 0; i <= 18; i++) { const u = (i + 0.5) / 19, x = box.x0 + box.w * u; bulbs.push([x, gy - Math.abs(Math.sin(u * Math.PI * 3)) * wallH * 0.06 - box.w * 0.012]); }
    const cols = ['#ffd27a', '#ff9a6a', '#fff0c0', '#9fd0ff', '#ffb0c8'];
    bulbs.forEach(([x, y], i) => P.draw((g) => { g.fillStyle = cols[i % cols.length]; D.ell(g, x, y, box.w * 0.012, box.w * 0.016); }));
    P.glow((g) => { for (const [x, y] of bulbs) D.ell(g, x, y, box.w * 0.014, box.w * 0.018); });
    P.innerShade(P2.shade(wall, -0.6), { alpha: 0.28, blurPx: 10 });
  };
}
function paintSide(wall) {
  return (P) => { const { box } = P; P.gradient(P2.shade(wall, 0.02), P2.shade(wall, -0.14), 0.4); P.felt(0.7);
    windowPane(P, (box.x0 + box.x1) / 2, Math.min(box.h * 0.55, 2.2), box.w * 0.16, box.h * 0.18);
    P.innerShade(P2.shade(wall, -0.6), { alpha: 0.3, blurPx: 10 }); };
}
function paintRoofSnow(roof) {
  return (P) => { const { box, r } = P;
    P.gradient(P2.shade(roof, 0.05), P2.shade(roof, -0.12), 0); P.felt(0.6);
    P.marks('scallop', { color: P2.shade(roof, -0.3), alpha: 0.5, size: 0.08 });
    snowCap(P, box.y0 + box.h * 0.2, { drip: 0.07 });
    P.draw((g) => { for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(190,200,230,0.35)'; D.ell(g, box.x0 + r() * box.w, box.y0 + box.h * (0.3 + r() * 0.65), box.w * 0.02, box.h * 0.006); } });
  };
}
function house(x, z, yaw, o) {
  const dims = { w: 4.8, d: 4, wallH: 3.6, roofH: 2.8, overhang: 0.35, ...o };
  const node = boxFold({ ...dims, paper: H.paper, seed: Math.floor(x * 13 + z * 7 + 100), print: H.cardOpts(x, z), paints: {
    front: paintFront({ wall: o.wall, wallH: dims.wallH, windows: o.windows ?? 2, wreath: o.wreath ?? true }),
    gable: paintSide(o.wall), roof: paintRoofSnow(o.roof) } });
  // chimney with a snow cap, riding the ridge
  const cw = dims.w * 0.14, chH = dims.roofH * 0.7;
  const [cpts, cpaint] = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#8a4a38'); D.rect(g, -0.5, 0, 1, 1.6); g.fillStyle = ink('#5a2e24'); D.rect(g, -0.6, 1.45, 1.2, 0.25); g.fillStyle = ink('#f5f7fc'); D.ell(g, 0, 1.72, 0.66, 0.18); }, { w: 1.4, h: 1.95, name: 'chimney' });
  const ch = H.popup(cpts.map(([px, py]) => [px * cw, py * cw]), cpaint, { parent: node.userData.ridge || node, x: -dims.w * 0.24, z: 0, y: -dims.roofH * 0.2, noShadowCheck: true });
  const h = popup(null, null, { node, height: dims.wallH + dims.roofH, x, z, yaw, solid: Math.min(dims.w, dims.d) * 0.7 });
  lit(h.group, x, z);
  LIFE.chimneys.push({ object: ch.group || node, offset: [0, cw * 2, 0] });
  return h;
}
const LIFE = { chimneys: [] };

// Christmas tree print: tiers, snow on every tier edge, baubles, a gold garland, warm bulbs that glow, a star
const treeOutline = (w, h) => { const p = [[w * 0.07, 0], [w * 0.07, h * 0.1]]; const tiers = 6;
  for (let i = 0; i < tiers; i++) { const t0 = i / tiers, hw = (w / 2) * (1 - t0 * 0.82), yb = h * (0.1 + t0 * 0.78); p.push([hw, yb], [hw * 0.55, yb + h * 0.06]); }
  p.push([w * 0.05, h * 0.95], [0, h], [-w * 0.05, h * 0.95]);
  for (let i = tiers - 1; i >= 0; i--) { const t0 = i / tiers, hw = (w / 2) * (1 - t0 * 0.82), yb = h * (0.1 + t0 * 0.78); p.push([-hw * 0.55, yb + h * 0.06], [-hw, yb]); }
  p.push([-w * 0.07, h * 0.1], [-w * 0.07, 0]); return p; };
function paintXmasTree(fin = false) {
  return (P) => { const { box, r } = P, w = box.w, h = box.h, tiers = 6;
    P.fill(C.pineDark); P.felt(0.7);
    P.layer((g) => g.fillRect(-w * 0.07, 0, w * 0.14, h * 0.14), C.trunk, { lip: 0.6 });
    for (let i = 0; i < tiers; i++) {
      const t0 = i / tiers, hw = (w / 2) * (1 - t0 * 0.82), yb = h * (0.1 + t0 * 0.78), top = h * (0.1 + (i + 1.6) / tiers * 0.78);
      const tier = (g) => { g.beginPath(); g.moveTo(-hw, yb); const n = 5 + (tiers - i); for (let k = 0; k < n; k++) { const xa = -hw + k * (2 * hw / n); g.quadraticCurveTo(xa + hw / n, yb - h * 0.025, xa + 2 * hw / n, yb); } g.lineTo(0, Math.min(top, h)); g.closePath(); g.fill(); };
      P.layer(tier, i % 2 ? C.pine : C.pineB, { rim: 0.8, lip: 0.7 });
      P.layer((g) => { g.beginPath(); g.moveTo(-hw * 0.98, yb + h * 0.004); const n = 6 + (tiers - i); for (let k = 0; k < n; k++) { const xa = -hw * 0.98 + k * (1.96 * hw / n); g.quadraticCurveTo(xa + hw * 0.98 / n, yb - h * 0.03, xa + 1.96 * hw / n, yb + h * 0.004); } g.lineTo(hw * 0.7, yb + h * 0.035); g.quadraticCurveTo(0, yb + h * 0.055, -hw * 0.7, yb + h * 0.035); g.closePath(); g.fill(); }, '#f3f6fb', { rim: 0.7, shadowColor: 'rgba(30,40,90,0.45)' });
    }
    // gold garland swags
    P.draw((g) => { g.strokeStyle = C.gold; g.lineWidth = w * 0.012; for (let i = 0; i < 5; i++) { const t0 = (i + 0.55) / tiers, hw = (w / 2) * (1 - t0 * 0.82) * 0.85, y = h * (0.1 + t0 * 0.78); g.beginPath(); g.moveTo(-hw, y + h * 0.03); g.quadraticCurveTo(0, y - h * 0.02, hw, y + h * 0.05); g.stroke(); } });
    // baubles: red, gold, blue, big enough to count
    const balls = []; for (let i = 0; i < 26; i++) { const t0 = 0.05 + r() * 0.8, hw = (w / 2) * (1 - t0 * 0.82) * 0.78; balls.push([(r() * 2 - 1) * hw, h * (0.12 + t0 * 0.78), [C.red, C.gold, C.blue, C.red][i % 4]]); }
    for (const col of [C.red, C.gold, C.blue]) P.layer((g) => { for (const [x, y, c] of balls) if (c === col) D.ell(g, x, y, w * 0.032, w * 0.032); }, col, { lip: 1, shadow: 1 });
    P.draw((g) => { g.fillStyle = 'rgba(255,255,255,0.55)'; for (const [x, y] of balls) D.ell(g, x - w * 0.01, y + w * 0.01, w * 0.009, w * 0.009); });
    // warm bulbs (they glow)
    const bulbs = []; for (let i = 0; i < 70; i++) { const t0 = 0.03 + r() * 0.86, hw = (w / 2) * (1 - t0 * 0.82) * 0.85; bulbs.push([(r() * 2 - 1) * hw, h * (0.11 + t0 * 0.78)]); }
    P.draw((g) => { for (const [x, y] of bulbs) { g.fillStyle = '#fff1c4'; D.ell(g, x, y, w * 0.011, w * 0.011); } });
    P.glow((g) => { for (const [x, y] of bulbs) D.ell(g, x, y, w * 0.014, w * 0.014); });
    if (fin) {
      // a spiral of lights from the foot to the top, three colours, each glowing
      const sp = []; for (let i = 0; i <= 150; i++) { const t0 = 0.04 + i / 150 * 0.86, hw = (w / 2) * (1 - t0 * 0.82) * 0.9; sp.push([Math.sin(i / 150 * Math.PI * 11) * hw, h * (0.1 + t0 * 0.78), ['#ffe9a8', '#ff8f8f', '#9fd8ff'][i % 3]]); }
      P.draw((g) => { for (const [x, y, c] of sp) { g.fillStyle = c; D.ell(g, x, y, w * 0.014, w * 0.014); } });
      P.glow((g) => { for (const [x, y] of sp) D.ell(g, x, y, w * 0.02, w * 0.02); });
      // candy canes hung on the boughs
      for (let i = 0; i < 11; i++) { const t0 = 0.12 + r() * 0.7, hw = (w / 2) * (1 - t0 * 0.82) * 0.7, x = (r() * 2 - 1) * hw, y = h * (0.1 + t0 * 0.78), L = w * 0.05;
        const cane = (g) => { g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - L); g.arc(x + L * 0.28, y - L, L * 0.28, Math.PI, 0); g.stroke(); };
        P.layer((g) => { g.strokeStyle = '#f7f3ea'; g.lineWidth = w * 0.014; cane(g); }, '#f7f3ea', { lip: 0.8, shadow: 0.8, shadowColor: 'rgba(20,30,60,0.4)' });
        P.draw((g) => { g.strokeStyle = '#d23a40'; g.lineWidth = w * 0.014; g.setLineDash([w * 0.006, w * 0.007]); cane(g); g.setLineDash([]); }); }
      // golden bells
      for (let i = 0; i < 9; i++) { const t0 = 0.1 + r() * 0.75, hw = (w / 2) * (1 - t0 * 0.82) * 0.65, x = (r() * 2 - 1) * hw, y = h * (0.1 + t0 * 0.78), b = w * 0.026;
        P.layer((g) => { g.beginPath(); g.moveTo(x - b, y - b * 1.5); g.quadraticCurveTo(x - b * 1.1, y - b * 0.3, x - b * 1.35, y - b * 1.7); g.lineTo(x + b * 1.35, y - b * 1.7); g.quadraticCurveTo(x + b * 1.1, y - b * 0.3, x + b, y - b * 1.5); g.closePath(); g.fill(); D.ell(g, x, y - b * 1.8, b * 1.35, b * 0.4); }, C.gold, { lip: 1, shadow: 0.9 });
        P.draw((g) => { g.fillStyle = '#7a5520'; D.ell(g, x, y - b * 1.8, b * 0.28, b * 0.28); g.fillStyle = '#fff1c4'; D.ell(g, x - b * 0.3, y - b * 0.7, b * 0.2, b * 0.4); }); }
    }
    // the star
    const star = (g, R) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? R * 0.382 : R; g.lineTo(Math.cos(a) * rr, h * 0.945 + Math.sin(a) * rr); } g.closePath(); g.fill(); };
    P.glow((g) => star(g, w * (fin ? 0.13 : 0.09)));
    P.innerShade('#0e1e1a', { alpha: 0.3, blurPx: 12 });
  };
}
function paintPineSnow(dark) {
  return (P) => { const { box, r } = P, w = box.w, h = box.h, tiers = 4;
    P.fill(dark ? C.pineDark : P2.shade(C.pine, -0.15)); P.felt(0.7);
    P.layer((g) => g.fillRect(-w * 0.06, 0, w * 0.12, h * 0.15), C.trunk, { lip: 0.5 });
    for (let i = 0; i < tiers; i++) { const t0 = i / tiers, hw = (w / 2) * (1 - t0 * 0.75), yb = h * (0.12 + t0 * 0.72), top = Math.min(h, h * (0.12 + (i + 1.7) / tiers * 0.72));
      P.layer((g) => { g.beginPath(); g.moveTo(-hw, yb); g.lineTo(0, top); g.lineTo(hw, yb); g.closePath(); g.fill(); }, i % 2 ? C.pine : C.pineB, { rim: 0.7, lip: 0.7 });
      P.layer((g) => { g.beginPath(); g.moveTo(-hw * 0.96, yb + h * 0.005); const n = 4; for (let k = 0; k < n; k++) { const xa = -hw * 0.96 + k * (1.92 * hw / n); g.quadraticCurveTo(xa + hw * 0.96 / n, yb - h * 0.035, xa + 1.92 * hw / n, yb + h * 0.005); } g.lineTo(hw * 0.5, yb + h * 0.06); g.lineTo(0, yb + h * 0.03 + (top - yb) * 0.35); g.lineTo(-hw * 0.5, yb + h * 0.06); g.closePath(); g.fill(); }, '#f3f6fb', { rim: 0.6, shadowColor: 'rgba(30,40,90,0.45)' });
    }
    P.innerShade('#0e1e1a', { alpha: 0.3, blurPx: 10 });
  };
}
const pineOutline = (w, h) => { const p = [[w * 0.06, 0], [w * 0.06, h * 0.12]]; for (let i = 0; i < 4; i++) { const t0 = i / 4, hw = (w / 2) * (1 - t0 * 0.75), yb = h * (0.12 + t0 * 0.72); p.push([hw, yb], [hw * 0.45, yb + h * 0.08]); } p.push([0, h]); for (let i = 3; i >= 0; i--) { const t0 = i / 4, hw = (w / 2) * (1 - t0 * 0.75), yb = h * (0.12 + t0 * 0.72); p.push([-hw * 0.45, yb + h * 0.08], [-hw, yb]); } p.push([-w * 0.06, h * 0.12], [-w * 0.06, 0]); return p; };

// small pieces drawn as layered collages (every fill = one cut layer)
const K = {
  lamp: () => { const [pts, paint] = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#2c2a34'); D.rect(g, -0.06, 0, 0.12, 2.6); D.rect(g, -0.22, 0, 0.44, 0.16, 0.04); D.rect(g, -0.26, 2.5, 0.52, 0.1); D.poly(g, [[-0.3, 3.12], [0, 3.42], [0.3, 3.12]]);
    g.fillStyle = ink('#ffd98a'); D.rect(g, -0.2, 2.6, 0.4, 0.56, 0.04); g.fillStyle = ink('#2c2a34'); D.rect(g, -0.025, 2.6, 0.05, 0.56); g.fillStyle = ink('#f5f7fc'); D.ell(g, 0, 3.4, 0.24, 0.07);
    g.fillStyle = ink('#2f5b3a'); D.ell(g, 0, 2.4, 0.3, 0.1); g.fillStyle = ink(C.red); D.ell(g, 0.12, 2.36, 0.06, 0.06); }, { w: 0.8, h: 3.5, name: 'lamp' }); return [pts, (P) => { paint(P); P.glow((g) => { D.rect(g, -0.2, 2.6, 0.4, 0.56, 0.04); }); }]; },
  snowman: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#f6f7fb'); D.ell(g, 0, 0.5, 0.55, 0.5); D.ell(g, 0, 1.25, 0.4, 0.37); D.ell(g, 0, 1.85, 0.28, 0.27);
    g.fillStyle = ink(C.red); D.rect(g, -0.32, 1.52, 0.64, 0.13, 0.05); D.rect(g, 0.12, 1.2, 0.12, 0.38, 0.04);
    g.fillStyle = ink('#24222c'); D.rect(g, -0.3, 2.06, 0.6, 0.08); D.rect(g, -0.2, 2.1, 0.4, 0.38, 0.03); g.fillStyle = ink(C.red, 'print'); g.fillRect(-0.2, 2.14, 0.4, 0.07);
    g.fillStyle = ink('#e8823a'); D.poly(g, [[0.02, 1.87], [0.3, 1.82], [0.02, 1.8]]);
    g.fillStyle = ink('#24222c', 'print'); D.ell(g, -0.09, 1.93, 0.035, 0.035); D.ell(g, 0.1, 1.93, 0.035, 0.035); D.ell(g, 0, 1.3, 0.04, 0.04); D.ell(g, 0, 1.12, 0.04, 0.04);
    g.fillStyle = ink('#6a4a2a'); D.poly(g, [[-0.35, 1.3], [-0.85, 1.6], [-0.82, 1.65], [-0.33, 1.38]]); D.poly(g, [[0.35, 1.3], [0.85, 1.62], [0.82, 1.67], [0.33, 1.38]]); }, { w: 1.8, h: 2.5, name: 'snowman' }),
  stall: (stripe) => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#7a4a30'); D.rect(g, -1.5, 0, 0.14, 2.4); D.rect(g, 1.36, 0, 0.14, 2.4); D.rect(g, -1.5, 0, 3, 1.05, 0.05);
    g.fillStyle = ink('#ffd98a'); D.rect(g, -1.3, 1.1, 2.6, 1.15);
    g.fillStyle = ink('#f3e6cc'); D.poly(g, [[-1.75, 2.3], [1.75, 2.3], [1.55, 3.0], [-1.55, 3.0]]);
    g.fillStyle = ink(stripe); for (let i = 0; i < 7; i++) D.poly(g, [[-1.75 + i * 0.5, 2.3], [-1.5 + i * 0.5, 2.3], [-1.31 + i * 0.46, 3.0], [-1.55 + i * 0.46, 3.0]]);
    g.fillStyle = ink('#f3e6cc'); for (let i = 0; i < 7; i++) D.ell(g, -1.5 + i * 0.5, 2.3, 0.25, 0.14);
    g.fillStyle = ink('#f5f7fc'); D.rect(g, -1.6, 2.95, 3.2, 0.18, 0.08);
    g.fillStyle = ink(C.red); D.ell(g, -0.8, 1.3, 0.2, 0.2); g.fillStyle = ink(C.gold); D.ell(g, -0.3, 1.25, 0.16, 0.16); g.fillStyle = ink('#3d6e56'); D.poly(g, [[0.3, 1.1], [0.55, 1.8], [0.8, 1.1]]); g.fillStyle = ink(C.blue); D.rect(g, 0.9, 1.1, 0.35, 0.35, 0.03);
    g.fillStyle = ink('#c9a06a'); D.rect(g, -1.4, 0.15, 2.8, 0.15); D.rect(g, -1.4, 0.5, 2.8, 0.15); }, { w: 3.7, h: 3.2, name: 'stall' }),
  person: (coat, hat, scarf) => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#2a2430'); D.rect(g, -0.16, 0, 0.13, 0.5, 0.04); D.rect(g, 0.03, 0, 0.13, 0.5, 0.04);
    g.fillStyle = ink(coat); D.poly(g, [[-0.32, 0.42], [0.32, 0.42], [0.22, 1.25], [-0.22, 1.25]]); D.rect(g, -0.4, 0.7, 0.14, 0.5, 0.06); D.rect(g, 0.26, 0.7, 0.14, 0.5, 0.06);
    g.fillStyle = ink('#f1cfb0'); D.ell(g, 0, 1.45, 0.2, 0.21); g.fillStyle = ink(scarf); D.rect(g, -0.24, 1.18, 0.48, 0.13, 0.05); D.rect(g, 0.08, 0.92, 0.1, 0.3, 0.03);
    g.fillStyle = ink(hat); D.ell(g, 0, 1.6, 0.22, 0.14); D.rect(g, -0.23, 1.5, 0.46, 0.08, 0.03); g.fillStyle = ink('#f6f2ea'); D.ell(g, 0.02, 1.76, 0.07, 0.07);
    g.fillStyle = ink('#2a1a14', 'print'); D.ell(g, -0.07, 1.45, 0.022, 0.022); D.ell(g, 0.07, 1.45, 0.022, 0.022); g.fillStyle = ink('#e88a8a', 'print'); D.ell(g, -0.12, 1.39, 0.035, 0.022); D.ell(g, 0.12, 1.39, 0.035, 0.022); }, { w: 0.9, h: 1.85, name: 'person' }),
  cat: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#d98a3e'); D.ell(g, 0, 0.32, 0.3, 0.32); D.ell(g, 0, 0.78, 0.22, 0.2); D.poly(g, [[-0.2, 0.86], [-0.14, 1.08], [-0.04, 0.94]]); D.poly(g, [[0.2, 0.86], [0.14, 1.08], [0.04, 0.94]]); D.ell(g, 0.36, 0.12, 0.2, 0.07, 0.3);
    g.fillStyle = ink('#f6ead2'); D.ell(g, 0, 0.3, 0.15, 0.2); g.fillStyle = ink('#a8602a', 'print'); g.fillRect(-0.25, 0.45, 0.12, 0.04); g.fillRect(-0.27, 0.35, 0.12, 0.04); g.fillStyle = ink('#2a1a14', 'print'); D.ell(g, -0.08, 0.8, 0.03, 0.035); D.ell(g, 0.08, 0.8, 0.03, 0.035);
    g.fillStyle = ink(C.red); D.rect(g, -0.17, 0.6, 0.34, 0.07, 0.03); }, { w: 1.3, h: 1.2, name: 'cat' }),
  dog: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#c9925a'); D.ell(g, 0, 0.5, 0.55, 0.28); D.rect(g, -0.45, 0, 0.13, 0.4, 0.04); D.rect(g, 0.32, 0, 0.13, 0.4, 0.04); D.ell(g, 0.58, 0.82, 0.24, 0.22); D.ell(g, -0.6, 0.62, 0.2, 0.06, -0.6);
    g.fillStyle = ink('#7a4a2a'); D.ell(g, 0.48, 0.82, 0.09, 0.2, 0.3); g.fillStyle = ink('#f6ead2'); D.ell(g, 0.74, 0.74, 0.12, 0.09); g.fillStyle = ink('#2a1a14', 'print'); D.ell(g, 0.84, 0.77, 0.04, 0.035); D.ell(g, 0.64, 0.88, 0.03, 0.03);
    g.fillStyle = ink(C.red); D.rect(g, 0.38, 0.6, 0.12, 0.2, 0.03); }, { w: 1.8, h: 1.1, name: 'dog' }),
  deer: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#b07a4a'); D.ell(g, 0, 0.95, 0.6, 0.3); for (const x of [-0.45, -0.3, 0.3, 0.45]) D.rect(g, x - 0.05, 0, 0.1, 0.9, 0.03); D.poly(g, [[0.4, 1.0], [0.62, 1.6], [0.78, 1.55], [0.6, 0.95]]); D.ell(g, 0.78, 1.62, 0.2, 0.13, -0.3);
    g.fillStyle = ink('#f3e6cc'); for (let i = 0; i < 5; i++) D.ell(g, -0.3 + i * 0.15, 1.08 - (i % 2) * 0.1, 0.05, 0.05); D.ell(g, -0.58, 1.05, 0.08, 0.06);
    g.fillStyle = ink('#6a4a2a'); D.poly(g, [[0.7, 1.72], [0.6, 2.1], [0.66, 2.1], [0.74, 1.9], [0.86, 2.05], [0.9, 2.0], [0.78, 1.82], [0.8, 1.74]]); g.fillStyle = ink('#2a1a14', 'print'); D.ell(g, 0.86, 1.66, 0.03, 0.03); D.ell(g, 0.97, 1.58, 0.04, 0.035); }, { w: 2.2, h: 2.3, name: 'deer' }),
  bunny: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#f3eee6'); D.ell(g, 0, 0.3, 0.32, 0.28); D.ell(g, 0.22, 0.62, 0.18, 0.16); D.ell(g, 0.16, 0.95, 0.05, 0.2); D.ell(g, 0.28, 0.95, 0.05, 0.2); D.ell(g, -0.32, 0.36, 0.1, 0.1);
    g.fillStyle = ink('#e8a8b0', 'print'); D.ell(g, 0.16, 0.95, 0.025, 0.13); D.ell(g, 0.28, 0.95, 0.025, 0.13); g.fillStyle = ink('#2a1a14', 'print'); D.ell(g, 0.3, 0.65, 0.03, 0.03); }, { w: 0.8, h: 1.2, name: 'bunny' }),
  gift: (c1, c2) => P2.drawnPiece((g, ink) => { g.fillStyle = ink(c1); D.rect(g, -0.4, 0, 0.8, 0.6, 0.03); g.fillStyle = ink(P2.shade(c1, 0.12)); D.rect(g, -0.45, 0.55, 0.9, 0.16, 0.03); g.fillStyle = ink(c2); D.rect(g, -0.07, 0, 0.14, 0.71); D.ell(g, -0.13, 0.8, 0.13, 0.08, 0.5); D.ell(g, 0.13, 0.8, 0.13, 0.08, -0.5); }, { w: 1.0, h: 0.9, name: 'gift' }),
  bench: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#6a4430'); D.rect(g, -0.9, 0.42, 1.8, 0.14, 0.03); D.rect(g, -0.9, 0.7, 1.8, 0.2, 0.03); D.rect(g, -0.75, 0, 0.12, 0.9); D.rect(g, 0.63, 0, 0.12, 0.9); g.fillStyle = ink('#f5f7fc'); D.ell(g, 0, 0.92, 0.92, 0.07); D.ell(g, -0.2, 0.58, 0.6, 0.05); }, { w: 1.9, h: 1.0, name: 'bench' }),
  fence: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#7a5236'); for (let i = 0; i < 6; i++) D.rect(g, -1.5 + i * 0.58, 0, 0.16, 1.0); D.rect(g, -1.6, 0.3, 3.2, 0.12); D.rect(g, -1.6, 0.68, 3.2, 0.12); g.fillStyle = ink('#f5f7fc'); for (let i = 0; i < 6; i++) D.ell(g, -1.42 + i * 0.58, 1.02, 0.12, 0.06); D.ell(g, 0, 0.82, 1.5, 0.04); }, { w: 3.3, h: 1.1, name: 'fence' }),
  drift: (w) => [P2.roughen(P2.shape.mound(rnd, { w, h: w * 0.32, lobes: 4, depth: 0.12 }), rnd), (P) => { P.gradient('#f7f9fd', C.snowShade, 0); P.felt(0.5); P.layer((g) => { g.beginPath(); g.ellipse(0, 0, P.box.w * 0.38, P.box.h * 0.6, 0, 0, 7); g.fill(); }, '#e3e9f4', { lip: 0.6, shadowColor: 'rgba(40,50,110,0.3)' }); P.innerShade('#3a4a8a', { alpha: 0.25, blurPx: 10 }); }],
  mountain: (w, h, c) => { const pts = [[w / 2, 0]]; for (let i = 1; i < 30; i++) { const t = i / 30, x = w / 2 - t * w, k = Math.abs(x / (w / 2) - 0.1); pts.push([x, h * Math.max(0.05, 1 - Math.pow(Math.min(1, k), 1.4)) * (0.95 + 0.05 * Math.sin(t * 13))]); } pts.push([-w / 2, 0]);
    return [pts, (P) => { P.gradient(P2.shade(c, 0.1), P2.shade(c, -0.15), 0); P.felt(0.5); snowCap(P, P.box.h * 0.62, { drip: 0.1, icicles: false, color: '#dfe4f2' }); P.innerShade('#141838', { alpha: 0.3, blurPx: 14 }); }]; },
  spire: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#c9c2d6'); D.rect(g, -0.8, 0, 1.6, 4.2); g.fillStyle = ink('#3a3f66'); D.poly(g, [[-1.0, 4.1], [0, 8.2], [1.0, 4.1]]); g.fillStyle = ink('#f3f5fa'); D.poly(g, [[-0.95, 4.15], [-0.4, 5.6], [0, 5.0], [0.45, 5.8], [0.95, 4.15]]);
    g.fillStyle = ink('#ffd98a'); D.rect(g, -0.25, 2.4, 0.5, 0.9, 0.2); D.rect(g, -0.3, 0.2, 0.6, 1.1, 0.25); g.fillStyle = ink(C.gold); D.rect(g, -0.04, 8.1, 0.08, 0.6); D.rect(g, -0.2, 8.4, 0.4, 0.07); }, { w: 2.2, h: 8.8, name: 'spire' }),
};

// ---- the world -------------------------------------------------------------------------------------------------
// backdrop: snowy mountain ranges and the chapel spire (blurred by the lens: depth)
rnd = P2.rng(31);
for (const [x, z, w, h, c] of [[-50, -105, 60, 13, '#4c5488'], [0, -108, 70, 17, '#454d82'], [52, -105, 62, 14, '#4c5488'], [-28, -88, 44, 8, '#5a6294'], [30, -88, 46, 9, '#5a6294']]) {
  const [pts, paint] = K.mountain(w, h, c); popup(pts, paint, { x, z, res: 0.5 });
}
{ const [pts, paint] = K.spire(); const s = popup(pts, paint, { x: 12, z: -36, scale: 1.5 }); lit(s.group, 12, -36, NF); }
for (let i = 0; i < 26; i++) { const x = -46 + i * 3.7 + (rnd() - 0.5) * 2, z = -42 - rnd() * 6, h = between(6, 10); popup(pineOutline(h * 0.55, h), paintPineSnow(true), { x, z, cross: true, res: 0.5 }); }

// houses: two rows along the lane, a ring behind the plaza
rnd = P2.rng(77);
const walls = [C.wallRed, C.wallCream, C.wallTeal, C.wallMustard, C.wallPlum, C.wallSage];
const roofs = [C.slate, C.roofRed, C.roofTeal, C.slate];
const homes = [
  [-13, -22, 0.25], [-6.5, -25, 0.08], [1, -26.5, 0], [8.5, -25, -0.1], [15, -22, -0.3],
  [-16, -13, 0.9], [16, -13, -0.9],
  [-12, -3, 1.25], [12.5, -2, -1.25], [-10.5, 7, 1.35], [11, 8, -1.3], [-9, 16, 1.4], [9.5, 17, -1.35], [-8.5, 25, 1.45], [9, 26, -1.4], [-9, 34, 1.5], [9.5, 35, -1.45], [-9.5, 44, 1.5], [10, 45, -1.45]
];
homes.forEach(([x, z, yaw], i) => house(x, z, yaw, { wall: walls[i % walls.length], roof: roofs[i % roofs.length], w: between(4.4, 5.6), d: between(3.6, 4.4), wallH: between(3.3, 4.2), roofH: between(2.5, 3.2), windows: i % 3 === 2 ? 1 : 2 }));

// the plaza: the great tree, gifts, a snowman, the townsfolk, lamps with garlands between them
let TREE, TREEF;
{ const w = 9, h = 18; const t = popup(treeOutline(w, h), paintXmasTree(false), { x: PLAZA.x, z: PLAZA.z, cross: true, res: 1.6, solid: 2.2 }); TREEIT = lit(t.group, PLAZA.x, PLAZA.z, NF); TREE = t;
  TREEF = popup(treeOutline(w, h), paintXmasTree(true), { x: PLAZA.x, z: PLAZA.z, cross: true, res: 1.6 }); TREEFIT = lit(TREEF.group, PLAZA.x, PLAZA.z, NF); TREEF.group.visible = false; H.lamp(PLAZA.x, 7, PLAZA.z + 3.5, FIN ? 2.2 : 1.6, FIN ? 24 : 18); }
rnd = P2.rng(12);
for (const [dx, dz, c1, c2, s] of [[-2.2, 2.0, C.red, C.gold, 1.2], [-1.2, 2.6, C.blue, '#f3e6cc', 1.0], [1.4, 2.4, C.gold, C.red, 1.3], [2.4, 1.6, '#3d6e56', C.red, 0.9], [0.2, 3.0, '#f3e6cc', C.red, 0.8]]) popup(...K.gift(c1, c2), { x: PLAZA.x + dx, z: PLAZA.z + dz, scale: s, yaw: (rnd() - 0.5) * 0.5 });
const nHinge0 = H.hinges.length;
const pines = [[-20, -26], [-23, -14], [-22, -4], [-24, 6], [-20, 14], [20, -27], [23, -15], [22, -5], [24, 5], [21, 14], [-16, 26], [16, 27], [-15, 36], [15.5, 37], [-6, 42], [7, 43], [-17, 50], [18, 51], [-5, 56], [6, 57], [-13, 60], [14, 61], [-14, -30], [14, -30], [-27, -24], [27, -22], [-6, -32], [6, -33]];
// keep-clear list (x, z, radius) so no critter is placed inside a present, person, stall, lamp, bench or fence
const OB = [[PLAZA.x, PLAZA.z, 2.8], [-1.6, -6.6, 2.1], [-3.5, -6.2, 0.7], [-2.6, -6.0, 0.7], [3.6, -7.5, 0.7], [5.6, -10.5, 0.7], [-6.8, -15.5, 0.7], [1.8, 2.5, 0.7], [2.6, 2.7, 0.6], [1.2, 15, 0.7], [0.3, 15.3, 0.7], [-6.5, -8.5, 0.9], [7, 5, 0.8], [-6.8, 18, 0.8], [-9, -11, 1.8], [9.2, -10, 1.8], [7.5, 11, 1.7], [-7, -1.5, 1.4], [7.5, 1, 1.4],
  [-4, -4, 0.5], [4.2, -4.5, 0.5], [-3.6, 4, 0.5], [4.4, 4.4, 0.5], [-5.6, 12, 0.5], [5.8, 13, 0.5], [-15.5, 2, 1.4], [-15, 12, 1.4], [16, 3, 1.4], [16.5, 13, 1.4]];
// one list for everything that stands in the town: building footprints, trees, plaza tree, envelope stands. Anything placed later is pushed clear of it (clearSpot) and logged in PLACED (?debug=place lists the result).
const PLACED = [];
for (const [x, z] of homes) OB.push([x, z, 3.4]);
for (const [x, z] of pines) if (!(z > 38 && Math.abs(x - laneX(z)) < 7.5)) OB.push([x, z, 1.6]);
for (let i = 0; i < NSTN; i++) OB.push([laneX(STNZ[i]) + (i % 2 ? -1 : 1) * 3.9, STNZ[i], 1.6]);
const clearSpot = (x, z, r) => { for (let it = 0; it < 90; it++) { let hit = null, hd = 0; for (const o of OB) { const d = Math.hypot(x - o[0], z - o[1]) - (r + o[2]); if (d < hd) { hd = d; hit = o; } } if (!hit) break; let dx = x - hit[0], dz = z - hit[1]; const l = Math.hypot(dx, dz); if (l < 1e-3) { dx = 1; dz = 0; } else { dx /= l; dz /= l; } x += dx * (-hd + 0.12); z += dz * (-hd + 0.12); } return [x, z]; };
const placeCritter = (x, z, r, name) => { const p = clearSpot(x, z, r); OB.push([p[0], p[1], r]); PLACED.push([name || 'obj', p[0], p[1], r, Math.hypot(p[0] - x, p[1] - z)]); return p; };
{   // a ring-on-ring pile of presents at the foot, and more animals that came to see
  rnd = P2.rng(91); const cols = [[C.red, C.gold], [C.blue, '#f3e6cc'], [C.gold, C.red], ['#3d6e56', C.red], ['#f3e6cc', C.red], ['#8a5470', C.gold], [C.red, '#f3e6cc'], [C.blue, C.gold], ['#d6a548', C.blue]];
  let gi = 0;
  for (const [rr, n, sc] of [[3.3, 7, 1.15], [5.0, 10, 1.35], [6.9, 12, 1.55]]) for (let i = 0; i < n; i++) { const t = 0.12 + i / (n - 1) * 0.76, a = t * Math.PI; const [c1, c2] = cols[gi++ % cols.length];
    { const gx = PLAZA.x + Math.cos(a) * rr * 1.15 + (rnd() - 0.5) * 0.5, gz = PLAZA.z + 1.4 + Math.sin(a) * rr * 0.62 + (rnd() - 0.5) * 0.5, gs = sc * (0.85 + rnd() * 0.4); OB.push([gx, gz, 0.62 * gs]); popup(...K.gift(c1, c2), { x: gx, z: gz, scale: gs, yaw: (rnd() - 0.5) * 0.7 }); } }
  const an = [['cat', -4.2, -6.0], ['cat', 6.6, -7.8], ['dog', 5.0, -6.0], ['dog', -7.4, -8.0], ['bunny', -1.8, -5.0], ['bunny', 1.4, -4.9], ['bunny', -8.6, -5.6], ['bunny', 8.2, -5.2], ['deer', -9.8, -10.8], ['deer', -11.6, -9.6], ['deer', 10.2, -11.0], ['deer', 12.0, -9.4]];
  for (const [k, x0, z0] of an) { const [x, z] = placeCritter(x0, z0, k === 'deer' ? 1.15 : k === 'bunny' ? 0.8 : k === 'dog' ? 1.2 : 0.9); popup(...K[k](), { x, z, scale: k === 'deer' ? 1.7 : k === 'bunny' ? 1.4 : 1.6, yaw: (rnd() - 0.5) * 0.9 }); }
}
const FINALE = H.hinges.slice(nHinge0);   // the present pile, animals and signs stand in the plaza from the start (they open with the town)
popup(...K.snowman(), { x: -6.5, z: -8.5, scale: 1.4, yaw: 0.3 });
popup(...K.snowman(), { x: 7, z: 5, scale: 1.1, yaw: -0.3 });
for (const [x, z, coat, hat, scarf, s] of [[-3.5, -6.2, '#3f5f8a', C.red, '#f3e6cc', 1.6], [-2.6, -6.0, '#b8503f', '#f3e6cc', '#2f5b3a', 1.45], [3.6, -7.5, '#2f5b4a', '#d6a548', C.red, 1.55], [5.6, -10.5, '#8a5470', '#2f5b4a', '#f3e6cc', 1.5], [-6.8, -15.5, '#d6a548', '#3f5f8a', C.red, 1.5], [1.8, 2.5, '#4f8088', C.red, '#f3e6cc', 1.55], [2.6, 2.7, '#b8503f', '#2f5b4a', '#d6a548', 1.25]])
  popup(...K.person(coat, hat, scarf), { x, z, scale: s, yaw: (rnd() - 0.5) * 0.4 });
popup(...K.stall('#b8443a'), { x: -9, z: -11, yaw: 0.7, scale: 1.3 }); { const s = popup(...K.stall('#2f6a5a'), { x: 9.2, z: -10, yaw: -0.7, scale: 1.3 }); lit(s.group, 9.2, -10, NF); }
const LAMPS = [];
const lampsAt = [[-4, -4], [4.2, -4.5], [-3.6, 4], [4.4, 4.4], [-5.6, 12], [5.8, 13], [-7, -18], [7, -18.5], [-5.4, 20], [6.2, 21], [-5.2, 29], [5.8, 30]];
// the two lamps of a pair (left / right of the lane) light together: judge the stage by the pair's middle, not by each lamp (z = 20 vs 21 straddled a stage line and left the left one dark)
lampsAt.forEach(([x, z], i) => { const l = popup(...K.lamp(), { x, z, scale: 1.25 }); const la = [x, 3.9, z + 0.3, 0.9, 10]; la.it = lit(l.group, x, z, needOf((lampsAt[i ^ 1][1] + z) / 2)); LAMPS.push(la); });
const POOLN = [2, 3, 5][TIER]; for (let i = 0; i < POOLN; i++) H.lamp(...LAMPS[i]);
// garlands of warm bulbs strung between lamp pairs across the lane and over the plaza
{
  const T = H.THREE, cols = [0xffd27a, 0xff9a6a, 0xfff0c0, 0xffb0c8, 0x9fd0ff];
  const geo = new T.CircleGeometry(0.11, 10);
  window.__strands = [];
  const strand = (a, b, sag, n) => { const mats = cols.map((c) => new T.MeshBasicMaterial({ color: 0x000000, toneMapped: true })); window.__strands.push(mats); const zm = (a[2] + b[2]) / 2; litCustom((v) => { if (window.__twOn) return; const f = Math.min(1, v / Math.max(0.01, curGlow)) * 2.2; mats.forEach((m, j) => m.color.set(cols[j]).multiplyScalar(f)); }, (a[0] + b[0]) / 2, zm, (a[1] > 17 || b[1] > 17) ? NF : needOf(zm)); const pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push(new T.Vector3(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * sag, a[2] + (b[2] - a[2]) * u)); }
    H.scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: 0x1a1a22 })));
    pts.forEach((p, i) => { if (i % 1) return; const m = new T.Mesh(geo, mats[i % mats.length]); m.position.copy(p); m.position.y -= 0.12; m.lookAt(H.camera.position); H.scene.add(m); }); };
  strand([-4, 4.1, -4], [4.2, 4.1, -4.5], 1.0, 22); strand([-3.6, 4.1, 4], [4.4, 4.1, 4.4], 1.0, 22); strand([-5.6, 4.1, 12], [5.8, 4.1, 13], 1.1, 24); strand([-5.4, 4.1, 20], [6.2, 4.1, 21], 1.1, 24); strand([-5.2, 4.1, 29], [5.8, 4.1, 30], 1.1, 24);
  strand([-4, 4.1, -4], [0, 17.2, -12], 0.8, 28); strand([4.2, 4.1, -4.5], [0, 17.2, -12], 0.8, 28); strand([-7, 4.1, -18], [0, 17.2, -12], 0.6, 24); strand([7, 4.1, -18.5], [0, 17.2, -12], 0.6, 24);
}
// critters with something to do: a cat by a door, a dog watching the tree, deer at the wood's edge, a bunny
const CAT1 = placeCritter(laneX(37) - 4.2, 37, 0.9, 'cat'), DOG1 = placeCritter(laneX(28) + 3.2, 28, 1.2, 'dog'), BUN1 = placeCritter(laneX(18) - 3.6, 18, 0.8, 'rabbit');
popup(...K.cat(), { x: CAT1[0], z: CAT1[1], scale: 1.3, yaw: 0.6 });
popup(...K.dog(), { x: DOG1[0], z: DOG1[1], scale: 1.3, yaw: 0.1 });
{ const e1 = placeCritter(-17, -31, 1.1, 'deer'), e2 = placeCritter(-14.5, -32.5, 1.0, 'deer'); popup(...K.deer(), { x: e1[0], z: e1[1], scale: 1.6, yaw: 0.4 }); popup(...K.deer(), { x: e2[0], z: e2[1], scale: 1.3, yaw: -0.3 }); }
popup(...K.bunny(), { x: BUN1[0], z: BUN1[1], scale: 1.2 }); { const d2 = placeCritter(2.6, 15.5, 1.1); popup(...K.dog(), { x: d2[0], z: d2[1], scale: 1.2, yaw: -0.3 }); } popup(...K.person('#3f5f8a', C.red, '#f3e6cc', 0), { x: 1.2, z: 15, scale: 1.55 }); popup(...K.person('#b8503f', '#f3e6cc', '#2f5b3a', 0), { x: 0.3, z: 15.3, scale: 1.4 }); popup(...K.snowman(), { x: -6.8, z: 18, scale: 1.2, yaw: 0.2 }); popup(...K.stall('#b8443a'), { x: 7.5, z: 11, yaw: -1.0, scale: 1.2 }); { const b2 = placeCritter(-4.5, 9, 0.7); popup(...K.bunny(), { x: b2[0], z: b2[1], scale: 1.0 }); }
for (const [x, z, yaw] of [[-7, -1.5, 0.9], [7.5, 1, -0.9]]) popup(...K.bench(), { x, z, yaw, scale: 1.4 });
for (const [x, z, yaw] of [[-15.5, 2, 1.2], [-15, 12, 1.3], [16, 3, -1.2], [16.5, 13, -1.3], [-19, -18, 0.4], [19, -18, -0.4]]) popup(...K.fence(), { x, z, yaw, scale: 1.2 });
// pines round the town edge and in front (big, blurred at the bottom edge)
rnd = P2.rng(55);
for (const [x, z] of pines) { if (z > 38 && Math.abs(x - laneX(z)) < 7.5) continue; const h = between(7, 11); popup(pineOutline(h * 0.6, h), paintPineSnow(false), { x, z, cross: true }); }
for (let i = 0; i < 18; i++) { const x = (rnd() - 0.5) * 50, z = -30 + rnd() * 60; if (Math.abs(x - laneX(z)) < 4 || Math.hypot(x - PLAZA.x, (z - PLAZA.z) / 0.82) < 10) continue; popup(...K.drift(between(2.5, 4.5)), { x, z, yaw: (rnd() - 0.5) * 0.6 }); }

// ---- life: falling snow, chimney smoke -------------------------------------------------------------------------
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 9, wind: [0.5, 0.2] });
const SNOWK = life.fallers({ count: TQ.snow, cut: 'disc', colors: ['#f6f1ee', '#efe9e8', '#ebe5ec'], size: [0.07, 0.12], land: 6 });
// the paper snow discs turned into white bokeh rings under the tilt-shift: snow is now a few small soft flecks drawn after the lens blur (see SNOWP below)
try { if (SNOWK && SNOWK.mesh) SNOWK.mesh.visible = false; } catch (e) {}
// chimney smoke: the library's life.puffs (plain paper discs that grow as they rise; nothing while the house still lies flat).
// The discs write alpha 0 into the scene target: the lens (paperkit-3d coc) reads that as "keep sharp", so far smoke is not melted into fog.
const SMK_CUT = Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2, r = 0.47 + 0.03 * Math.sin(i * 2.3); return [Math.cos(a) * r, Math.sin(a) * r]; });
const SMK = life.puffs({ at: LIFE.chimneys, perEmitter: 5, life: 5, rise: 0.3, size: [0.1, 0.3], drift: 0.2, wobble: 0.05, spin: 0.15, colors: ['#f6efe4', '#ece3d4', '#f1e9dc'], cut: SMK_CUT });
SMK.mesh.material.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a = 0.0;'); };
SMK.mesh.material.needsUpdate = true;
let smkWant = true; const PUFFS = { mesh: { get visible() { return smkWant; }, set visible(v) { smkWant = v; } } };
H.onStep(() => { SMK.mesh.visible = smkWant && state !== 'cover'; });

life.setNight(0.5);
life.reset(H.target);
H.onStep((t, dt) => life.update(dt, H.target));
H.onRestart(() => life.reset(H.target));

// ---- v5: the walker (a paper cut-out seen from behind), hold-to-walk assist, loading veil, hint, perf watch ------------
const heroPiece = () => P2.drawnPiece((g, ink) => {   // seen from behind: boots, coat with belt, satchel, scarf tails with fringe, bobble hat
  g.fillStyle = ink('#34304a'); D.rect(g, -0.18, 0.22, 0.14, 0.3, 0.04); D.rect(g, 0.04, 0.22, 0.14, 0.3, 0.04);
  g.fillStyle = ink('#2a2430'); D.rect(g, -0.21, 0, 0.18, 0.2, 0.05); D.rect(g, 0.03, 0, 0.18, 0.2, 0.05); g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.21, 0.18, 0.18, 0.06, 0.02); D.rect(g, 0.03, 0.18, 0.18, 0.06, 0.02);
  g.fillStyle = ink(P2.shade('#b8503f', -0.1)); D.rect(g, -0.47, 0.6, 0.15, 0.56, 0.06); D.rect(g, 0.32, 0.6, 0.15, 0.56, 0.06);
  g.fillStyle = ink('#f3e6cc'); D.ell(g, -0.395, 0.58, 0.085, 0.085); D.ell(g, 0.395, 0.58, 0.085, 0.085);
  g.fillStyle = ink('#b8503f'); D.poly(g, [[-0.37, 0.38], [0.37, 0.38], [0.27, 1.22], [-0.27, 1.22]]);
  g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.38, 0.38, 0.76, 0.07, 0.02);
  g.fillStyle = ink('#3a2418'); D.rect(g, -0.31, 0.74, 0.62, 0.07, 0.02); g.fillStyle = ink(C.gold); D.rect(g, -0.05, 0.73, 0.1, 0.09, 0.02);
  g.fillStyle = ink('#7a4a30'); D.rect(g, -0.19, 0.5, 0.38, 0.3, 0.05); g.fillStyle = ink('#9a6440'); D.poly(g, [[-0.19, 0.8], [0.19, 0.8], [0.15, 0.66], [-0.15, 0.66]]); g.fillStyle = ink(C.gold); D.ell(g, 0, 0.68, 0.04, 0.04);
  g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.29, 1.15, 0.58, 0.17, 0.06); D.rect(g, -0.25, 0.78, 0.11, 0.42, 0.03); D.rect(g, 0.1, 0.88, 0.11, 0.32, 0.03);
  g.fillStyle = ink('#d8c8a8'); for (let i = 0; i < 3; i++) { D.rect(g, -0.25 + i * 0.04, 0.72, 0.025, 0.08); } for (let i = 0; i < 3; i++) { D.rect(g, 0.1 + i * 0.04, 0.82, 0.025, 0.08); }
  g.fillStyle = ink('#b8503f', 'print'); g.fillRect(-0.29, 1.2, 0.58, 0.025); g.fillRect(-0.25, 0.95, 0.11, 0.025); g.fillRect(0.1, 0.98, 0.11, 0.025);
  g.fillStyle = ink('#4a2e22'); D.ell(g, 0, 1.46, 0.21, 0.22); D.ell(g, -0.2, 1.42, 0.04, 0.05); D.ell(g, 0.2, 1.42, 0.04, 0.05);
  g.fillStyle = ink('#2f5b3a'); D.ell(g, 0, 1.64, 0.24, 0.15); g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.26, 1.5, 0.52, 0.09, 0.04);
  g.fillStyle = ink('#f6f2ea'); D.ell(g, 0.02, 1.84, 0.09, 0.09); g.fillStyle = ink('#d8d0c4', 'print'); D.ell(g, 0.0, 1.86, 0.025, 0.025); D.ell(g, 0.05, 1.82, 0.02, 0.02);
}, { w: 1.0, h: 1.95, name: 'hero' });
const heroSide = () => P2.drawnPiece((g, ink) => {   // the same traveller in profile (the second plane of the cross)
  g.fillStyle = ink('#34304a'); D.rect(g, -0.1, 0.22, 0.13, 0.3, 0.04); D.rect(g, 0.0, 0.22, 0.13, 0.3, 0.04);
  g.fillStyle = ink('#2a2430'); D.rect(g, -0.12, 0, 0.17, 0.2, 0.05); D.rect(g, 0.0, 0, 0.2, 0.2, 0.05); g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.12, 0.18, 0.17, 0.06, 0.02); D.rect(g, 0.0, 0.18, 0.2, 0.06, 0.02);
  g.fillStyle = ink('#7a4a30'); D.rect(g, -0.4, 0.5, 0.22, 0.32, 0.06); g.fillStyle = ink(C.gold); D.ell(g, -0.29, 0.66, 0.035, 0.035);
  g.fillStyle = ink('#b8503f'); D.poly(g, [[-0.22, 0.38], [0.22, 0.38], [0.17, 1.22], [-0.17, 1.22]]); g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.23, 0.38, 0.46, 0.07, 0.02);
  g.fillStyle = ink('#3a2418'); D.rect(g, -0.2, 0.74, 0.4, 0.07, 0.02);
  g.fillStyle = ink(P2.shade('#b8503f', -0.1)); D.rect(g, -0.07, 0.62, 0.14, 0.52, 0.06); g.fillStyle = ink('#f3e6cc'); D.ell(g, 0.0, 0.6, 0.085, 0.085);
  g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.19, 1.15, 0.38, 0.17, 0.06); D.rect(g, -0.3, 0.84, 0.1, 0.4, 0.03);
  g.fillStyle = ink('#f1cfb0'); D.ell(g, 0.02, 1.46, 0.19, 0.2); D.ell(g, 0.2, 1.43, 0.045, 0.05); g.fillStyle = ink('#4a2e22'); D.ell(g, -0.1, 1.5, 0.12, 0.16);
  g.fillStyle = ink('#2a1a14', 'print'); D.ell(g, 0.11, 1.5, 0.025, 0.03); g.fillStyle = ink('#e88a8a', 'print'); D.ell(g, 0.08, 1.4, 0.04, 0.025);
  g.fillStyle = ink('#2f5b3a'); D.ell(g, -0.02, 1.64, 0.24, 0.15); g.fillStyle = ink('#f3e6cc'); D.rect(g, -0.22, 1.5, 0.46, 0.09, 0.04);
  g.fillStyle = ink('#f6f2ea'); D.ell(g, -0.1, 1.84, 0.09, 0.09);
}, { w: 1.0, h: 1.95, name: 'hero-side' });
const [heroSidePts, heroSidePaint] = heroSide();
const walker = popup(...heroPiece(), { x: HX, z: HZ, yaw: 0, cross: true, scale: 1.9, res: 2, edge: 0.11, second: { pts: heroSidePts, paint: heroSidePaint } });
H.setHero(walker, { turn: 'yaw', step: 1.35, surface: () => 'path',
  stride: (walked, gait) => { const n = walker.pivot.children[0]; if (n) { n.position.y = Math.abs(Math.sin(walked * 2.3)) * 0.2 * gait; n.rotation.z = Math.sin(walked * 2.3) * 0.045 * gait; } } });
// keep to the lane unless the player steers clearly off it
H.assist = (x, z, ix, iz) => { const dx = laneX(z) - x, e = Math.abs(dx) - 1.2; return e > 0 ? [ix + Math.sign(dx) * Math.min(1, e * 0.5) * 0.9, iz] : [ix, iz]; };
window.__v5 = { H, TIER, QUALITY, lampN: LAMPS.map((l) => [l[0], l[2], l.it.n]) };

// loading veil + hint (paper-coloured, one handwritten style; the debug box only shows with ?bg=1)
{
  const hint = document.getElementById('hint'); if (hint) hint.remove();
  const veil = document.getElementById('v5veil'), tip = document.getElementById('v5tip');
  if (veil) { veil.style.opacity = '0'; setTimeout(() => veil.remove(), 900); }
  let shown = true;
  if (/[?&]bg=1/.test(location.search)) {
    { const bb = document.createElement('button'); bb.textContent = 'TEST SOUND 440Hz'; bb.style.cssText = 'position:fixed;left:6px;top:150px;z-index:99999;font:13px monospace;padding:8px 12px;background:#cfc;border:1px solid #060;border-radius:4px'; bb.addEventListener('click', () => { V5.audio.start(); V5.audio.rawBeep(); }); document.body.appendChild(bb); }
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:6px;top:6px;z-index:99999;background:#000c;color:#9f9;font:11px/1.4 monospace;padding:4px 7px;border-radius:4px;pointer-events:none;white-space:pre';
    document.body.appendChild(d); let acc = 0, n = 0;
    H.onStep((t, dt) => { acc += dt; n++; if (acc > 0.5) { d.textContent = 'BUILD v5-BC\nTIER ' + TIER + '  pr×' + QUALITY.prScale.toFixed(2) + '  ' + Math.round(n / acc) + 'fps\nyaw ' + H.view.yaw.toFixed(0) + ' pitch ' + H.view.pitch.toFixed(0) + (window.__v5err ? '\nERR ' + window.__v5err : '') + '\nAUD ' + (window.V5 && V5.audio && V5.audio.diag ? V5.audio.diag() + '\n' + V5.audio.nodes() : ''); acc = 0; n = 0; } });
  }
}
// auto-degrade: slow frames while walking -> lower the pixel ratio a notch (up to three times)
{
  let acc = 0, n = 0, cuts = 0, ups = 0, warm = 0;
  H.onStep((t, dt) => {
    if (window.__v5mode) { acc = 0; n = 0; return; }   // throttled frames (reader open / standing still) must not look like a slow device
    if (!H.isMoved || !H.isMoved()) return;
    if ((warm += dt) < 2.5) return;
    acc += dt; n++;
    if (acc > 3) { const avg = acc / n; acc = 0; n = 0;
      if (avg > 0.040 && cuts < 3) { cuts++; QUALITY.prScale = Math.max(QUALITY.minScale || 0.55, QUALITY.prScale * 0.82); H.relayout(); warm = 0; }
      else if (avg < 0.0182 && QUALITY.prScale < 1 && ups < 2) { ups++; QUALITY.prScale = Math.min(1, QUALITY.prScale * 1.12); H.relayout(); warm = 0; } }
  });
}

// ======================= v5: the journey (five letters by the lane, sky stages, the gift, the finale, eggs) ==========
const V5 = window.V5, AUD = V5.audio, TT = V5.T;
const THR = H.THREE;
const SKYI = [0, 1, 2, 3, 4, 4], LAMP_I = [1.5, 4, 7, 8.5, 9, 10], GLOW_I = [0.9, 1.2, 1.5, 1.7, 1.8, 2.0];
const KS = [0.5, 0.62, 0.75, 0.88, 1, 1];
const MOODS5 = SKYI.map((si, i) => { const L = LIGHT[SKY_NAMES[si]]; const M0 = { ...XMAS0, ...L }; return { ...M0, ki: M0.ki * KS[i], fi: M0.fi * KS[i], si: M0.si * (0.6 + 0.4 * KS[i]), post: { ...XMAS0.post, ...L.post }, lamp: LAMP_I[i], glow: GLOW_I[i] }; });
let state = 'cover', stageNow = 0, stFrom = 0, stTo = 0, stK = 1, nRead = 0;
function setStage(n) {
  if (n >= 1 && n <= NSTN) litStage(n, STN[n - 1].z);
  stFrom = stageNow >= 0 && stK >= 1 ? stTo : stFrom; stFrom = stTo; stTo = MI[n]; stK = 0; }
H.onStep((t, dt) => {
  if (stK >= 1) { curLamp = MOODS5[stTo].lamp; curGlow = MOODS5[stTo].glow; return; }
  stK = Math.min(1, stK + dt / 3.4); const e = stK * stK * (3 - 2 * stK); curLamp = MOODS5[stFrom].lamp + (MOODS5[stTo].lamp - MOODS5[stFrom].lamp) * e; curGlow = MOODS5[stFrom].glow + (MOODS5[stTo].glow - MOODS5[stFrom].glow) * e;
  H.mixMood(MOODS5[stFrom], MOODS5[stTo], e); if (window.__fgMat) window.__fgMat.color.copy(FGC[SKYI[stFrom]]).lerp(FGC[SKYI[stTo]], e); skyMix(SKYI[stFrom], SKYI[stTo], e);
});
// the nearest few lamps carry the few real lights
H.onStep(() => {
  const L = H.lampLights; if (!L || L.length < 1 + POOLN || !H.heroPos) return; const hp = H.heroPos;
  LAMPS.sort((a, b) => ((a[0] - hp.x) ** 2 + (a[2] - hp.z) ** 2) - ((b[0] - hp.x) ** 2 + (b[2] - hp.z) ** 2));
  for (let i = 0; i < POOLN; i++) { L[1 + i].position.set(LAMPS[i][0], LAMPS[i][1], LAMPS[i][2]); L[1 + i].intensity = curLamp * L[1 + i].userData.k * Math.min(1, LAMPS[i].it.v / Math.max(0.01, curGlow)); }
  L[0].intensity = curLamp * L[0].userData.k * Math.min(1, ((TREEFIT && TREEFIT.on) ? TREEFIT.v : 0) / Math.max(0.01, curGlow));
});
// far views blur less (the sky must read), near views keep the miniature feel
H.onStep(() => { if (H.post) H.post.o.maxBlur = TQ.maxBlur * Math.max(0.25, Math.min(1, 1.15 - Math.max(0, H.zoomK || 0))); });

// ---- glow sprites (additive, cheap) ------------------------------------------------------------------------------
// glow texture: built as raw pixels with opaque alpha (the colour already carries the falloff). A canvas gradient with colour AND alpha is stored premultiplied, and un-premultiplying the faint rim on iOS Safari gives random hues (the green specks around lit things)
const glowTexV = (() => { const N = 128, d = new Uint8Array(N * N * 4), stops = [[0, [255, 236, 170], 1], [0.3, [255, 200, 110], 0.55], [1, [255, 170, 80], 0]];
  const dec = (v) => Math.pow(v / 255, 2.2), enc = (v) => 255 * Math.pow(Math.max(0, Math.min(1, v)), 1 / 2.2);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const r = Math.min(1, Math.hypot(x + 0.5 - N / 2, y + 0.5 - N / 2) / (N / 2)); let k = 1; while (k < stops.length - 1 && r > stops[k][0]) k++;
    const a = stops[k - 1], b = stops[k], u = Math.max(0, Math.min(1, (r - a[0]) / (b[0] - a[0]))), al = a[2] + (b[2] - a[2]) * u, o = (y * N + x) * 4;
    for (let c = 0; c < 3; c++) d[o + c] = Math.round(enc(dec(a[1][c] + (b[1][c] - a[1][c]) * u) * al)); d[o + 3] = 255; }
  const t = new THR.DataTexture(d, N, N, THR.RGBAFormat); t.colorSpace = THR.SRGBColorSpace; t.magFilter = t.minFilter = THR.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; })();
function glowSpr(x, y, z, size) { const m = new THR.Sprite(new THR.SpriteMaterial({ map: glowTexV, transparent: true, depthWrite: false, blending: THR.AdditiveBlending, opacity: 0, fog: false })); m.position.set(x, y, z); m.scale.set(size, size, 1); H.scene.add(m); return m; }

// ---- the five letters: little red envelopes on stakes beside the lane ---------------------------------------------
const STN = STNZ.map((z, i) => ({ i, z, x: laneX(z) + (i % 2 ? -1 : 1) * 3.9, read: false }));
const envPiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#7a5236'); D.rect(g, -0.05, 0, 0.1, 1.25);
  g.fillStyle = ink('#c4433a'); D.rect(g, -0.62, 1.1, 1.24, 0.86, 0.04);
  g.fillStyle = ink('#a8362f'); D.poly(g, [[-0.62, 1.96], [0.62, 1.96], [0, 1.4]]);
  g.fillStyle = ink('#f5f7fc'); D.ell(g, 0, 2.0, 0.55, 0.08);
  g.fillStyle = ink('#e3b450'); D.ell(g, 0, 1.45, 0.2, 0.2); g.fillStyle = ink('#b88a2a', 'print'); D.ell(g, 0, 1.45, 0.12, 0.12);
}, { w: 1.4, h: 2.2, name: 'envelope' });
// the tree-top star: a camera-facing sprite, so no print clip or camera angle can squash it into a spike
const TOPSTAR = (() => { const T = H.THREE, c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); const CX = 256, CY = 272, R = 205, r0 = R * 0.42;
  // a folded-paper five-point star: ten triangular facets from the centre (alternately lit and shaded, like a real fold), a paper-thick edge, creases and paper grain; the glow is a thin warm halo, not a blur
  const pt = (k) => { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r0 : R; return [CX + Math.cos(a) * rr, CY + Math.sin(a) * rr]; };
  const mix = (hex, f) => { const n = parseInt(hex.slice(1), 16), ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f > 1 ? v + (255 - v) * (f - 1) : v * f)))); return 'rgb(' + ch.join(',') + ')'; };
  const outline = (dx, dy) => { g.beginPath(); for (let k = 0; k < 10; k++) { const [x, y] = pt(k); k ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy); } g.closePath(); };
  g.lineJoin = 'round';
  g.save(); g.strokeStyle = 'rgba(255,214,120,0.22)'; g.lineWidth = 6; outline(0, 0); g.scale(1, 1); g.stroke(); g.globalAlpha = 0.5; g.lineWidth = 14; g.strokeStyle = 'rgba(255,200,100,0.12)'; g.stroke(); g.restore();   // thin halo
  outline(9, 12); g.fillStyle = '#8a5a1c'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#8a5a1c'; g.stroke();          // the paper's edge (thickness), cast down and right
  const base = '#eaa623';
  for (let k = 0; k < 10; k += 2) { const o = pt(k), a = pt((k + 9) % 10), b = pt(k + 1);
    for (const [q, side] of [[a, 0], [b, 1]]) { const th = Math.atan2((o[1] + q[1]) / 2 - CY, (o[0] + q[0]) / 2 - CX), lit = Math.cos(th - (-2.4)) * 0.16 + (side ? -0.1 : 0.1);
      g.beginPath(); g.moveTo(CX, CY); g.lineTo(o[0], o[1]); g.lineTo(q[0], q[1]); g.closePath(); g.fillStyle = mix(base, 1 + lit * 1.2); g.fill(); g.lineWidth = 1.2; g.strokeStyle = mix(base, 1 + lit * 1.2); g.stroke(); } }
  g.save(); outline(0, 0); g.clip();
  for (let i = 0; i < 700; i++) { const x = CX + (Math.random() * 2 - 1) * R, y = CY + (Math.random() * 2 - 1) * R; g.fillStyle = Math.random() < 0.5 ? 'rgba(255,240,190,0.10)' : 'rgba(110,70,20,0.10)'; g.fillRect(x, y, 1 + Math.random() * 2, 1 + Math.random() * 2); }
  g.restore();
  g.lineWidth = 2.2; for (let k = 0; k < 10; k++) { const [x, y] = pt(k); g.beginPath(); g.moveTo(CX, CY); g.lineTo(x, y); g.strokeStyle = k % 2 ? 'rgba(255,240,190,0.35)' : 'rgba(120,76,20,0.45)'; g.stroke(); }
  outline(0, 0); g.lineWidth = 3.5; g.strokeStyle = '#b9821f'; g.stroke();
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4;
  const m = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false })); m.renderOrder = 4;
  m.position.set(PLAZA.x, 18 * 0.945 - 0.05, PLAZA.z); m.scale.set(2.3, 2.3, 1); return m; })();
STN.forEach((s) => { popup(...envPiece(), { x: s.x, z: s.z, scale: 1.8, yaw: 0, res: 1.2 }); s.glow = glowSpr(s.x, 2.9, s.z + 0.6, 5.5); });
H.onStep((t) => { if (state === 'walk' && nRead >= NSTN && !giftOpened) GIFT.glow.scale.setScalar(7 + 1.2 * Math.sin(t * 3.2)); });
H.onStep((t) => { if (state !== 'walk') return; for (const s of STN) { const m = s.glow; const near = !s.read && hd(s) < 10; m.scale.setScalar((near ? 6.4 : 5.5) + (near ? 0.7 * Math.sin(t * 4) : 0)); } });
// the big gift under the tree holds the long letter
const tagEl = document.createElement('div'); tagEl.id = 'v5tag'; document.body.appendChild(tagEl);
H.onStep((t) => {
  if (state !== 'walk' || !H.heroPos) { tagEl.style.opacity = 0; return; }
  let best = STN.find((x) => !x.read) || null, bd = best ? hd(best) : 1e9;
  let label = 'tOpen'; if (!best && nRead >= NSTN && !giftOpened) { best = GIFT; bd = hd(GIFT); label = 'tGift'; }
  const showAt = nRead === 0 || label === 'tGift' ? 24 : 13;
  if (!best || bd > showAt) { tagEl.style.opacity = 0; return; }
  const [px, py, pz] = scr(best.x, label === 'tGift' ? 5.2 : 4.4, best.z);
  if (pz > 1 || px < 0 || px > innerWidth || py < 0 || py > innerHeight) { tagEl.style.opacity = 0; return; }
  tagEl.textContent = TT(label); tagEl.className = bd < 10 ? 'near' : ''; tagEl.style.transform = `translate(${px | 0}px,${py | 0}px) translate(-50%,-100%) rotate(-2deg)`; tagEl.style.opacity = bd < 10 ? 1 : 0.8;
});
const GIFT = { x: -1.6, z: -6.6, glow: null }; popup(...K.gift('#c4433a', '#e3b450'), { x: GIFT.x, z: GIFT.z, scale: 3.0, yaw: 0, res: 1.2 }); GIFT.glow = glowSpr(GIFT.x, 2.0, GIFT.z + 0.8, 7);
const hd = (o) => Math.hypot(H.heroPos.x - o.x, H.heroPos.z - o.z);
// guidance: an arrow at the screen edge pointing the way to the next envelope (then the gift), plus a text prompt that stays until it is on screen
const arrowEl = document.createElement('div'); arrowEl.id = 'v5Arrow'; arrowEl.innerHTML = '<svg viewBox="0 0 40 40" width="46" height="46"><path d="M35 20 L5 5 L13 20 L5 35 Z" fill="#e3b450" stroke="#7a5520" stroke-width="2.6" stroke-linejoin="round"/></svg>'; document.body.appendChild(arrowEl);
const goalEl = document.createElement('div'); goalEl.id = 'v5Goal'; document.body.appendChild(goalEl); let goalTxt = '';
H.onStep((t) => {
  const mv = document.getElementById('makeVeil');
  const hide = () => { arrowEl.style.opacity = 0; goalEl.style.opacity = 0; };
  if (state !== 'walk' || !H.heroPos || (mv && !mv.classList.contains('hidden'))) { hide(); return; }
  const tg = STN.find((x) => !x.read) || (nRead >= NSTN && !giftOpened ? GIFT : null);
  if (!tg) { hide(); return; }
  const d = hd(tg), [px, py, pz] = scr(tg.x, 3, tg.z), W = innerWidth, Hh = innerHeight, cx = W / 2, cy = Hh * 0.52;
  let dx = px - cx, dy = py - cy; if (pz > 1) { dx = -dx; dy = -dy; }
  const on = pz <= 1 && px > 30 && px < W - 30 && py > 100 && py < Hh - 100;
  if (on && d < 24) { hide(); return; }           // the target is in view: the in-world tag takes over
  const k = Math.min((cx - 40) / Math.max(1, Math.abs(dx)), (cy - 110) / Math.max(1, Math.abs(dy))), ang = Math.atan2(dy, dx) * 180 / Math.PI, bob = 1 + 0.08 * Math.sin(t * 5);
  arrowEl.style.transform = `translate(${(cx + dx * k) | 0}px,${(cy + dy * k) | 0}px) translate(-50%,-50%) rotate(${ang.toFixed(1)}deg) scale(${bob.toFixed(3)})`; arrowEl.style.opacity = 0.95;
  const key = tg === GIFT ? 'tGiftGo' : (nRead === 0 && H.heroPos.z < STNZ[0] - 10 ? 'tBack' : 'tNext');
  if (goalTxt !== key + (document.documentElement.lang || '')) { goalTxt = key + (document.documentElement.lang || ''); goalEl.textContent = TT(key); }
  goalEl.style.opacity = 1;
});
let backHint = false;
H.onStep((t) => {
  if (state === 'cover') return;
  for (const s of STN) { const near = hd(s) < 10, p = 0.5 + 0.5 * Math.sin(t * 3 + s.i);
    s.glow.material.opacity += ((s.read ? 0.12 : (near ? 0.65 + 0.3 * p : 0.3 + 0.12 * p)) - s.glow.material.opacity) * 0.15; }
  const all = nRead >= NSTN, gn = all && hd(GIFT) < 12;
  GIFT.glow.material.opacity += ((all && !giftOpened ? (gn ? 0.75 : 0.4) + 0.2 * Math.sin(t * 3) : 0) - GIFT.glow.material.opacity) * 0.12;
});
// ---- taps: envelopes, the gift, the animals (eggs) ----------------------------------------------------------------
const _sp = new THR.Vector3();
const scr = (x, y, z) => { _sp.set(x, y, z).project(H.camera); return [(_sp.x * 0.5 + 0.5) * innerWidth, (-_sp.y * 0.5 + 0.5) * innerHeight, _sp.z]; };
// the critters/objects an egg points at must exist in the world: train, sleigh and robin get a small cut-out standing where the egg is
K.train = () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#2c2a34'); D.rect(g, -1.35, 0.3, 0.5, 0.18, 0.04); D.poly(g, [[-1.45, 0.3], [-1.2, 0.62], [-1.0, 0.3]]);
    g.fillStyle = ink('#b8443a'); D.rect(g, -1.1, 0.42, 1.45, 0.78, 0.2); g.fillStyle = ink(C.gold); D.rect(g, -0.45, 0.42, 0.1, 0.78); D.rect(g, -1.1, 0.7, 1.45, 0.08);
    g.fillStyle = ink('#2c2a34'); D.rect(g, -1.0, 1.15, 0.3, 0.42, 0.03); D.poly(g, [[-1.08, 1.5], [-0.62, 1.5], [-0.7, 1.68], [-1.0, 1.68]]);
    g.fillStyle = ink('#2f6a5a'); D.rect(g, 0.35, 0.42, 0.85, 1.0, 0.05); g.fillStyle = ink('#5a2e24'); D.rect(g, 0.28, 1.4, 1.0, 0.14, 0.04); g.fillStyle = ink('#f5f7fc'); D.ell(g, 0.78, 1.58, 0.52, 0.12);
    g.fillStyle = ink('#ffd98a'); D.rect(g, 0.55, 0.86, 0.45, 0.36, 0.04); g.fillStyle = ink('#2c2a34'); D.rect(g, 0.76, 0.86, 0.04, 0.36);
    g.fillStyle = ink('#2c2a34'); for (const x of [-0.75, -0.2, 0.55]) D.ell(g, x, 0.3, 0.27, 0.27); g.fillStyle = ink(C.gold); for (const x of [-0.75, -0.2, 0.55]) D.ell(g, x, 0.3, 0.1, 0.1);
    g.fillStyle = ink('#f5f7fc'); D.ell(g, -0.1, 1.2, 0.5, 0.08); }, { w: 2.8, h: 1.8, name: 'train' });
K.sleigh = () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#c9a06a'); D.rect(g, -1.1, 0.08, 2.3, 0.09, 0.04); D.ell(g, 1.2, 0.28, 0.1, 0.24, 0.35); D.rect(g, -0.7, 0.12, 0.09, 0.34); D.rect(g, 0.6, 0.12, 0.09, 0.34);
    g.fillStyle = ink('#b8443a'); D.poly(g, [[-1.05, 0.42], [1.0, 0.42], [1.25, 1.0], [0.95, 0.72], [-0.9, 0.72], [-1.15, 1.05]]); g.fillStyle = ink(C.gold); D.rect(g, -1.0, 0.46, 2.0, 0.07);
    g.fillStyle = ink('#3d6e56'); D.ell(g, -0.25, 0.98, 0.42, 0.36); g.fillStyle = ink(C.red); D.rect(g, -0.32, 1.28, 0.14, 0.12, 0.03);
    g.fillStyle = ink(C.blue); D.rect(g, 0.35, 0.72, 0.4, 0.36, 0.03); g.fillStyle = ink(C.gold); D.rect(g, 0.52, 0.72, 0.06, 0.36);
    g.fillStyle = ink('#f5f7fc'); D.ell(g, -0.25, 1.3, 0.3, 0.07); D.ell(g, 0.55, 1.1, 0.24, 0.05); }, { w: 2.6, h: 1.5, name: 'sleigh' });
K.robin = () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#7a5236'); D.rect(g, -0.3, 0, 0.6, 0.3, 0.04); g.fillStyle = ink('#b88a5a'); D.ell(g, 0, 0.3, 0.3, 0.07); g.save(); g.translate(0, 0.32); g.fillStyle = ink('#f5f7fc'); D.ell(g, 0, 0.05, 0.42, 0.1);
    g.fillStyle = ink('#2a1a14'); D.rect(g, -0.07, 0.05, 0.03, 0.18); D.rect(g, 0.07, 0.05, 0.03, 0.18);
    g.fillStyle = ink('#8a6a4a'); D.ell(g, 0, 0.45, 0.32, 0.3); D.ell(g, 0.2, 0.82, 0.19, 0.18); D.poly(g, [[-0.28, 0.42], [-0.62, 0.34], [-0.58, 0.24], [-0.24, 0.3]]);
    g.fillStyle = ink('#e0663a'); D.ell(g, 0.12, 0.42, 0.2, 0.22); D.ell(g, 0.27, 0.78, 0.1, 0.1); g.fillStyle = ink('#6a4a2a'); D.ell(g, -0.1, 0.5, 0.18, 0.12, 0.4);
    g.fillStyle = ink(C.gold); D.poly(g, [[0.36, 0.84], [0.54, 0.79], [0.36, 0.75]]); g.fillStyle = ink('#2a1a14', 'print'); D.ell(g, 0.27, 0.88, 0.03, 0.03); g.restore(); }, { w: 1.3, h: 1.45, name: 'robin' });
const EGGP = {}; for (const [id, x0, z0, sc, yaw] of [['train', -8.5, -6.5, 1.6, 0.25], ['sleigh', 9, -16.5, 1.6, -0.25], ['robin', laneX(8) + 3.8, 8, 1.4, 0.2]]) { const p = placeCritter(x0, z0, id === 'robin' ? 1.1 : 1.8, id); EGGP[id] = p; popup(...K[id](), { x: p[0], z: p[1], scale: sc, yaw }); }
const EGGAT = [['dog', DOG1[0], DOG1[1]], ['cat', CAT1[0], CAT1[1]], ['rabbit', BUN1[0], BUN1[1]], ['deer', -17, -31], ['robin', EGGP.robin[0], EGGP.robin[1]], ['train', EGGP.train[0], EGGP.train[1]], ['sleigh', EGGP.sleigh[0], EGGP.sleigh[1]]];
window.addEventListener('v5tap', (ev) => {
  if (state !== 'walk') return;
  const x = ev.detail.x, y = ev.detail.y, R = Math.max(46, innerHeight * 0.08);
  for (const s of STN) { const [px, py] = scr(s.x, 3.0, s.z); if (Math.hypot(px - x, py - y) < R) { if (hd(s) > 12) { V5.toast(TT('tFar'), 1800); return; } openStation(s); return; } }
  { const [px, py] = scr(GIFT.x, 2.0, GIFT.z); if (Math.hypot(px - x, py - y) < R * 1.2) { if (giftOpened) { if (hd(GIFT) > 13) { V5.toast(TT('tFar'), 1800); return; } state = 'reading'; H.freeze = true; V5.openLetter(() => { state = 'walk'; H.freeze = false; }); return; } if (nRead < NSTN) { V5.toast(TT('tNeedAll'), 2600); return; } if (hd(GIFT) > 13) { V5.toast(TT('tFar'), 1800); return; } openGift(); return; } }
  if (window.__egg) for (const [id, ex, ez] of EGGAT) { const [px, py] = scr(ex, 1.4, ez); if (Math.hypot(px - x, py - y) < R * 0.9 && Math.hypot(H.heroPos.x - ex, H.heroPos.z - ez) < 22) { window.__egg.reveal(id); return; } }
});
function openStation(s) {
  const nxt = STN.find((x) => !x.read); if (nxt && nxt !== s) { V5.toast(TT('tOrder'), 2400); return; }
  state = 'reading'; H.freeze = true; AUD.chime();
  V5.openStation(s.i, () => { if (s.read) { state = 'walk'; H.freeze = false; return; } s.read = true; nRead++; state = 'walk'; H.freeze = false;
    const safe = (fn) => { try { fn(); } catch (e) { window.__v5err = 'stage: ' + (e && e.message || e); console.error(e); } };
    safe(() => V5.setProgress(nRead)); safe(() => setStage(nRead)); safe(() => AUD.lightUp(nRead - 1)); safe(() => V5.toast(TT(nRead < NSTN ? 'tLit' : 'tAll', { n: nRead }), 2800)); });
}
function openGift() {
  state = 'reading'; H.freeze = true;
  V5.openLetter(() => { giftOpened = true; startFinale(); });
}
let stepAcc = 0, lastHx = null, lastHz = 0;
H.onStep(() => { if (!H.heroPos) return; const hp = H.heroPos; if (lastHx !== null && state === 'walk') { stepAcc += Math.hypot(hp.x - lastHx, hp.z - lastHz); if (stepAcc > 1.5) { stepAcc = 0; AUD.crunch(); } } lastHx = hp.x; lastHz = hp.z; });
// ---- fireworks: solid spark spheres with trails and gravity (one Points pool, drawn after the lens blur) ----------
const NP = TIER === 0 ? 520 : 1500, TRL = 1, NT = NP * (TRL + 1);
const pG = new Uint8Array(NP), pV = new Float32Array(NP * 3), pP = new Float32Array(NP * 3), pC = new Float32Array(NP * 3), pL = new Float32Array(NP), pD = new Float32Array(NP), pZ = new Uint8Array(NP).fill(1);
const fwPos = new Float32Array(NT * 3), fwCol = new Float32Array(NT * 3);
const fwGeo = new THR.BufferGeometry(); fwGeo.setAttribute('position', new THR.BufferAttribute(fwPos, 3)); fwGeo.setAttribute('color', new THR.BufferAttribute(fwCol, 3));
const FXS = new THR.Scene(); H.onStep(() => { if (H.post && H.post.overlay !== FXS) H.post.overlay = FXS; });
const sparkTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return new THR.CanvasTexture(c); })();
const skPos = new Float32Array(NP * 9), skCol = new Float32Array(NP * 12), skGeo = new THR.BufferGeometry(); skGeo.setAttribute('position', new THR.BufferAttribute(skPos, 3)); skGeo.setAttribute('color', new THR.BufferAttribute(skCol, 4));
const skMesh = new THR.Mesh(skGeo, new THR.MeshBasicMaterial({ vertexColors: true, transparent: true, depthTest: false, depthWrite: false, side: THR.DoubleSide, fog: false })); skMesh.frustumCulled = false; skMesh.renderOrder = 9;
const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 15); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.72, 'rgba(255,255,255,1)'); gr.addColorStop(0.86, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); const t = new THR.CanvasTexture(c); t.colorSpace = THR.SRGBColorSpace; return t; })();
const fwPts = new THR.Points(fwGeo, new THR.PointsMaterial({ map: dotTex, size: 2.4 * Math.min(devicePixelRatio || 1, 2), sizeAttenuation: false, depthTest: false, vertexColors: true, transparent: true, depthWrite: false, blending: THR.AdditiveBlending, fog: false })); fwPts.frustumCulled = false; fwPts.renderOrder = 10; FXS.add(fwPts); FXS.add(skMesh); FXS.add(TOPSTAR);   // the star rides the overlay scene, so the tilt-shift never blurs it
// undiscovered critters give a quiet glint now and then, so the eggs are easier to notice
const flareTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.globalCompositeOperation = 'lighter';
  let gr = g.createRadialGradient(64, 64, 0, 64, 64, 46); gr.addColorStop(0, 'rgba(255,248,220,1)'); gr.addColorStop(0.18, 'rgba(255,236,180,.75)'); gr.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  for (const [ang, len, al, lw] of [[45, 62, 0.95, 2.4], [135, 62, 0.95, 2.4], [225, 62, 0.95, 2.4], [315, 62, 0.95, 2.4], [0, 40, 0.4, 1.6], [90, 40, 0.4, 1.6], [180, 40, 0.4, 1.6], [270, 40, 0.4, 1.6]]) { const r = ang * Math.PI / 180, ex = 64 + Math.cos(r) * len, ey = 64 + Math.sin(r) * len, lg = g.createLinearGradient(64, 64, ex, ey); lg.addColorStop(0, 'rgba(255,246,214,' + al + ')'); lg.addColorStop(1, 'rgba(255,230,170,0)'); g.strokeStyle = lg; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(64, 64); g.lineTo(ex, ey); g.stroke(); }
  const t = new H.THREE.CanvasTexture(c); t.colorSpace = H.THREE.SRGBColorSpace; return t; })();
const GLINT = new H.THREE.Sprite(new H.THREE.SpriteMaterial({ map: flareTex, color: 0xffecc0, transparent: true, depthWrite: false, depthTest: false, blending: H.THREE.AdditiveBlending, opacity: 0, fog: false })); GLINT.renderOrder = 6; FXS.add(GLINT);
const GSP_N = 8, gspPos = new Float32Array(GSP_N * 3), gspCol = new Float32Array(GSP_N * 3), gspPh = new Float32Array(GSP_N), gspOff = new Float32Array(GSP_N * 3);
const gspGeo = new H.THREE.BufferGeometry(); gspGeo.setAttribute('position', new H.THREE.BufferAttribute(gspPos, 3)); gspGeo.setAttribute('color', new H.THREE.BufferAttribute(gspCol, 3));
const gspPts = new H.THREE.Points(gspGeo, new H.THREE.PointsMaterial({ map: dotTex, size: 3.2 * Math.min(devicePixelRatio || 1, 2), sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, depthTest: false, blending: H.THREE.AdditiveBlending, fog: false })); gspPts.frustumCulled = false; gspPts.renderOrder = 6; gspPts.visible = false; FXS.add(gspPts);
let eggHint = false, glintAt = 6, glintK = -1, glintDur = 1.5, glintBig = 1;
const startGlint = (x, z, big) => { GLINT.position.set(x, 1.5, z); glintK = 0; glintBig = big ? 1.9 : 1; glintDur = big ? 2.4 : 1.6; for (let i = 0; i < GSP_N; i++) { const a = Math.random() * 6.283, r = (0.6 + Math.random() * 1.1) * glintBig; gspOff[i * 3] = Math.cos(a) * r; gspOff[i * 3 + 1] = (Math.random() - 0.3) * 1.6 * glintBig; gspOff[i * 3 + 2] = Math.sin(a) * r; gspPh[i] = Math.random() * 6.28; } };
H.onStep((t, dt) => {
  if (state !== 'walk' || !H.heroPos) { GLINT.material.opacity = 0; gspPts.visible = false; return; }
  if (glintK < 0) { gspPts.visible = false; if (!eggHint) { glintAt = 2; return; } glintAt -= dt; if (glintAt > 0) return;
    const c = EGGAT.filter(([id, ex, ez]) => Math.hypot(H.heroPos.x - ex, H.heroPos.z - ez) < 34); glintAt = 4 + Math.random() * 7; if (!c.length) return;
    const e = c[Math.floor(Math.random() * c.length)]; const [px, py, pz] = scr(e[1], 1.4, e[2]); if (pz > 1 || px < 0 || px > innerWidth || py < 60 || py > innerHeight - 60) return;
    startGlint(e[1], e[2], false); return; }
  glintK += dt / glintDur; if (glintK >= 1) { glintK = -1; GLINT.material.opacity = 0; gspPts.visible = false; return; }
  const s = Math.sin(Math.PI * glintK); GLINT.material.opacity = 0.95 * s; GLINT.scale.setScalar((1.4 + 1.8 * s) * glintBig); GLINT.material.rotation = glintK * 0.6;
  gspPts.visible = true; const gp = GLINT.position;
  for (let i = 0; i < GSP_N; i++) { const tw = Math.max(0, Math.sin(t * 5 + gspPh[i])) * s; gspPos[i * 3] = gp.x + gspOff[i * 3]; gspPos[i * 3 + 1] = gp.y + gspOff[i * 3 + 1]; gspPos[i * 3 + 2] = gp.z + gspOff[i * 3 + 2]; gspCol[i * 3] = tw; gspCol[i * 3 + 1] = tw * 0.92; gspCol[i * 3 + 2] = tw * 0.7; }
  gspGeo.attributes.position.needsUpdate = true; gspGeo.attributes.color.needsUpdate = true;
});

// snow: small soft flecks drawn after the lens blur, so they never swell into white bokeh rings
const SNW_N = TIER === 0 ? 70 : 130, snwPos = new Float32Array(SNW_N * 3), snwSp = new Float32Array(SNW_N * 2);
for (let i = 0; i < SNW_N; i++) { snwPos[i * 3] = (Math.random() - 0.5) * 52; snwPos[i * 3 + 1] = Math.random() * 16; snwPos[i * 3 + 2] = (Math.random() - 0.5) * 52; snwSp[i * 2] = 0.7 + Math.random() * 0.9; snwSp[i * 2 + 1] = Math.random() * 6.28; }
const snwGeo = new H.THREE.BufferGeometry(); snwGeo.setAttribute('position', new H.THREE.BufferAttribute(new Float32Array(SNW_N * 3), 3));
const snwPts = new H.THREE.Points(snwGeo, new H.THREE.PointsMaterial({ map: dotTex, size: 2.3 * Math.min(devicePixelRatio || 1, 2), sizeAttenuation: false, color: 0xffe9cc, transparent: true, opacity: 0.85, blending: H.THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false }));   // additive: a fleck can only lighten what is behind it, never tint it snwPts.frustumCulled = false; snwPts.renderOrder = 5; FXS.add(snwPts);
H.onStep((t, dt) => {
  if (!H.heroPos || state === 'cover') { snwPts.visible = false; return; } snwPts.visible = true;
  const hx = H.heroPos.x, hz = H.heroPos.z, a = snwGeo.attributes.position.array;
  for (let i = 0; i < SNW_N; i++) { const o = i * 3; snwPos[o + 1] -= snwSp[i * 2] * dt; snwPos[o] += (Math.sin(t * 0.6 + snwSp[i * 2 + 1]) * 0.35 + 0.2) * dt; if (snwPos[o + 1] < 0) snwPos[o + 1] += 16;
    let dx = snwPos[o] - hx, dz = snwPos[o + 2] - hz; dx = ((dx + 26) % 52 + 52) % 52 - 26; dz = ((dz + 26) % 52 + 52) % 52 - 26; snwPos[o] = hx + dx; snwPos[o + 2] = hz + dz;
    a[o] = snwPos[o]; a[o + 1] = snwPos[o + 1]; a[o + 2] = snwPos[o + 2]; }
  snwGeo.attributes.position.needsUpdate = true;
});

const FWC = [[1, 0.62, 0.1], [1, 0.12, 0.2], [0.15, 0.55, 1], [1, 0.85, 0.2], [0.75, 0.2, 1], [0.1, 1, 0.55], [1, 0.2, 0.65], [0.1, 0.9, 1]]; let fwI = 0, fwOn = false, fwT = 0;
const flashes = [];
for (let q = 0; q < 4; q++) { const m = new THR.Sprite(new THR.SpriteMaterial({ map: sparkTex, transparent: true, depthTest: false, depthWrite: false, blending: THR.AdditiveBlending, opacity: 0 })); m.visible = false; FXS.add(m); flashes.push(m); }
let flI = 0;
function flash(x, y, z, col) { const m = flashes[flI++ % 4]; m.position.set(x, y, z); m.scale.set(13, 13, 1); m.material.color.setRGB(col[0] * 0.7, col[1] * 0.7, col[2] * 0.7); m.material.opacity = 0.22; m.visible = true; }
H.onStep((t, dt) => { for (const m of flashes) if (m.visible) { m.material.opacity -= dt * 3.2; m.scale.multiplyScalar(1 + dt * 0.5); if (m.material.opacity <= 0) m.visible = false; } });
function fwBurst(x, y, z, kind) {
  const c1 = FWC[Math.floor(Math.random() * FWC.length)], c2 = FWC[Math.floor(Math.random() * FWC.length)], n = TIER === 0 ? 90 : 170;
  kind = kind == null ? [0, 1, 2, 3, 5, 0, 1][Math.floor(Math.random() * 7)] : kind;
  for (let k = 0; k < n; k++) {
    const i = (fwI++) % NP, a = Math.random() * 6.2832, b = Math.acos(2 * Math.random() - 1), sx = Math.sin(b) * Math.cos(a), sy = Math.cos(b), sz = Math.sin(b) * Math.sin(a);
    let sp, c = c1, dec = 0.45, vx, vy, vz;
    if (kind === 1) { sp = 4 + Math.random() * 7; c = [1, 0.6, 0.12]; dec = 0.27; vx = sx * sp; vy = sy * sp * 0.85 + 1.5; vz = sz * sp; }
    else if (kind === 2) { const t = Math.random() * 6.2832, r = Math.sqrt(Math.random()), hx = 16 * Math.sin(t) ** 3, hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); c = [1, 0.4 + Math.random() * 0.2, 0.55]; vx = hx * 0.62 * r; vy = hy * 0.62 * r + 1; vz = (Math.random() - 0.5) * 2.5; }
    else if (kind === 3) { const outer = k % 2 === 0; sp = outer ? 10.5 + Math.random() * 1.5 : 2 + Math.random() * 5; c = outer ? c1 : c2; vx = sx * sp; vy = sy * sp; vz = sz * sp; }
    else if (kind === 4) { const t = (k / n) * 6.2832; sp = 9.5; vx = Math.cos(t) * sp; vy = Math.sin(t) * sp; vz = (Math.random() - 0.5) * 1.2; c = k % 3 === 0 ? c2 : c1; }
    else if (kind === 5) { const e = (k / n) * 5, s0 = Math.floor(e) % 5, f2 = e - Math.floor(e), A0 = Math.PI / 2 + s0 * 4 * Math.PI / 5, A1 = Math.PI / 2 + ((s0 + 1) % 5) * 4 * Math.PI / 5; vx = (Math.cos(A0) * (1 - f2) + Math.cos(A1) * f2) * 9; vy = (Math.sin(A0) * (1 - f2) + Math.sin(A1) * f2) * 9; vz = (Math.random() - 0.5) * 1.2; c = [1, 0.62, 0.08]; }
    else { sp = 3 + Math.random() * 10; c = sp > 9 ? c2 : c1; vx = sx * sp; vy = sy * sp; vz = sz * sp; }
    pP[i * 3] = x; pP[i * 3 + 1] = y; pP[i * 3 + 2] = z; pV[i * 3] = vx; pV[i * 3 + 1] = vy; pV[i * 3 + 2] = vz;
    pL[i] = 1; pG[i] = 0; pD[i] = dec * (0.85 + Math.random() * 0.3); pC[i * 3] = c[0]; pC[i * 3 + 1] = c[1]; pC[i * 3 + 2] = c[2]; pZ[i] = 0; }
  for (let k = 0; k < (TIER === 0 ? 40 : 90); k++) {   // glitter: tiny sharp sparks that twinkle on and off while they drift down
    const i = (fwI++) % NP, a = Math.random() * 6.2832, b = Math.acos(2 * Math.random() - 1), sp = 1.5 + Math.random() * 8, gc = Math.random() < 0.5 ? [1, 0.82, 0.4] : (Math.random() < 0.5 ? c1 : c2);
    pP[i * 3] = x; pP[i * 3 + 1] = y; pP[i * 3 + 2] = z; pV[i * 3] = Math.sin(b) * Math.cos(a) * sp; pV[i * 3 + 1] = Math.cos(b) * sp; pV[i * 3 + 2] = Math.sin(b) * Math.sin(a) * sp;
    pL[i] = 1; pG[i] = 1; pD[i] = 0.24 + Math.random() * 0.2; pC[i * 3] = gc[0]; pC[i * 3 + 1] = gc[1]; pC[i * 3 + 2] = gc[2]; pZ[i] = 0; }
  flash(x, y, z, c1); { const nw = performance.now(); if (nw - (fwBurst._t || 0) > 700) { fwBurst._t = nw; AUD.bang(); } } }
function fwReset() { fwOn = false; pL.fill(0); pZ.fill(1); fwCol.fill(0); fwPos.fill(0); skCol.fill(0); skPos.fill(0); skGeo.attributes.position.needsUpdate = true; skGeo.attributes.color.needsUpdate = true; fwGeo.attributes.position.needsUpdate = true; fwGeo.attributes.color.needsUpdate = true; for (const m of flashes) m.visible = false; }
H.onStep((t, dt) => {
  if (fwOn) { fwT -= dt; if (fwT <= 0) { fwT = 0.16 + Math.random() * 0.3; const m = 1 + (Math.random() < 0.6 ? 1 : 0) + (Math.random() < 0.25 ? 1 : 0); for (let q = 0; q < m; q++) fwBurst(PLAZA.x + (Math.random() - 0.5) * 110, 13 + Math.random() * 17, PLAZA.z - 40 + (Math.random() - 0.5) * 30); } }
  let any = false;
  for (let i = 0; i < NP; i++) {
    const o = i * 4 * 3;
    if (pL[i] <= 0) { if (!pZ[i]) { pZ[i] = 1; any = true; for (let q = 0; q < (TRL + 1) * 3; q++) fwCol[o + q] = 0; for (let q = 0; q < 12; q++) skCol[i * 12 + q] = 0; } continue; }
    any = true; pL[i] -= pD[i] * dt;
    const dr = 1 - 0.8 * dt; pV[i * 3] *= dr; pV[i * 3 + 2] *= dr; pV[i * 3 + 1] = pV[i * 3 + 1] * dr - 5 * dt;
    pP[i * 3] += pV[i * 3] * dt; pP[i * 3 + 1] += pV[i * 3 + 1] * dt; pP[i * 3 + 2] += pV[i * 3 + 2] * dt;
    const f = Math.max(0, pL[i]), gl = pG[i] === 1, fl = gl ? f * (Math.sin(t * 38 + i * 7.3) > 0.1 ? 1.1 : 0.12) : Math.sqrt(f) * (0.85 + 0.3 * Math.random());
    for (let j = 0; j <= TRL; j++) { const q = o + j * 3, k = j * 0.05, m = j === 0 ? 1.25 : Math.pow(0.7, j) * 1.0;
      fwPos[q] = pP[i * 3] - pV[i * 3] * k; fwPos[q + 1] = pP[i * 3 + 1] - pV[i * 3 + 1] * k; fwPos[q + 2] = pP[i * 3 + 2] - pV[i * 3 + 2] * k;
      const w = (j === 0 ? fl : f) * m; fwCol[q] = pC[i * 3] * w * 0.8; fwCol[q + 1] = pC[i * 3 + 1] * w * 0.8; fwCol[q + 2] = pC[i * 3 + 2] * w * 0.8; }
    if (gl) { const k = i * 12; for (let q = 0; q < 12; q++) skCol[k + q] = 0; } else { const vx = pV[i * 3], vy = pV[i * 3 + 1], vz = pV[i * 3 + 2], sp = Math.hypot(vx, vy, vz) + 1e-4, ln = Math.min(0.3 * sp + 0.5, 8), dx = vx / sp, dy = vy / sp, dz = vz / sp, px = pP[i * 3], py = pP[i * 3 + 1], pz = pP[i * 3 + 2], cx = px - H.camera.position.x, cy = py - H.camera.position.y, cz = pz - H.camera.position.z;
      let nx = dy * cz - dz * cy, ny = dz * cx - dx * cz, nz = dx * cy - dy * cx; const nl = Math.hypot(nx, ny, nz) + 1e-6, wd = 0.15 * (0.5 + 0.5 * f); nx = nx / nl * wd; ny = ny / nl * wd; nz = nz / nl * wd;
      const s = i * 9, hm = 0.85 * Math.sqrt(f);
      skPos[s] = px + nx; skPos[s + 1] = py + ny; skPos[s + 2] = pz + nz; skPos[s + 3] = px - nx; skPos[s + 4] = py - ny; skPos[s + 5] = pz - nz; skPos[s + 6] = px - dx * ln; skPos[s + 7] = py - dy * ln; skPos[s + 8] = pz - dz * ln;
      const r0 = pC[i * 3], g0 = pC[i * 3 + 1], b0 = pC[i * 3 + 2]; const k = i * 12; skCol[k] = skCol[k + 4] = r0; skCol[k + 1] = skCol[k + 5] = g0; skCol[k + 2] = skCol[k + 6] = b0; skCol[k + 3] = skCol[k + 7] = Math.min(0.95, hm); skCol[k + 8] = r0; skCol[k + 9] = g0; skCol[k + 10] = b0; skCol[k + 11] = 0; }
  }
  if (any) { fwGeo.attributes.position.needsUpdate = true; fwGeo.attributes.color.needsUpdate = true; skGeo.attributes.position.needsUpdate = true; skGeo.attributes.color.needsUpdate = true; }
});
let finTimers = [], finShift = 0, finShiftTo = 0, finApplied = 0;
H.onStep((t, dt) => {   // the end view: slide the picture down a little (lens shift) so the horizon sits low and the sky takes most of the frame
  const wantShift = finShiftTo > 0 ? finShiftTo : (state === 'walk' || state === 'reading' ? 0.09 + 0.3 * Math.max(0, Math.min(1, (12 - H.view.pitch) / 10)) : 0);   // in the world the frame sits a little lower: more sky, less ground
  finShift += (wantShift - finShift) * Math.min(1, dt * 1.6);
  if (Math.abs(finShift - finApplied) > 0.0005) { finApplied = finShift; if (finShift < 0.002) { finShift = finApplied = 0; H.camera.clearViewOffset(); } else { const W = innerWidth, Hh = innerHeight; H.camera.setViewOffset(W, Hh, 0, -finShift * Hh, W, Hh); } }
});
// ---- finale ------------------------------------------------------------------------------------------------------
// twinkling lights: every string, the tree and the eaves flicker once the long letter is read
const TW_N = TIER === 0 ? 70 : 140, twPos = new Float32Array(TW_N * 3), twCol = new Float32Array(TW_N * 3), twPh = new Float32Array(TW_N); let twOn = false;
{ const r = P2.rng(77);
  for (let i = 0; i < TW_N; i++) {
    let x, y, z; const k = i % 3;
    if (k === 0) { const t = r(), hw = 6.5 * (1 - t * 0.85); x = PLAZA.x + (r() * 2 - 1) * hw; y = 3 + t * 13; z = PLAZA.z + 0.8; }
    else { z = 46 * r() - 10; x = laneX(z) + (r() < 0.5 ? -1 : 1) * (6 + r() * 6); y = 3 + r() * 3.5; }
    twPos[i * 3] = x; twPos[i * 3 + 1] = y; twPos[i * 3 + 2] = z; twPh[i] = r() * 6.283; } }
const twGeo = new THR.BufferGeometry(); twGeo.setAttribute('position', new THR.BufferAttribute(twPos, 3)); twGeo.setAttribute('color', new THR.BufferAttribute(twCol, 3));
const twPts = new THR.Points(twGeo, new THR.PointsMaterial({ map: glowTexV, size: 1.5, vertexColors: true, transparent: true, depthWrite: false, blending: THR.AdditiveBlending, fog: false })); twPts.frustumCulled = false; FXS.add(twPts);
H.onStep((t) => {
  if (!twOn) return;
  const bm = window.__strands; if (bm) for (const mm of bm) mm.forEach((m, j) => { const v = 0.6 + 2.6 * Math.max(0, Math.sin(t * 5.5 + j * 1.9)); m.color.setRGB(v * ([1, 1, 1, 1, 0.62][j]) , v * [0.82, 0.6, 0.94, 0.69, 0.82][j], v * [0.48, 0.42, 0.75, 0.78, 1][j]); });
  for (let i = 0; i < TW_N; i++) { const a = Math.max(0, Math.sin(t * 4 + twPh[i] * 3)) ; const c = [1, 0.8 + 0.2 * Math.sin(twPh[i]), 0.5 + 0.5 * Math.cos(twPh[i] * 2)]; twCol[i * 3] = c[0] * a; twCol[i * 3 + 1] = c[1] * a; twCol[i * 3 + 2] = c[2] * a; }
  twGeo.attributes.color.needsUpdate = true;
});
// foreground light motes: coloured specks drifting across the lens (overlay, unblurred); only in the free-viewing finale
const FG_N = TIER === 0 ? 36 : 80, fgL = new Float32Array(FG_N * 4), fgPos = new Float32Array(FG_N * 3), fgCol = new Float32Array(FG_N * 3); let fgOn = false;
for (let i = 0; i < FG_N; i++) { fgL[i * 4] = Math.random() * 2 - 1; fgL[i * 4 + 1] = Math.random() * 2 - 1; fgL[i * 4 + 2] = 6 + Math.random() * 22; fgL[i * 4 + 3] = Math.random() * 6.283; }
const fgGeo = new THR.BufferGeometry(); fgGeo.setAttribute('position', new THR.BufferAttribute(fgPos, 3)); fgGeo.setAttribute('color', new THR.BufferAttribute(fgCol, 3));
const fgPts = new THR.Points(fgGeo, new THR.PointsMaterial({ map: sparkTex, size: 9 * Math.min(devicePixelRatio || 1, 2), sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, depthTest: false, blending: THR.AdditiveBlending, fog: false })); fgPts.frustumCulled = false; fgPts.renderOrder = 11; FXS.add(fgPts);
const FGM = [[1, 0.8, 0.35], [1, 0.45, 0.7], [0.4, 0.85, 1], [1, 1, 0.9], [0.7, 0.5, 1]], _fv = new THR.Vector3();
let fgA = 0;
H.onStep((t, dt) => {
  fgA += ((fgOn ? 1 : 0) - fgA) * Math.min(1, dt * 1.5); if (fgA < 0.01) { if (fgPts.visible) fgPts.visible = false; return; } fgPts.visible = true;
  const cam = H.camera, th = Math.tan(cam.fov * Math.PI / 360), asp = cam.aspect || 1; cam.updateMatrixWorld();
  for (let i = 0; i < FG_N; i++) { const o = i * 4; fgL[o + 1] -= dt * (0.03 + 0.02 * Math.sin(fgL[o + 3])); fgL[o] += dt * 0.015 * Math.sin(t * 0.5 + fgL[o + 3]); if (fgL[o + 1] < -1.1) { fgL[o + 1] = 1.1; fgL[o] = Math.random() * 2 - 1; } if (fgL[o] > 1.1) fgL[o] = -1.1; if (fgL[o] < -1.1) fgL[o] = 1.1;
    const d = fgL[o + 2]; _fv.set(fgL[o] * d * th * asp, fgL[o + 1] * d * th, -d).applyMatrix4(cam.matrixWorld);
    fgPos[i * 3] = _fv.x; fgPos[i * 3 + 1] = _fv.y; fgPos[i * 3 + 2] = _fv.z;
    const c = FGM[i % FGM.length], a = fgA * (0.35 + 0.65 * Math.max(0, Math.sin(t * 1.6 + fgL[o + 3] * 3))); fgCol[i * 3] = c[0] * a; fgCol[i * 3 + 1] = c[1] * a; fgCol[i * 3 + 2] = c[2] * a; }
  fgGeo.attributes.position.needsUpdate = true; fgGeo.attributes.color.needsUpdate = true;
});
function startFinale() { try { startFinale0(); } catch (e) { window.__v5err = 'finale: ' + (e && e.message || e); console.error(e); } }
function startFinale0() {
  try { if (window.__gc) window.__gc('walk-finish'); } catch (e) {}
  twOn = true; window.__twOn = true; litStage(NF, PLAZA.z);
  state = 'finale'; H.freeze = true; AUD.finale();
  TREE.group.visible = false; TREEF.group.visible = true;
  setStage(NSTN); aurOn = true; fgOn = true; ensureAur(); H.zoomTo(105, 4); finShiftTo = 0.15; try { if (PUFFS && PUFFS.mesh) PUFFS.mesh.visible = false; } catch (e) {}
  finTimers.push(setTimeout(() => { fwOn = true; fwT = 0.2; }, 1800));
  const endOpts = {
    stay: () => { eggHint = true; fwOn = true; state = 'walk'; H.freeze = false; V5.toast(TT('tStay'), 4200); if (V5.showFam) V5.showFam(); if (V5.showDone) V5.showDone(openEnd); },
    again: () => resetJourney() };
  const openEnd = () => { if (V5.hideDone) V5.hideDone(); V5.showEnd(endOpts); };
  // free viewing: fireworks keep going, nothing pops up; a small paper tag lets the visitor close the evening when they like
  finTimers.push(setTimeout(() => { state = 'walk'; H.freeze = false; if (V5.showDone) V5.showDone(openEnd); else openEnd(); }, 6000));
  // people who have seen enough often just close the page: after ~9s of fireworks, open the end card once by itself
  finTimers.push(setTimeout(() => { const ev = document.getElementById('endVeil'); if (autoEnd || (ev && !ev.classList.contains('hidden'))) return; autoEnd = true; if (window.__gc) window.__gc('end-popup-auto'); openEnd(); }, 9000));
}
let giftOpened = false, autoEnd = false;
function resetJourney() {
  eggHint = false; aurOn = false; fgOn = false; giftOpened = false; autoEnd = false; backHint = false; try { if (PUFFS && PUFFS.mesh) PUFFS.mesh.visible = true; } catch (e) {}
  if (V5.hideFam) V5.hideFam(); if (V5.hideDone) V5.hideDone();
  window.__twOn = false; litReset();
  twOn = false; twCol.fill(0); twGeo.attributes.color.needsUpdate = true;
  fwReset(); finTimers.forEach(clearTimeout); finTimers = []; finShiftTo = 0;
  TREE.group.visible = true; TREEF.group.visible = false; 
  STN.forEach((s) => { s.read = false; }); nRead = 0; V5.setProgress(0);
  stFrom = stTo = 0; stK = 0; setStage(0); H.mixMood(MOODS5[0], MOODS5[0], 0); skyMix(0, 0, 0);
  window.__papercraft.place(HX, HZ); H.zoomTo(VDIST, VPITCH); state = 'walk'; H.freeze = false;
}
// ---- from the card into the lane ----------------------------------------------------------------------------------
H.freeze = true;
const SKIPN = Math.min(NSTN, +QS.get('skip') || 0);
V5.onEnter = () => { H.setOpen(true); state = 'dive'; if (V5.showFam) V5.showFam(); if (SKIPN) setTimeout(() => { for (let i = 0; i < SKIPN; i++) STN[i].read = true; nRead = SKIPN; V5.setProgress(SKIPN); window.__papercraft.place(laneX(STN[SKIPN - 1].z), STN[SKIPN - 1].z + 6); setStage(SKIPN); }, 2200); setTimeout(() => { state = 'walk'; H.freeze = false; V5.showTip(); }, 1700); };
const EGGT = {
  zh: { dog: '一只小狗在雪地里等你', cat: '小猫蜷在雪地里看你', rabbit: '兔子叼着胡萝卜跑来了', robin: '知更鸟停在树桩上', deer: '一只小鹿悄悄经过', skate: '冰湖上有人在滑冰', train: '小火车呜呜开过', sleigh: '驯鹿拉着雪橇飞过', star1: '找到一颗金色的星星', star2: '找到一颗银蓝的星星', star3: '找到一颗玫瑰色的星星' },
  ja: { dog: '子犬が雪の中で待っているよ', cat: '子猫が雪の上から見ている', rabbit: 'うさぎがにんじんをくわえて来た', robin: 'こまどりが切り株にとまっている', deer: '鹿がそっと通り過ぎた', skate: '氷の湖でスケートをしている', train: '小さな汽車がポッポと走る', sleigh: 'トナカイのそりが飛んでいく', star1: '金色の星を見つけた', star2: '銀青の星を見つけた', star3: 'バラ色の星を見つけた' },
  en: { dog: 'A puppy waits for you in the snow', cat: 'A kitten watches from the snow', rabbit: 'A rabbit hops over with a carrot', robin: 'A robin sits on the stump', deer: 'A deer quietly passes by', skate: 'Someone skates on the frozen lake', train: 'A little train chugs by', sleigh: 'Reindeer pull a sleigh across the sky', star1: 'You found a golden star', star2: 'You found a silver-blue star', star3: 'You found a rose star' } };
window.__eggWord = { zh: '彩蛋', ja: 'おまけ', en: 'Surprises' }[(document.documentElement.lang || 'zh').slice(0, 2)] || '彩蛋';
// eggs: the cards live in the DOM layer
if (window.EggModule && window.__EGGS) {
  try { window.__egg = EggModule.init({ container: document.getElementById('stage'), getPlayer: () => ({ x: H.heroPos.x, z: H.heroPos.z }), data: window.__EGGS, placements: EGGAT.map(([id, x, z]) => ({ id, x, z, r: 0 })), autoTick: false, hold: 3600, text: EGGT[(document.documentElement.lang || 'zh').slice(0, 2)] || EGGT.zh, onFound: (id) => { try { AUD.egg(Math.max(0, EGGAT.findIndex((e) => e[0] === id))); } catch (e) {} try { const e = EGGAT.find((q) => q[0] === id); if (e) { startGlint(e[1], e[2], true); const cards = document.querySelectorAll('.egg-card'), card = cards[cards.length - 1], [px, py, pz] = scr(e[1], 1.4, e[2]); if (card && pz < 1) { card.style.left = Math.max(150, Math.min(innerWidth - 150, px)) + 'px'; card.style.top = Math.max(200, Math.min(innerHeight - 210, py - 130)) + 'px'; } } } catch (e) {} } }); } catch (e) { console.warn('[egg]', e); }
}

setTimeout(() => { try { ensureAur(); } catch (e) {} }, 4500);
setTimeout(function lazySky() { for (let i = 1; i < 5; i++) if (!skyPlanes[i]) { ensureSky(i); setTimeout(lazySky, 700); return; } }, 3000);
H.start();
setTimeout(() => { if (window.V5 && V5.ready) V5.ready(); }, 400);

// ---- ?debug=nodof,nofx,nosnow,nosmoke,noglow,boost : switch layers off one by one to find a stray white speck -----------------
{ const DBG = (new URLSearchParams(location.search).get('debug') || '').split(','), has = (k) => DBG.includes(k);
  { // placement audit: every placed thing against the footprints of houses, trees, stands and each other
    const FOOT = [...homes.map(([x, z]) => ['house', x, z, 3.4]), ...pines.map(([x, z]) => ['pine', x, z, 1.6]), ['tree', PLAZA.x, PLAZA.z, 2.8], ...STN.map((q, i) => ['stand' + i, q.x, q.z, 1.6])];
    const bad = []; PLACED.forEach((p, i) => { for (const f of FOOT) if (Math.hypot(p[1] - f[1], p[2] - f[2]) < p[3] + f[3] - 0.05) bad.push(p[0] + ' x ' + f[0]); for (let j = 0; j < i; j++) { const q = PLACED[j]; if (Math.hypot(p[1] - q[1], p[2] - q[2]) < p[3] + q[3] - 0.05) bad.push(p[0] + ' x ' + q[0]); } });
    window.__place = { placed: PLACED, overlaps: bad }; if (bad.length) console.warn('[place] overlaps:', bad);
    if (has('place')) { const d = document.createElement('pre'); d.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99;font:11px monospace;background:#000b;color:#9f9;padding:6px;max-height:60vh;overflow:auto;pointer-events:none'; d.textContent = 'placed ' + PLACED.length + ', overlaps ' + bad.length + '\n' + PLACED.map((p) => p[0] + ' (' + p[1].toFixed(1) + ',' + p[2].toFixed(1) + ') r' + p[3] + ' moved ' + p[4].toFixed(1)).join('\n') + (bad.length ? '\nOVERLAP: ' + bad.join(', ') : '\nno overlaps'); document.body.appendChild(d); } }
  H.onStep(() => { if (!H.post) return;
    H.post.o.highlightBoost = has('boost') ? 0.35 : 0.04; if (H.post.dof) H.post.dof.uniforms.uBoost.value = H.post.o.highlightBoost;

    if (!DBG[0]) return;
    if (has('nodof')) H.post.o.maxBlur = 0; if (has('nofx')) FXS.visible = false; if (has('nosnow')) snwPts.visible = false; if (has('nosmoke')) PUFFS.mesh.visible = false;
    if (has('noglow')) H.scene.traverse((o) => { if (o.isSprite && o.material.blending === THR.AdditiveBlending) o.visible = false; }); });

  // phone debug panel (?debug=1): tap the corner button, flip layers off one by one, screenshot the state list
  if (DBG[0]) { const OFF = {}, ORIG = {}, ITEMS = [['dof', '景深 DOF'], ['chroma', '色差 chroma'], ['sharpen', '锐化 sharpen'], ['grain', '颗粒 grain'], ['snow', '雪点 snow'], ['glow', '发光精灵 glow'], ['smoke', '烟 smoke'], ['fx', '粒子/烟花 fx']];
    const btn = document.createElement('button'), box = document.createElement('div');
    btn.textContent = '🛠'; btn.style.cssText = 'position:fixed;right:6px;top:50%;z-index:99999;width:44px;height:44px;border-radius:22px;border:2px solid #fff;background:#000a;color:#fff;font-size:22px';
    box.style.cssText = 'position:fixed;right:56px;top:30%;z-index:99999;background:#000c;color:#fff;font:15px/1.2 sans-serif;padding:8px;border-radius:10px;display:none;min-width:190px';
    const rows = {}; ITEMS.forEach(([k, n]) => { const r = document.createElement('div'); r.style.cssText = 'padding:9px 6px;border-bottom:1px solid #fff3'; const up = () => { r.textContent = n + '：' + (OFF[k] ? '关 OFF' : '开 ON'); r.style.color = OFF[k] ? '#f88' : '#8f8'; }; r.onclick = () => { OFF[k] = !OFF[k]; up(); }; up(); box.appendChild(r); rows[k] = r; });
    btn.onclick = () => { box.style.display = box.style.display === 'none' ? 'block' : 'none'; };
    document.body.appendChild(btn); document.body.appendChild(box);
    H.onStep(() => { const o = H.post && H.post.o; if (!o) return;
      for (const k of ['maxBlur', 'chroma', 'sharpen', 'grain']) if (!(k in ORIG)) ORIG[k] = o[k];
      o.maxBlur = OFF.dof ? 0 : ORIG.maxBlur; o.chroma = OFF.chroma ? 0 : ORIG.chroma; o.sharpen = OFF.sharpen ? 0 : ORIG.sharpen; o.grain = OFF.grain ? 0 : ORIG.grain;
      snwPts.visible = !OFF.snow; FXS.visible = !OFF.fx; if (PUFFS && PUFFS.mesh) PUFFS.mesh.visible = !OFF.smoke && state !== 'cover';
      H.scene.traverse((q) => { if (q.isSprite && q.material.blending === THR.AdditiveBlending) q.visible = !OFF.glow; }); }); }
}
