/* =========================================================
   TUTORIALES · motor de teoría musical
   1) teoría  2) sonido  3) dibujos animados  4) preguntas teóricas
   5) ejercicios prácticos de piano
   Las notas se escriben 'C4', 'F#4', 'Bb3' (Do central = C4).
   Las respuestas se calculan con reglas de teoría.
   ========================================================= */

/* ---------- 1) teoría ---------- */
const LAT = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], USA = 'CDEFGAB', SEMI = [0, 2, 4, 5, 7, 9, 11];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[ri(0, a.length - 1)];
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const acc = a => a > 0 ? '♯'.repeat(a) : '♭'.repeat(-a);
const N = x => { if (typeof x !== 'string') return x; const m = /^([A-G])(#*|b*)(\d?)$/.exec(x); return { s: USA.indexOf(m[1]), a: m[2][0] === '#' ? m[2].length : -m[2].length, o: m[3] === '' ? 4 : +m[3] }; };
const lat = n => { n = N(n); return LAT[n.s] + acc(n.a); }, usa = n => { n = N(n); return USA[n.s] + acc(n.a); };
const dia = n => { n = N(n); return n.o * 7 + n.s; }, midi = n => { n = N(n); return 12 * (n.o + 1) + SEMI[n.s] + n.a; }, pc = n => ((midi(n) % 12) + 12) % 12;
const fromDia = (d, a = 0) => ({ s: d % 7, a, o: Math.floor(d / 7) });
const up = (n, st, se) => { n = N(n); const r = fromDia(dia(n) + st); r.a = midi(n) + se - midi(r); return r; };
const down = (n, st, se) => { n = N(n); const r = fromDia(dia(n) - st); r.a = midi(n) - se - midi(r); return r; };
const octv = (n, k) => { n = N(n); return { s: n.s, a: n.a, o: n.o + k }; };
/* nota de uso común: sin dobles alteraciones ni Mi♯, Si♯, Do♭, Fa♭ */
const nice = n => { n = N(n); return Math.abs(n.a) < 2 && !(n.a === 1 && (n.s === 2 || n.s === 6)) && !(n.a === -1 && (n.s === 0 || n.s === 3)); };
const names = ns => ns.map(lat).join(' – ');

const IV = { '2ª menor': [1, 1], '2ª mayor': [1, 2], '3ª menor': [2, 3], '3ª mayor': [2, 4], '4ª justa': [3, 5], '4ª aumentada': [3, 6], '5ª disminuida': [4, 6], '5ª justa': [4, 7], '5ª aumentada': [4, 8], '6ª menor': [5, 8], '6ª mayor': [5, 9], '7ª disminuida': [6, 9], '7ª menor': [6, 10], '7ª mayor': [6, 11], '8ª justa': [7, 12], '2ª aumentada': [1, 3], '9ª menor': [8, 13], '9ª mayor': [8, 14], '10ª menor': [9, 15], '10ª mayor': [9, 16], '11ª justa': [10, 17], '11ª aumentada': [10, 18], '12ª justa': [11, 19], '13ª menor': [12, 20], '13ª mayor': [12, 21] };
const IV_BAS = ['2ª menor', '2ª mayor', '3ª menor', '3ª mayor', '4ª justa', '5ª justa', '6ª menor', '6ª mayor', '7ª menor', '7ª mayor', '8ª justa'];
const IV_ALT = ['4ª aumentada', '5ª disminuida', '5ª aumentada', '7ª disminuida', '2ª aumentada', '4ª justa', '5ª justa', '3ª menor', '6ª mayor'];
const IV_COM = ['9ª menor', '9ª mayor', '10ª menor', '10ª mayor', '11ª justa', '11ª aumentada', '12ª justa', '13ª menor', '13ª mayor'];

const QL = { // tipo: [nombre, cifrado, intervalos]
  M: ['mayor', '', [[2, 4], [4, 7]]], m: ['menor', 'm', [[2, 3], [4, 7]]], dim: ['disminuido', 'dim', [[2, 3], [4, 6]]], aug: ['aumentado', 'aug', [[2, 4], [4, 8]]],
  sus2: ['sus2', 'sus2', [[1, 2], [4, 7]]], sus4: ['sus4', 'sus4', [[3, 5], [4, 7]]],
  7: ['séptima de dominante', '7', [[2, 4], [4, 7], [6, 10]]], maj7: ['séptima mayor', 'maj7', [[2, 4], [4, 7], [6, 11]]], m7: ['menor séptima', 'm7', [[2, 3], [4, 7], [6, 10]]],
  m7b5: ['semidisminuido', 'm7♭5', [[2, 3], [4, 6], [6, 10]]], dim7: ['séptima disminuida', 'dim7', [[2, 3], [4, 6], [6, 9]]],
  6: ['sexta', '6', [[2, 4], [4, 7], [5, 9]]], add9: ['add9', 'add9', [[2, 4], [4, 7], [8, 14]]],
  9: ['novena de dominante', '9', [[2, 4], [4, 7], [6, 10], [8, 14]]], maj9: ['novena mayor', 'maj9', [[2, 4], [4, 7], [6, 11], [8, 14]]], m9: ['menor novena', 'm9', [[2, 3], [4, 7], [6, 10], [8, 14]]],
  '7b9': ['séptima con ♭9', '7♭9', [[2, 4], [4, 7], [6, 10], [8, 13]]], '7#9': ['séptima con ♯9', '7♯9', [[2, 4], [4, 7], [6, 10], [8, 15]]], 13: ['trecena', '13', [[2, 4], [4, 7], [6, 10], [8, 14], [12, 21]]],
};
/* acorde; inv = inversión (0 fundamental, 1 primera…) */
function chord(r, q = 'M', inv = 0) { let c = [N(r), ...QL[q][2].map(([a, b]) => up(r, a, b))]; for (let i = 0; i < inv; i++) c = [...c.slice(1), octv(c[0], 1)]; return c; }
const cName = (r, q) => lat(r) + ' ' + QL[q][0], cSym = (r, q) => usa(r) + QL[q][1];
const cStr = c => c.map(n => { n = N(n); return USA[n.s] + (n.a > 0 ? '#'.repeat(n.a) : 'b'.repeat(-n.a)) + n.o; }).join('+');

const seven = se => se.map((x, i) => [i, x]);
const SC = {
  'mayor': seven([0, 2, 4, 5, 7, 9, 11]), 'menor natural': seven([0, 2, 3, 5, 7, 8, 10]), 'menor armónica': seven([0, 2, 3, 5, 7, 8, 11]), 'menor melódica': seven([0, 2, 3, 5, 7, 9, 11]),
  'dórica': seven([0, 2, 3, 5, 7, 9, 10]), 'frigia': seven([0, 1, 3, 5, 7, 8, 10]), 'lidia': seven([0, 2, 4, 6, 7, 9, 11]), 'mixolidia': seven([0, 2, 4, 5, 7, 9, 10]), 'locria': seven([0, 1, 3, 5, 6, 8, 10]),
  'lidia dominante': seven([0, 2, 4, 6, 7, 9, 10]), 'alterada': seven([0, 1, 3, 4, 6, 8, 10]),
  'pentatónica mayor': [[0, 0], [1, 2], [2, 4], [4, 7], [5, 9]], 'pentatónica menor': [[0, 0], [2, 3], [3, 5], [4, 7], [6, 10]], 'de blues': [[0, 0], [2, 3], [3, 5], [4, 6], [4, 7], [6, 10]],
  'de tonos enteros': [[0, 0], [1, 2], [2, 4], [3, 6], [4, 8], [6, 10]], 'disminuida': [[0, 0], [1, 2], [2, 3], [3, 5], [4, 6], [5, 8], [5, 9], [6, 11]],
};
const scale = (t, k = 'mayor') => SC[k].map(([a, b]) => up(t, a, b));
const MODES = ['mayor (jónico)', 'dórico', 'frigio', 'lidio', 'mixolidio', 'menor (eólico)', 'locrio'];
const KM = ['C', 'G', 'D', 'A', 'E', 'B', 'F', 'Bb', 'Eb', 'Ab', 'Db'], KM5 = ['C', 'G', 'D', 'F', 'Bb'], Km = ['A', 'E', 'B', 'F#', 'C#', 'D', 'G', 'C', 'F', 'Bb'];
/* posición en el círculo de quintas: + sostenidos, − bemoles */
const fifths = (t, minor) => 'FCGDAEB'.indexOf(USA[N(t).s]) - 1 + 7 * N(t).a - (minor ? 3 : 0);
const altTxt = f => f === 0 ? 'Ninguna' : Math.abs(f) + (f > 0 ? ' sostenido' : ' bemol') + (Math.abs(f) > 1 ? (f > 0 ? 's' : 'es') : '');
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
/* acorde diatónico sobre un grado (0–6) */
function deg(t, d, k = 'mayor', sev) {
  const sc = scale(t, k), at = i => octv(sc[i % 7], Math.floor(i / 7)), ns = [0, 2, 4, 6].slice(0, sev ? 4 : 3).map(i => at(d + i)), iv = ns.slice(1).map(n => midi(n) - midi(ns[0])).join();
  const q = Object.keys(QL).find(q => QL[q][2].map(x => x[1]).join() === iv);
  const small = q && 'm dim m7 m7b5 dim7'.split(' ').includes(q), r = (small ? ROM[d].toLowerCase() : ROM[d]) + (q === 'dim' ? '°' : q === 'aug' ? '+' : q === 'm7b5' ? 'ø7' : q === 'dim7' ? '°7' : sev ? (q === 'maj7' ? 'maj7' : '7') : '');
  return { ns, q, root: ns[0], rom: r };
}
const progStr = (t, ds) => ds.map(d => cStr(deg(t, d).ns.map(n => midi(n) > 76 ? octv(n, -1) : n))).join(' ');

/* ---------- 2) sonido ---------- */
let AC = null, OUT = null, muted = false;
try { muted = localStorage.getItem('tut-mudo') === '1'; } catch (e) { }
function audioOn() {
  try {
    if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createDynamicsCompressor(); OUT.connect(AC.destination); }
    if (AC.state === 'suspended') AC.resume().catch(() => { });
  } catch (e) { }
  return AC;
}
let voices = [];
function tone(m, at = 0, dur = .6, vol = .2, type) {
  if (muted || !audioOn()) return;
  const t = AC.currentTime + at, g = AC.createGain(), f = 440 * Math.pow(2, (m - 69) / 12);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012);
  if (type) { g.gain.setValueAtTime(vol, t + Math.max(.02, dur - .05)); g.gain.linearRampToValueAtTime(.0001, t + dur); }
  else { g.gain.exponentialRampToValueAtTime(vol * .4, t + .3); g.gain.exponentialRampToValueAtTime(.0001, t + dur + .35); }
  g.connect(OUT);
  (type ? [[1, type, 1]] : [[1, 'triangle', 1], [2, 'sine', .32], [3, 'sine', .12], [4, 'sine', .05]]).forEach(([k, ty, v]) => {
    const o = AC.createOscillator(), gg = AC.createGain(); o.type = ty; o.frequency.value = f * k; gg.gain.value = v; o.connect(gg); gg.connect(g); o.start(t); o.stop(t + dur + .4); voices.push(o);
  });
  if (voices.length > 400) voices = voices.slice(-200);
}
function click(at, strong) {
  if (muted || !audioOn()) return;
  const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = strong ? 1600 : 1100;
  g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.0001, t + .05); o.connect(g); g.connect(OUT); o.start(t); o.stop(t + .06); voices.push(o);
}
const FX = {
  ok: () => { tone(76, 0, .12, .12); tone(83, .1, .25, .12); }, bad: () => { tone(50, 0, .3, .14); tone(49, .08, .3, .1); }, move: () => tone(84, 0, .04, .04),
  win: () => [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(m, i * .11, .5, .14)),
};
/* "C4 E4 G4" seguidas · "C4+E4+G4" juntas · "C4:2" dura 2 pulsos · "_" silencio.  También { s, bpm, w (timbre), v (volumen) } */
function seqEv(x) {
  const o = typeof x === 'string' ? { s: x } : x, b = 60 / (o.bpm || 110); let t = 0;
  return o.s.trim().split(/\s+/).map((tk, i) => { const [ns, d] = tk.split(':'), L = (d ? +d : 1) * b, e = { t, d: L, i, m: ns === '_' ? [] : ns.split('+').map(midi), w: o.w, v: o.fade ? o.fade[i] : o.v }; t += L; return e; });
}
/* reproduce eventos e ilumina lo que suena: elementos con data-i y teclas con data-m */
let playId = 0, timers = [];
function stopAll() { playId++; timers.forEach(clearTimeout); timers = []; voices.forEach(o => { try { o.stop(); } catch (e) { } }); voices = []; document.querySelectorAll('.on').forEach(e => e.classList.remove('on')); }
function play(ev, root, done) {
  stopAll(); audioOn(); const id = playId, L0 = .06; let end = 0;
  const later = (s, f) => timers.push(setTimeout(() => { if (id === playId) f(); }, s * 1000));
  ev.forEach(e => {
    if (e.click) click(L0 + e.t, e.click === 2);
    (e.m || []).forEach(m => tone(m, L0 + e.t, e.d * .95, e.v || (e.m.length > 2 ? .13 : .19), e.w));
    end = Math.max(end, e.t + e.d);
    if (!root) return;
    const els = [...(e.i != null ? root.querySelectorAll(`[data-i="${e.i}"]`) : []), ...(e.m || []).flatMap(m => [...root.querySelectorAll(`[data-m="${m}"]`)])];
    later(L0 + e.t, () => els.forEach(x => x.classList.add('on'))); later(L0 + e.t + e.d * .92, () => els.forEach(x => x.classList.remove('on')));
  });
  if (done) later(end + .1, done);
  return end;
}

/* ---------- 3) dibujos (SVG) ---------- */
const INK = '#1d2b4f', svg = (w, h, s, c = '') => `<svg class="dib ${c}" viewBox="0 0 ${w} ${h}" style="--r:${w / h}" role="img" aria-hidden="true">${s}</svg>`;
const ln = (x1, y1, x2, y2, w = 1.3, c = INK) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const tx = (s, x, y, z = 12, c = INK, x2 = '') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="middle" ${x2}>${s}</text>`;
const CLEF = {
  g: (x, y) => `<path d="M${x + 1.5} ${y + 16}Q${x - 5} ${y + 19} ${x - 3.5} ${y + 12.5}L${x + 2} ${y - 49}Q${x + 9} ${y - 56} ${x + 5.5} ${y - 43}Q${x - 11} ${y - 27} ${x - 10.5} ${y - 10}Q${x - 9.5} ${y + 7} ${x + 2} ${y + 5.5}Q${x + 13} ${y + 2} ${x + 11} ${y - 15.5}Q${x + 8} ${y - 24} ${x - .5} ${y - 20}Q${x - 5.5} ${y - 14} ${x - .5} ${y - 8.5}" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
  f: (x, y) => { const f = y - 30; return `<circle cx="${x - 5.5}" cy="${f}" r="3.2" fill="${INK}"/><path d="M${x - 7} ${f - 1}Q${x - 5} ${f - 11} ${x + 4} ${f - 10}Q${x + 14} ${f - 7} ${x + 11} ${f + 6}Q${x + 7} ${f + 20} ${x - 9} ${f + 27}" fill="none" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/><circle cx="${x + 17.5}" cy="${f - 5}" r="1.8" fill="${INK}"/><circle cx="${x + 17.5}" cy="${f + 5}" r="1.8" fill="${INK}"/>`; },
};
const accS = (a, x, y) => a > 0 ? Array.from({ length: a }, (_, k) => { const X = x - k * 8; return `<path d="M${X - 1.8} ${y - 8}V${y + 9}M${X + 1.8} ${y - 9}V${y + 8}" stroke="currentColor" stroke-width="1.2"/><path d="M${X - 4.3} ${y - 2.2}L${X + 4.3} ${y - 4.4}M${X - 4.3} ${y + 4.4}L${X + 4.3} ${y + 2.2}" stroke="currentColor" stroke-width="2.4"/>`; }).join('')
  : a < 0 ? Array.from({ length: -a }, (_, k) => { const X = x - k * 7; return `<path d="M${X - 2.5} ${y - 14}V${y + 5}Q${X + 6} ${y - 1} ${X + 2.8} ${y - 4.6}Q${X} ${y - 6} ${X - 2.5} ${y - 1.5}" fill="none" stroke="currentColor" stroke-width="1.7"/>`; }).join('') : '';
/* pentagrama: { k:'staff', clef:'g'|'f', key:±n, time:'4/4', n:[nota | [notas]], lab:true|[textos] } */
function staff(v) {
  const clef = v.clef || 'g', base = clef === 'g' ? 30 : 18, ns = (v.n || []).map(c => (Array.isArray(c) ? c : [c]).map(N)), y0 = 82;
  let s = '', x = 50;
  const key = v.key || 0, ord = key > 0 ? [38, 35, 39, 36, 33, 37, 34] : [34, 37, 33, 36, 32, 35, 31];
  for (let i = 0; i < Math.abs(key); i++, x += 10) s += `<g class="ap" style="--d:${i}" color="${v.hk ? '#d1451f' : INK}">${accS(Math.sign(key), x, y0 - (ord[i] - (clef === 'f' ? 14 : 0) - base) * 5)}</g>`;
  if (v.time) { const [a, b] = v.time.split('/'); s += tx(a, x + 8, y0 - 22, 23) + tx(b, x + 8, y0 - 1, 23); x += 24; }
  const cw = v.cw || (ns.length > 8 ? 36 : ns.length > 4 ? 42 : 54); x += 8;
  ns.forEach((c, i) => {
    const cx = x + cw * (i + .5); let g = '', shift = false, pa = 0;
    c.forEach((n, j) => {
      const d = dia(n) - base, y = y0 - d * 5; shift = j > 0 && dia(n) - dia(c[j - 1]) === 1 && !shift; const nx = cx + (shift ? 11.5 : 0);
      for (let L = -2; L >= d; L -= 2) g += ln(cx - 11, y0 - L * 5, cx + 11, y0 - L * 5); for (let L = 10; L <= d; L += 2) g += ln(cx - 11, y0 - L * 5, cx + 11, y0 - L * 5);
      g += `<ellipse cx="${nx}" cy="${y}" rx="6.6" ry="4.7" transform="rotate(-20 ${nx} ${y})" fill="currentColor"/>`; if (n.a) { g += accS(n.a, cx - 14 - (pa % 2) * 10, y); pa++; }
    });
    s += `<g class="nt ap" data-i="${i}" style="--d:${i}">${g}</g>`;
    const lb = v.lab === true ? (c.length === 1 ? lat(c[0]) : '') : v.lab && v.lab[i]; if (lb) s += tx(lb, cx, 126, 12.5, '#1c6b45', `class="ap lb" style="--d:${i}"`);
  });
  const w = Math.max(150, x + cw * ns.length + 14); let l = '';
  for (let i = 0; i < 5; i++) l += ln(8, y0 - i * 10, w - 8, y0 - i * 10, 1.1);
  return { h: svg(w, 134, l + CLEF[clef](26, y0) + s), ev: ns.reduce((e, c, i) => { const p = e.length ? e[e.length - 1].t + e[e.length - 1].d : 0; e.push({ t: p, d: c.length > 1 ? 1.1 : .48, i, m: c.map(midi) }); return e; }, []) };
}
/* ritmo: figuras w h q e s, punto «.», silencio «r» delante, tresillo «t» detrás, ligadura «~» detrás, barra «|» */
const FD = { w: 4, h: 2, q: 1, e: .5, s: .25 };
const FN = { w: 'redonda', h: 'blanca', q: 'negra', e: 'corchea', s: 'semicorchea' };
function parseR(str) { let p = 0; return str.trim().split(/\s+/).map(k => { if (k === '|') return { bar: 1, p }; const r = k[0] === 'r', c = k[r ? 1 : 0], dot = k.includes('.'), t = k.includes('t'), o = { r, c, dot, t, tie: k.includes('~'), p, d: FD[c] * (dot ? 1.5 : 1) * (t ? 2 / 3 : 1) }; p += o.d; return o; }); }
const REST = {
  w: (x, y) => `<rect x="${x - 7}" y="${y - 10}" width="14" height="5.5" fill="currentColor"/>${ln(x - 11, y - 10, x + 11, y - 10)}`, h: (x, y) => `<rect x="${x - 7}" y="${y - 5.5}" width="14" height="5.5" fill="currentColor"/>${ln(x - 11, y, x + 11, y)}`,
  q: (x, y) => `<path d="M${x - 3} ${y - 17}L${x + 4} ${y - 8}Q${x - 3} ${y - 3} ${x + 5} ${y + 6}Q${x - 6} ${y + 3} ${x + 1} ${y + 13}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
  e: (x, y) => `<circle cx="${x - 3}" cy="${y - 8}" r="3" fill="currentColor"/><path d="M${x - 3} ${y - 6}Q${x + 3} ${y - 5} ${x + 6} ${y - 10}L${x} ${y + 10}" fill="none" stroke="currentColor" stroke-width="1.9"/>`,
};
REST.s = (x, y) => REST.e(x, y) + `<circle cx="${x - 5}" cy="${y}" r="3" fill="currentColor"/><path d="M${x - 5} ${y + 2}Q${x} ${y + 2} ${x + 3} ${y - 1}" fill="none" stroke="currentColor" stroke-width="1.9"/>`;
function rit(v) {
  const it = parseR(v.f), comp = v.time && /^(6|9|12)\/8$/.test(v.time), beat = comp ? 1.5 : 1, y = 74, top = 34; let x = 16, s = '';
  if (v.time) { const [a, b] = v.time.split('/'); s += tx(a, 26, y - 2, 25) + tx(b, 26, y + 21, 25); x = 50; }
  it.forEach(o => { if (o.bar) { o.x = x + 4; x += 14; } else { o.x = x + 14; x += 22 + 26 * Math.sqrt(o.d) + (o.dot ? 5 : 0); } });
  const w = x + 14; let k = 0;
  it.forEach((o, i) => { // grupos unidos con barra dentro del mismo pulso
    if (o.bar || o.r || 'es'.indexOf(o.c) < 0 || o.g) return; const g = [o], b = Math.floor(o.p / beat + 1e-6);
    for (let j = i + 1; j < it.length && !it[j].bar && !it[j].r && 'es'.includes(it[j].c) && Math.floor(it[j].p / beat + 1e-6) === b; j++) g.push(it[j]);
    g.forEach(z => z.g = g);
  });
  it.forEach((o, i) => {
    if (o.bar) { s += ln(o.x, y - 20, o.x, y + 20, 1.6); return; }
    let g = ''; const X = o.x, sx = X + 6;
    if (o.r) g = REST[o.c](X, y);
    else {
      g = `<ellipse cx="${X}" cy="${y}" rx="7" ry="5" transform="rotate(-20 ${X} ${y})" ${o.c === 'w' || o.c === 'h' ? 'fill="#fffdf4" stroke="currentColor" stroke-width="2.2"' : 'fill="currentColor"'}/>`;
      if (o.c !== 'w') g += `<path d="M${sx} ${y - 2}V${top}" stroke="currentColor" stroke-width="1.8"/>`;
      if (o.g && o.g.length > 1) {
        const n = o.g.indexOf(o), nx = o.g[n + 1], pv = o.g[n - 1]; if (nx) g += `<path d="M${sx - .9} ${top + 2}H${nx.x + 6.9}" stroke="currentColor" stroke-width="5"/>`;
        if (o.c === 's') { if (nx && nx.c === 's') g += `<path d="M${sx} ${top + 10}H${nx.x + 6}" stroke="currentColor" stroke-width="4.4"/>`; else if (!pv || pv.c !== 's') g += `<path d="M${sx} ${top + 10}h${nx ? 9 : -9}" stroke="currentColor" stroke-width="4.4"/>`; }
        if (o.t && n === 0) s += tx('3', (X + o.g[o.g.length - 1].x) / 2 + 6, top - 6, 14);
      } else if ('es'.includes(o.c)) for (let f = 0; f < (o.c === 's' ? 2 : 1); f++) g += `<path d="M${sx} ${top + f * 9}Q${sx + 11} ${top + 9 + f * 9} ${sx + 7} ${top + 20 + f * 9}" fill="none" stroke="currentColor" stroke-width="2"/>`;
      if (o.tie) { const nx = it.slice(i + 1).find(z => !z.bar); if (nx) g += `<path d="M${X + 2} ${y + 10}Q${(X + nx.x) / 2} ${y + 22} ${nx.x - 2} ${y + 10}" fill="none" stroke="currentColor" stroke-width="2"/>`; }
    }
    if (o.dot) g += `<circle cx="${X + 12}" cy="${y - 3}" r="2.2" fill="currentColor"/>`;
    s += `<g class="nt ap" data-i="${k}" style="--d:${k}">${g}</g>`; if (v.lab && v.lab[k]) s += tx(v.lab[k], X, 116, 12, '#1c6b45', 'class="lb"'); o.k = k++;
  });
  const b = 60 / (v.bpm || 84), ev = [], tot = it.reduce((a, o) => a + (o.d || 0), 0), num = v.time ? +v.time.split('/')[0] : 4, bar = comp ? num / 2 : v.time && v.time.endsWith('/8') ? num / 2 : num;
  if (!v.quiet) for (let p = 0; p < tot - .01; p += beat) ev.push({ t: p * b, d: .05, click: Math.abs(p % bar) < .01 ? 2 : 1 });
  let held = null; it.filter(o => !o.bar).forEach(o => { const e = { t: o.p * b, d: o.d * b, i: o.k, m: o.r || held ? [] : [67] }; if (held) { held.d += e.d; } if (!o.r && !held) held = null; ev.push(e); if (o.tie) { if (!held) held = { d: e.d, e }; } else { if (held) held.e.ring = held.d; held = null; } });
  ev.forEach(e => { if (e.ring) { ev.push({ t: e.t, d: e.ring, m: e.m }); e.m = []; } });
  return { h: svg(w, v.lab ? 124 : 104, ln(6, y, w - 6, y, 1) + s), ev };
}
const onsets = f => { let tie = false; return parseR(f).filter(o => { if (o.bar) return false; const ok = !o.r && !tie; tie = !!o.tie; return ok; }).map(o => o.p); };
const lenR = f => parseR(f).reduce((a, o) => a + (o.d || 0), 0);
/* teclado: { k:'keys', n:[notas marcadas], from, to, lab:'lat'|'usa'|'all'|false } */
function keys(v) {
  const marks = (v.n || []).flat().map(N), a = midi(v.from || 'C4'), z = midi(v.to || (marks.some(n => midi(n) > 76) ? 'B5' : 'E5')); let i = 0, wh = '', bl = ''; const W = 30;
  for (let m = a; m <= z; m++) {
    const p = m % 12, b = [1, 3, 6, 8, 10].includes(p), mk = marks.find(n => midi(n) === m), c = `class="tc ${b ? 'ne' : 'bl'}${mk && !v.hide ? ' mk' : ''}" data-m="${m}"`;
    if (b) { const x = i * W - 9; bl += `<g ${c}><rect x="${x}" y="0" width="18" height="72" rx="3"/>${mk && v.lab !== false ? tx(v.lab === 'usa' ? usa(mk) : lat(mk), x + 9, 64, 9, INK, 'class="kl"') : ''}</g>`; }
    else { const x = i * W, s = SEMI.indexOf(p), lb = mk && v.lab !== false ? (v.lab === 'usa' ? usa(mk) : lat(mk)) : v.lab === 'all' ? LAT[s] : ''; wh += `<g ${c}><rect x="${x + .7}" y="0" width="${W - 1.4}" height="116" rx="4"/>${lb ? tx(lb, x + W / 2, 106, 12, INK, 'class="kl"') : ''}</g>`; i++; }
  }
  const ch = v.together; return { h: svg(i * W, 118, wh + bl, 'kb'), ev: ch ? [{ t: 0, d: 1.4, m: marks.map(midi) }] : marks.map((n, j) => ({ t: j * .48, d: .48, m: [midi(n)] })) };
}
/* escalera de tonos y semitonos */
function steps(v) {
  const ns = v.n.map(N), W = 46; let s = '';
  ns.forEach((n, i) => {
    const x = 26 + i * W, y = 116 - i * (86 / (ns.length - 1));
    if (i) { const st = midi(n) - midi(ns[i - 1]), px = x - W, py = 116 - (i - 1) * (86 / (ns.length - 1)), c = st === 1 ? '#d1451f' : '#2a62c9'; s += `<path class="ap" style="--d:${i}" d="M${px} ${py - 17}Q${(x + px) / 2 - 6} ${y - 34} ${x - 6} ${y - 16}" fill="none" stroke="${c}" stroke-width="2.2"/>` + tx(st === 1 ? 'S' : st === 2 ? 'T' : st === 3 ? 'T½' : st, (x + px) / 2 - 7, y - 30, 13, c, `class="ap" style="--d:${i}"`); }
    s += `<g class="es ap" data-i="${i}" style="--d:${i}"><rect x="${x - 17}" y="${y - 14}" width="34" height="28" rx="9"/>${tx(lat(n), x, y + 5, 13.5)}</g>`;
  });
  return { h: svg(52 + (ns.length - 1) * W, 136, s), ev: ns.map((n, i) => ({ t: i * .42, d: .42, i, m: [midi(n)] })) };
}
/* círculo de quintas: { k:'circ', hi:['C','G'] } */
function circ(v) {
  const M = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'], mn = ['A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'Bb', 'F', 'C', 'G', 'D'], hi = v.hi || []; let s = `<circle cx="110" cy="110" r="106" fill="#e9eefb"/><circle cx="110" cy="110" r="66" fill="#fffdf4"/>`;
  M.forEach((k, i) => {
    const a = (i * 30 - 90) * Math.PI / 180, on = hi.includes(k), X = 110 + 86 * Math.cos(a), Y = 110 + 86 * Math.sin(a);
    s += `<g class="cq ap${on ? ' mk' : ''}" data-i="${on ? hi.indexOf(k) : 'x'}" style="--d:${i}"><circle cx="${X}" cy="${Y}" r="17"/>${tx(lat(k), X, Y + 5, 13)}</g>` + tx(lat(mn[i]) + 'm', 110 + 50 * Math.cos(a), 114 + 50 * Math.sin(a), 9.5, '#5b4a8a');
  });
  return { h: svg(220, 220, s + tx(v.t || 'Quintas', 110, 114, 12), 'cu'), ev: hi.map((k, i) => ({ t: i * .7, d: .7, i, m: chord(k).map(midi) })) };
}
/* tarjetas con sonido: { k:'cards', it:[[título, detalle, sonido?]] }; se pueden tocar */
function cards(v) {
  let t = 0; const ev = [];
  const h = v.it.map((c, i) => { if (c[2]) { const e = seqEv(c[2]), L = e.reduce((a, z) => Math.max(a, z.t + z.d), 0); e.forEach(z => ev.push({ ...z, t: z.t + t, i: null })); ev.push({ t, d: L, i, m: [] }); t += L + .35; } return `<${c[2] ? `button class="cd nv ap" data-a="card" data-v="${i}"` : 'div class="cd ap"'} data-i="${i}" style="--d:${i * 2}"><b>${c[0]}</b><span>${c[1]}</span></${c[2] ? 'button' : 'div'}>`; }).join('');
  return { h: `<div class="cds" style="--n:${v.cols || Math.min(4, v.it.length)}">${h}</div>`, ev };
}
/* ondas animadas: { k:'wave', it:[[nombre, frecuencia dibujada, amplitud, sonido]] } */
function wave(v) {
  const r = cards({ it: v.it.map(x => [x[0], '', x[3]]) });
  let i = 0; r.h = r.h.replace(/<span><\/span>/g, () => { const [, f, a, , sh] = v.it[i++]; let d = ''; for (let x = 0; x <= 240; x += 3) { const p = x / 120 * f * Math.PI * 2, y = sh === 'sq' ? Math.sign(Math.sin(p)) : sh === 'saw' ? ((p / Math.PI) % 2) - 1 : Math.sin(p); d += (x ? 'L' : 'M') + x + ' ' + (30 - y * a * 24).toFixed(1); } return `<svg class="ola" viewBox="0 0 120 60" aria-hidden="true"><path d="${d}"/></svg>`; });
  return r;
}
const VIS = { staff, rit, keys, steps, circ, cards, wave };
/* un dibujo o varios: devuelve { h (html), ev (eventos de sonido) } */
function draw(v) {
  if (!v) return { h: '', ev: [] };
  if (Array.isArray(v)) { const d = v.map(draw); return { h: d.map(x => x.h).join(''), ev: d[0].ev }; }
  const r = VIS[v.k](v); if (v.seq) { const e = seqEv(v.seq); r.ev = e; } return r;
}

/* ---------- 4) preguntas teóricas ----------
   Cada generador devuelve una función que crea { q, o:[correcta, …], v?, s?, why? } o null para reintentar. */
const mk = (q, c, pool, x = {}) => { const o = [c]; for (const w of (x.order ? pool : mix(pool))) { if (o.length > 3) break; if (w && !o.includes(w)) o.push(w); } return o.length < (x.min || 4) ? null : { q, o, ...x }; };
const rn = (a = 28, b = 34, al) => { for (; ;) { const n = fromDia(ri(a, b), al && Math.random() < al ? pick([1, -1]) : 0); if (nice(n)) return n; } };
const nat = n => ({ ...n, a: 0 });
const others = n => { const out = []; for (let s = 0; s < 7; s++) for (const a of n.a ? [n.a, 0, -n.a] : [0]) { const z = { s, a, o: 4 }; if (nice(z) && pc(z) !== pc(n)) out.push(z); } return out; };
const near = (n, f) => { const l = others(n).filter(z => { const d = Math.abs(z.s - n.s); return Math.min(d, 7 - d) <= 2; }); return l.map(f); };
const QG = {
  /* banco escrito: [pregunta, correcta, incorrectas…] */
  F: (...rows) => { const f = () => { const [q, ...o] = pick(rows); return { q, o }; }; f.w = Math.max(1, Math.min(3, rows.length / 3)); return f; },
  read: (clef, lo, hi, al) => () => { const n = rn(dia(lo), dia(hi), al); return mk(`¿Qué nota es? (clave de ${clef === 'g' ? 'sol' : 'fa'})`, lat(n), near(n, lat), { v: { k: 'staff', clef, n: [n] }, vr: { k: 'staff', clef, n: [n], lab: true } }); },
  read3: (clef, lo, hi) => () => { const ns = [0, 1, 2].map(() => fromDia(ri(dia(lo), dia(hi)))), sh = k => ns.map((n, i) => fromDia(dia(n) + k[i])); return mk(`Lee estas tres notas (clave de ${clef === 'g' ? 'sol' : 'fa'})`, names(ns), [[1, 1, 1], [-1, -1, -1], [0, 1, 0], [0, 0, -1], [1, 0, 0], [2, 2, 2]].map(k => names(sh(k))), { v: { k: 'staff', clef, n: ns }, vr: { k: 'staff', clef, n: ns, lab: true } }); },
  cif3: () => () => { const ns = [0, 1, 2].map(() => rn(28, 34)), t = ri(0, 1), f = t ? n => n.map(usa).join(' ') : n => n.map(lat).join(' '), g = t ? n => n.map(lat).join(' ') : n => n.map(usa).join(' '); return mk(`¿Cómo se escribe ${g(ns)} ${t ? 'en cifrado americano' : 'con nombres de notas'}?`, f(ns), [[1, 1, 1], [6, 6, 6], [0, 1, 0], [0, 0, 6], [1, 0, 0], [2, 2, 2]].map(k => f(ns.map((n, i) => fromDia(dia(n) + k[i]))))); },
  key: al => () => { const n = rn(28, 37, al); return mk(n.a ? `La tecla marcada es un ${n.a > 0 ? 'sostenido' : 'bemol'}. ¿Cuál?` : '¿Qué nota es la tecla marcada?', lat(n), n.a ? others(n).filter(z => z.a === n.a).map(lat) : near(n, lat), { v: { k: 'keys', n: [n], lab: false }, vr: { k: 'keys', n: [n] } }); },
  orden: () => () => { const s = ri(0, 6), k = pick([1, 2, -1, -2]), r = (s + k + 7) % 7; return mk(Math.abs(k) === 1 ? `¿Qué nota viene justo ${k > 0 ? 'después' : 'antes'} de ${LAT[s]}?` : `Desde ${LAT[s]}, ${k > 0 ? 'sube' : 'baja'} dos notas. ¿A cuál llegas?`, LAT[r], LAT.filter((x, i) => i !== r && i !== s)); },
  cif: al => () => { const n = rn(28, 34, al), z = near(n, x => x), t = ri(0, 1); return t ? mk(`¿Cómo se escribe ${lat(n)} en cifrado americano?`, usa(n), z.map(usa)) : mk(`¿Qué nota es la letra ${usa(n)}?`, lat(n), z.map(lat)); },
  pitch: () => () => { const a = ri(55, 72), d = pick([3, 4, 5, 7, 9, 12]) * pick([1, -1]), m = x => { const z = SEMI.indexOf(x % 12); return z >= 0 ? USA[z] + (Math.floor(x / 12) - 1) : null; }, A = m(a), B = m(a + d); if (!A || !B) return null; return { q: 'Escucha dos sonidos. ¿Cómo es el segundo?', o: d > 0 ? ['Más agudo', 'Más grave'] : ['Más grave', 'Más agudo'], s: `${A}:1.5 ${B}:1.5` }; },
  loud: () => () => { const n = pick(['C4', 'E4', 'G4', 'A4', 'D4']), f = ri(0, 1), l = ri(0, 1); return f ? { q: 'Escucha tres sonidos iguales. ¿Qué cambia entre ellos?', o: ['La intensidad', 'La altura', 'El timbre'], vol: l, s: { s: `${n}:1.2 ${n}:1.2 ${n}:1.2`, fade: l ? [.05, .13, .3] : [.3, .13, .05] } } : { q: 'Escucha dos sonidos. ¿Cuál dura más?', o: l ? ['El primero', 'El segundo'] : ['El segundo', 'El primero'], s: l ? `${n}:3 ${n}:.6` : `${n}:.6 ${n}:3` }; },
  figD: (cs, dot) => () => { const c = pick(cs), d = dot && c !== 's' && Math.random() < .6, r = !d && Math.random() < .3, T = FD[c] * (d ? 1.5 : 1), nm = x => x === .5 ? 'Medio tiempo' : x === .25 ? 'Un cuarto de tiempo' : x === .75 ? 'Tres cuartos de tiempo' : x === 1.5 ? 'Un tiempo y medio' : x === 1 ? '1 tiempo' : x + ' tiempos'; return mk(r ? `¿Cuánto dura el silencio de ${FN[c]}?` : `Si la negra vale 1, ¿cuánto dura una ${FN[c]}${d ? ' con puntillo' : ''}?`, nm(T), [4, 2, 1, .5, 3, 6, 1.5, .25, .75].filter(x => x !== T && (dot || x !== .75)).map(nm), { v: { k: 'rit', f: (r ? 'r' : '') + c + (d ? '.' : ''), quiet: 1 } }); },
  figE: cs => () => { const i = ri(0, cs.length - 2), j = ri(i + 1, cs.length - 1), n = FD[cs[i]] / FD[cs[j]], pl = x => FN[x] + 's'; return mk(`¿Cuántas ${pl(cs[j])} caben en una ${FN[cs[i]]}?`, String(n), ['2', '3', '4', '6', '8', '16', '1'].filter(x => +x !== n)); },
  figN: cs => () => { const c = pick(cs), r = ri(0, 1); return mk(`¿Cómo se llama ${r ? 'este silencio' : 'esta figura'}?`, (r ? 'Silencio de ' : '') + FN[c], Object.keys(FN).filter(x => x !== c).map(x => (r ? 'Silencio de ' : '') + FN[x]), { v: { k: 'rit', f: (r ? 'r' : '') + c, quiet: 1 } }); },
  sum: cells => () => { const f = Array.from({ length: ri(2, 3) }, () => pick(cells)).join(' '), T = lenR(f), fm = x => String(x).replace('.5', '½').replace(/^0/, ''); if (T % .5) return null; return mk('¿Cuántos tiempos suman estas figuras?', fm(T), [T + 1, T - 1, T + .5, T - .5, T + 2].filter(x => x > 0).map(fm), { v: { k: 'rit', f } }); },
  falta: (times, cells) => () => { const time = pick(times), [a, b] = time.split('/').map(Number), B = b === 8 ? a / 2 : a, opt = b === 8 ? ['q.', 'q', 'e', 'h'] : ['h', 'q', 'e', 'h.'], ans = pick(opt); let f = '', T = 0; const need = B - lenR(ans); if (need <= 0) return null; for (let i = 0; i < 40 && T < need; i++) { const c = pick(cells); if (T + lenR(c) <= need + 1e-6) { f += c + ' '; T += lenR(c); } } if (Math.abs(T - need) > 1e-6) return null; const nm = x => `Una ${FN[x[0]]}${x[1] ? ' con puntillo' : ''}`; return mk(`¿Qué figura falta para completar el compás de ${time}?`, nm(ans), opt.map(nm).concat('Una redonda'), { v: { k: 'rit', time, f } }); },
  cual: (times, cells) => () => { const time = pick(times), [a, b] = time.split('/').map(Number), B = b === 8 ? a / 2 : a; let f = '', T = 0; for (let i = 0; i < 60 && T < B; i++) { const c = pick(cells); if (T + lenR(c) <= B + 1e-6) { f += c + ' '; T += lenR(c); } } if (Math.abs(T - B) > 1e-6) return null; return mk('¿En qué compás cabe exactamente este ritmo?', time, times.concat(['2/4', '3/4', '4/4', '5/4']).filter(t => { const [x, y] = t.split('/').map(Number); return (y === 8 ? x / 2 : x) !== B; }), { v: { k: 'rit', f } }); },
  semi: () => () => { const a = rn(28, 34, .4), k = pick([1, 1, 2, 2]), b = up(a, 1, k); if (!nice(b)) return null; return { q: `¿Qué distancia hay entre ${lat(a)} y ${lat(b)}?`, o: k === 1 ? ['Un semitono', 'Un tono', 'Tono y medio'] : ['Un tono', 'Un semitono', 'Tono y medio'], v: { k: 'keys', n: [a, b] } }; },
  enh: () => () => { const n = pick(['C#', 'D#', 'F#', 'G#', 'A#']), z = up(n, 1, 0), t = ri(0, 1), x = t ? N(n) : z, y = t ? z : N(n); return mk(`¿Qué otro nombre tiene ${lat(x)}? (misma tecla)`, lat(y), others(y).filter(q => q.a === y.a && pc(q) !== pc(x)).map(lat), { vr: { k: 'keys', n: [x], lab: false } }); },
  ivN: () => () => { const a = rn(28, 33), k = ri(1, 7), b = fromDia(dia(a) + k), O = ['', '2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª']; return mk(`¿Qué intervalo hay de ${lat(a)} a ${lat(b)}, contando ambas notas?`, O[k], O.filter((x, i) => i && i !== k && Math.abs(i - k) <= 3), { v: { k: 'staff', n: [a, b], lab: true } }); },
  ivQ: list => () => { const c = pick(list), a = rn(28, 33, .35), b = up(a, ...IV[c]); if (!nice(b)) return null; return mk(`¿Qué intervalo forman ${lat(a)} y ${lat(b)}?`, c, list.filter(x => IV[x][1] !== IV[c][1] && Math.abs(IV[x][0] - IV[c][0]) <= 2), { v: { k: 'staff', n: [a, b], lab: true } }); },
  ivUp: list => () => { const c = pick(list), a = rn(28, 33, .3), b = up(a, ...IV[c]); if (!nice(b)) return null; return mk(`¿Qué nota está una ${c} más arriba de ${lat(a)}?`, lat(b), [1, -1].map(k => ({ ...b, a: b.a + k })).filter(nice).map(lat).concat(near(b, lat)), { vr: { k: 'staff', n: [a, b], lab: true } }); },
  ivS: list => () => { const c = pick(list), n = IV[c][1]; return mk(`¿Cuántos semitonos tiene una ${c}?`, String(n), [n + 1, n - 1, n + 2, n - 2, n + 3].filter(x => x > 0).map(String)); },
  ivInv: () => () => { const c = pick(IV_BAS.concat(['4ª aumentada', '5ª disminuida', '7ª disminuida', '2ª aumentada']).filter(x => x !== '8ª justa')), [s, k] = IV[c], inv = Object.keys(IV).find(x => IV[x][0] === 7 - s && IV[x][1] === 12 - k); return mk(`Si inviertes una ${c}, ¿qué intervalo obtienes?`, inv, Object.keys(IV).filter(x => IV[x][0] < 7 && Math.abs(IV[x][0] - IV[inv][0]) <= 1)); },
  ivEar: list => () => { const c = pick(list), a = rn(28, 32), b = up(a, ...IV[c]), h = pick([0, 1]); return mk('Escucha. ¿Qué intervalo suena?', c, list, { min: 2, s: h ? `${cStr([a])}:1.3 ${cStr([b])}:1.3 ${cStr([a, b])}:2` : `${cStr([a])}:1.3 ${cStr([b])}:2`, vr: { k: 'staff', n: [a, b], lab: true } }); },
  ivSim: () => () => { const c = pick(IV_COM), [s, k] = IV[c], sm = Object.keys(IV).find(x => IV[x][0] === s - 7 && IV[x][1] === k - 12); return sm && mk(`¿A qué intervalo simple equivale una ${c}?`, sm, IV_BAS.filter(x => Math.abs(IV[x][0] - s + 7) <= 2)); },
  scMiss: (types, ks) => () => { const t = pick(types), r = pick(ks), sc = scale(r, t); if (!sc.every(nice)) return null; const m = ri(1, sc.length - 1), n = sc[m]; return mk(`${lat(r)} ${t}: ${sc.map((x, i) => i === m ? '¿?' : lat(x)).join(' ')}. ¿Qué nota falta?`, lat(n), [1, -1].map(k => ({ ...n, a: n.a + k })).filter(z => nice(z) && !sc.some(x => pc(x) === pc(z))).map(lat).concat(near(n, x => x).filter(z => !sc.some(x => pc(x) === pc(z))).map(lat), others({ ...n, a: 1 }).filter(z => !sc.some(x => pc(x) === pc(z))).map(lat)), { order: 1, vr: { k: 'staff', n: sc, lab: true } }); },
  scId: (types, ks) => () => { const t = pick(types), r = pick(ks), sc = scale(r, t); if (!sc.every(nice)) return null; return mk('¿Qué escala es?', `${lat(r)} ${t}`, types.map(x => `${lat(r)} ${x}`), { min: 2, v: { k: 'staff', n: sc, lab: true } }); },
  scEar: types => () => { const t = pick(types), r = pick(['C', 'D', 'F', 'G', 'A', 'E']), sc = scale(r, t).concat(octv(r, 1)); return mk('Escucha. ¿Qué escala suena?', t[0].toUpperCase() + t.slice(1), types.map(x => x[0].toUpperCase() + x.slice(1)), { min: 2, s: { s: sc.map(n => cStr([n])).join(' '), bpm: 150 }, vr: { k: 'staff', n: sc, lab: true } }); },
  ks: mi => () => { const m = mi === 2 ? ri(0, 1) : mi, L = m ? Km : KM, r = pick(L), f = fifths(r, m), nm = x => `${lat(x)} ${m ? 'menor' : 'mayor'}`, z = L.filter(x => x !== r); return ri(0, 1) ? mk(`¿Qué tonalidad ${m ? 'menor' : 'mayor'} tiene esta armadura?`, nm(r), z.map(nm), { v: { k: 'staff', key: f, n: [] } }) : mk(`¿Qué alteraciones tiene ${nm(r)}?`, altTxt(f), [f + 1, f - 1, -f || 2, f + 2].map(altTxt), { vr: { k: 'staff', key: f, n: scale(r, m ? 'menor natural' : 'mayor').map(nat) } }); },
  rel: () => () => { const M = pick(KM.slice(0, 10)), m = down(M, 2, 3), t = ri(0, 1); return t ? mk(`¿Cuál es la relativa menor de ${lat(M)} mayor?`, lat(m) + ' menor', Km.map(x => lat(x) + ' menor').concat(lat(M) + ' menor')) : mk(`¿Cuál es la relativa mayor de ${lat(m)} menor?`, lat(M) + ' mayor', KM.map(x => lat(x) + ' mayor')); },
  grN: ks => () => { const r = pick(ks), d = ri(1, 6), G = ['tónica', 'supertónica', 'mediante', 'subdominante', 'dominante', 'superdominante', 'sensible'], sc = scale(r); return ri(0, 1) ? mk(`En ${lat(r)} mayor, ¿qué nota es la ${G[d]} (grado ${ROM[d]})?`, lat(sc[d]), sc.filter((x, i) => i !== d).map(lat)) : mk(`En ${lat(r)} mayor, ¿qué grado es ${lat(sc[d])}?`, `${ROM[d]} (${G[d]})`, G.map((g, i) => `${ROM[i]} (${g})`)); },
  chN: (qs, al = .3) => () => { const q = pick(qs), r = rn(28, 34, al), c = chord(r, q); if (!c.every(nice)) return null; const w = qs.concat(QL[q][2].length === 2 ? ['M', 'm', 'dim', 'aug', 'sus4'] : ['7', 'maj7', 'm7', 'm7b5']).filter(x => x !== q && QL[x][2].length === QL[q][2].length).map(x => chord(r, x)).filter(z => z.every(nice)).map(names); return mk(`¿Qué notas forman ${lat(r)} ${QL[q][0]}${QL[q][1] ? ` (${cSym(r, q)})` : ''}?`, names(c), w, { min: 3, vr: { k: 'staff', n: [c] } }); },
  chId: (qs, al = .3) => () => { const q = pick(qs), r = rn(28, 33, al), c = chord(r, q); if (!c.every(nice)) return null; return mk(`¿Qué acorde es ${names(c)}?`, cName(r, q), qs.map(x => cName(r, x)).concat(qs.length < 4 ? [cName(c[1], 'M'), cName(c[2], 'm'), cName(c[1], 'm')] : []), { v: { k: 'staff', n: [c] } }); },
  chSy: qs => () => { const q = pick(qs), r = rn(28, 34, .3); return ri(0, 1) ? mk(`¿Qué acorde indica el cifrado ${cSym(r, q)}?`, cName(r, q), qs.map(x => cName(r, x)).concat(cName(up(r, 1, 2), q), cName(up(r, 4, 7), q))) : mk(`¿Cómo se cifra ${cName(r, q)}?`, cSym(r, q), qs.map(x => cSym(r, x)).concat(cSym(up(r, 1, 2), q), cSym(up(r, 4, 7), q))); },
  chEar: qs => () => { const q = pick(qs), r = rn(28, 32), c = chord(r, q), cap = s => s[0].toUpperCase() + s.slice(1); return mk('Escucha. ¿Qué tipo de acorde suena?', cap(QL[q][0]), qs.map(x => cap(QL[x][0])), { min: 2, s: `${cStr(c)}:2.4 ${c.map(n => cStr([n])).join(':.6 ')}:.6 ${cStr(c)}:2.4`, vr: { k: 'staff', n: [c], lab: [cName(r, q)] } }); },
  chInv: qs => () => { const q = pick(qs), r = rn(28, 33, .2), n = QL[q][2].length, k = ri(0, n), c = chord(r, q, k); if (!c.every(nice)) return null; const I = ['Estado fundamental', '1ª inversión', '2ª inversión', '3ª inversión']; return ri(0, 1) ? mk(`${cName(r, q)} con ${lat(c[0])} en el bajo. ¿En qué posición está?`, I[k], I, { v: { k: 'staff', n: [c] } }) : mk(`${cName(r, q)} en ${I[k].toLowerCase()}: ¿qué nota va en el bajo?`, lat(c[0]), c.slice(1).map(lat).concat(near(c[0], lat)), { order: 1, vr: { k: 'staff', n: [c] } }); },
  gr: (ks, k = 'mayor', sev) => () => { const r = pick(ks), d = ri(0, 6), all = [0, 1, 2, 3, 4, 5, 6].map(x => deg(r, x, k, sev)), c = all[d], nm = x => sev ? cSym(x.root, x.q) : cName(x.root, x.q); if (!all.every(x => x.q && x.ns.every(nice))) return null; const mo = k === 'mayor' ? 'mayor' : 'menor'; return ri(0, 1) ? mk(`En ${lat(r)} ${mo}, ¿qué acorde es el grado ${c.rom}?`, nm(c), all.map(nm)) : mk(`En ${lat(r)} ${mo}, ¿qué grado es ${nm(c)}?`, c.rom, all.map(x => x.rom)); },
  fun: ks => () => { const r = pick(ks), d = pick([0, 1, 3, 4, 5, 6]), F = ['Tónica', 'Subdominante', 'Tónica', 'Subdominante', 'Dominante', 'Tónica', 'Dominante'], c = deg(r, d); return mk(`En ${lat(r)} mayor, ¿qué función cumple ${cName(c.root, c.q)}?`, F[d], F, { min: 3 }); },
  prog: (ks, ps) => () => { const r = pick(ks), p = pick(ps), nm = z => z.map(d => { const c = deg(r, (d + 7) % 7); return cSym(c.root, c.q); }).join(' – '), sg = p.map(d => deg(r, d).rom).join(' – '); return mk(`¿Qué acordes son ${sg} en ${lat(r)} mayor?`, nm(p), [1, 2, 3, 4, 6].map(k => nm(p.map(d => d + k))), { vr: { k: 'staff', n: p.map(d => deg(r, d).ns) } }); },
  cad: ks => () => { const C = { 'Auténtica (V–I)': [4, 0], 'Plagal (IV–I)': [3, 0], 'Rota (V–vi)': [4, 5], 'Semicadencia (termina en V)': [0, 4] }, k = pick(Object.keys(C)), r = pick(ks), c = C[k].map(d => deg(r, d)); return mk(`En ${lat(r)} mayor, una frase termina ${c.map(x => cSym(x.root, x.q)).join(' → ')}. ¿Qué cadencia es?`, k, Object.keys(C), { s: progStr(r, C[k]).split(' ').join(':2 ') + ':2' }); },
  trans: () => () => { const a = pick(KM5), b = pick(KM.slice(0, 9)), ds = pick([[0, 2, 4], [4, 2, 0], [0, 1, 2], [0, 3, 4], [2, 1, 0], [4, 5, 4]]); if (a === b) return null; const A = scale(a), B = scale(b), w = KM.filter(x => x !== b).map(x => names(ds.map(d => scale(x)[d]))); return mk(`Transporta ${names(ds.map(d => A[d]))} de ${lat(a)} mayor a ${lat(b)} mayor.`, names(ds.map(d => B[d])), w); },
  modo: () => () => { const M = pick(KM.slice(0, 9)), d = ri(1, 6), r = scale(M)[d]; if (!nice(r)) return null; return ri(0, 1) ? mk(`${lat(r)} ${MODES[d]} tiene las mismas notas que…`, lat(M) + ' mayor', KM.map(x => lat(x) + ' mayor')) : mk(`¿Qué modo aparece al tocar la escala de ${lat(M)} mayor desde ${lat(r)}?`, `${lat(r)} ${MODES[d]}`, MODES.map(x => `${lat(r)} ${x}`)); },
  v7de: () => () => { const t = pick(KM.slice(0, 9)), d = ri(1, 5), c = deg(t, d), v = up(c.root, 4, 7); if (!nice(v)) return null; const nm = x => usa(x) + '7'; return ri(0, 1) ? mk(`En ${lat(t)} mayor, ¿cuál es la dominante secundaria V7/${c.rom}?`, nm(v), [1, 2, 3, 4, 5, 6].map(i => up(v, i, [0, 2, 4, 5, 7, 9, 10][i])).filter(nice).map(nm)) : mk(`En ${lat(t)} mayor, ¿a qué acorde quiere resolver ${nm(v)}?`, cSym(c.root, c.q), [0, 1, 2, 3, 4, 5].map(x => deg(t, x)).map(x => cSym(x.root, x.q))); },
  trit: () => () => { const t = pick(['C', 'G', 'D', 'F', 'Bb', 'A', 'Eb']), v = up(t, 4, 7), s = up(t, 1, 1), n = x => usa(x) + '7'; if (!nice(s)) return null; return ri(0, 1) ? mk(`¿Cuál es el sustituto tritonal de ${n(v)}, la dominante de ${lat(t)}?`, n(s), [up(t, 1, 2), up(t, 3, 5), up(t, 5, 8), up(t, 2, 3), up(t, 2, 4)].filter(nice).map(n)) : mk(`En ${lat(t)}, ¿qué acorde reemplaza a V7 en ii – ? – I con bajo cromático?`, n(s), [n(v), n(t), n(up(t, 2, 4)), n(up(t, 3, 5))]); },
  bor: () => () => { const t = pick(['C', 'G', 'D', 'F', 'Bb', 'A', 'E']), L = [['iv', up(t, 3, 5), 'm'], ['♭VI', up(t, 5, 8), 'M'], ['♭VII', up(t, 6, 10), 'M'], ['♭III', up(t, 2, 3), 'M'], ['♭II (napolitano)', up(t, 1, 1), 'M']], c = pick(L); if (!nice(c[1])) return null; const di = [0, 1, 2, 3, 4, 5].map(d => deg(t, d)).map(x => cSym(x.root, x.q)); return ri(0, 1) ? mk(`En ${lat(t)} mayor, ¿qué acorde es ${c[0]}?`, cSym(c[1], c[2]), L.map(x => cSym(x[1], x[2])).concat(cSym(c[1], c[2] === 'M' ? 'm' : 'M'))) : mk(`En ${lat(t)} mayor, ¿cuál de estos acordes es prestado o cromático?`, cSym(c[1], c[2]), di); },
  a6: () => () => { const t = pick(['C', 'G', 'D', 'A', 'E', 'F']), b = up(t, 5, 8), T = octv(t, 1), f = up(t, 3, 6), base = [b, T, octv(f, 1)], K = { Italiana: base, Francesa: [b, T, octv(up(t, 1, 2), 1), octv(f, 1)], Alemana: [b, T, octv(up(t, 2, 3), 1), octv(f, 1)] }, k = pick(Object.keys(K)); if (!K[k].every(nice)) return null; return mk(`En ${lat(t)}, ¿qué sexta aumentada es ${names(K[k])}?`, k, Object.keys(K).concat('Napolitana'), { v: { k: 'staff', n: [K[k]] } }); },
  piv: () => () => { const i = ri(0, 7), a = ['Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'Eb'][i], b = up(a, 4, 7); if (!nice(b)) return null; const A = [0, 1, 2, 3, 4, 5].map(d => deg(a, d)), B = [0, 1, 2, 3, 4, 5].map(d => deg(b, d)), nm = x => cSym(x.root, x.q), Bn = B.map(nm), An = A.map(nm), c = pick(A.filter(x => Bn.includes(nm(x)))); return mk(`¿Qué acorde sirve de pivote (pertenece a ambas) entre ${lat(a)} mayor y ${lat(b)} mayor?`, nm(c), An.filter(x => !Bn.includes(x)).concat(Bn.filter(x => !An.includes(x)))); },
  dosV: () => () => { const t = pick(KM.slice(0, 10)), m = ri(0, 1), S = k => m ? `${usa(up(k, 1, 2))}m7♭5 – ${usa(up(k, 4, 7))}7♭9 – ${usa(k)}m` : `${usa(up(k, 1, 2))}m7 – ${usa(up(k, 4, 7))}7 – ${usa(k)}maj7`; return mk(`¿Cuál es el ${m ? 'iiø – V – i' : 'ii – V – I'} de ${lat(t)} ${m ? 'menor' : 'mayor'}?`, S(t), [up(t, 1, 2), up(t, 3, 5), up(t, 4, 7), down(t, 1, 2)].filter(nice).map(S)); },
  altNota: () => () => { const r = pick(['C', 'G', 'D', 'A', 'E', 'F', 'Bb']), T = { '♭9': [1, 1], '♯9': [1, 3], '9': [1, 2], '♯11': [3, 6], '13': [5, 9], '♭13': [5, 8] }, k = pick(Object.keys(T)), n = up(r, ...T[k]); if (!nice(n)) return null; return mk(`En ${usa(r)}7, ¿qué nota es la ${k}?`, lat(n), Object.keys(T).map(x => up(r, ...T[x])).filter(z => nice(z) && pc(z) !== pc(n)).map(lat).concat(near(n, lat)), { order: 0 }); },
  quart: () => () => { const r = rn(28, 32), c = [r, up(r, 3, 5), up(r, 6, 10)]; if (!c.every(nice)) return null; return mk(`¿Qué acorde por cuartas justas se arma desde ${lat(r)}?`, names(c), [[[2, 4], [4, 7]], [[3, 6], [6, 11]], [[4, 7], [8, 14]], [[2, 3], [4, 7]]].map(x => names([r, ...x.map(i => up(r, ...i))])), { vr: { k: 'staff', n: [c] } }); },
  mov: () => () => { const A = rn(28, 30), B = up(A, 4, 7), K = pick(['Directo', 'Contrario', 'Oblicuo', 'Paralelo']), a = dia(A), b = dia(B), u = pick([1, -1]), z = { Directo: [a + u, b + u * 2], Contrario: [a - u, b + u], Oblicuo: [a, b + u * ri(1, 2)], Paralelo: [a + u, b + u] }[K]; return { q: 'La voz de abajo y la de arriba se mueven así. ¿Qué movimiento es?', o: [K, ...mix(['Directo', 'Contrario', 'Oblicuo', 'Paralelo'].filter(x => x !== K))], v: { k: 'staff', n: [[fromDia(a), fromDia(b)], z.map(d => fromDia(d))], cw: 60 }, why: 'Paralelo: ambas suben o bajan lo mismo. Directo: misma dirección, distinta distancia. Contrario: direcciones opuestas. Oblicuo: una queda quieta.' }; },
};

/* ---------- 5) ejercicios prácticos ----------
   { p:1, q, t:'seq'|'chords'|'rit', … }  seq: midis en orden · chords: lista de { m:[midis], bass } · rit: { f, time, bpm } */
const mids = ns => ns.map(midi);
const lowR = al => { for (; ;) { const n = rn(28, 34, al); if (midi(n) <= 71) return n; } };
const PG = {
  nota: (al, md) => () => { const n = rn(28, 34, al), t = md || pick(['n', 'c']); return { p: 1, q: t === 'c' ? `Toca ${usa(n)} (cifrado americano)` : `Toca ${lat(n)}`, t: 'seq', m: [midi(n)] }; },
  lee: (clef, lo, hi, k = 1, al) => () => { const ns = []; let d = ri(dia(lo), dia(hi)); for (let i = 0; i < k; i++) { ns.push(fromDia(d)); d = Math.max(dia(lo), Math.min(dia(hi), d + pick([-2, -1, 1, 2, 1, -1]))); } if (al && Math.random() < al) { const i = ri(0, k - 1), z = { ...ns[i], a: pick([1, -1]) }; if (nice(z)) ns[i] = z; } return { p: 1, q: k > 1 ? 'Lee y toca estas notas en orden' : 'Lee y toca esta nota', t: 'seq', m: mids(ns), v: { k: 'staff', clef, n: ns }, vr: { k: 'staff', clef, n: ns, lab: true } }; },
  oido: list => () => { const a = N('C4'), c = pick(list), b = up(a, ...IV[c]); return { p: 1, q: 'Suena Do y después otra nota. Toca la segunda', t: 'seq', m: [midi(b)], s: `C4:1.4 ${cStr([b])}:2`, ear: 1 }; },
  iv: list => () => { const c = pick(list), a = lowR(.25), b = up(a, ...IV[c]); if (!nice(b)) return null; return { p: 1, q: `Toca ${lat(a)} y luego una ${c} ascendente`, t: 'seq', m: mids([a, b]), vr: { k: 'staff', n: [a, b], lab: true } }; },
  esc: (types, ks) => () => { const t = pick(types), r = pick(ks), sc = scale(r, t).concat(octv(r, 1)), dn = Math.random() < .25; if (!sc.every(z => Math.abs(z.a) < 2)) return null; const l = dn ? sc.slice().reverse() : sc; return { p: 1, q: `Toca la escala ${/^(de |penta|dismi)/.test(t) ? t + ' de' : t + ' de'} ${lat(r)} ${dn ? 'bajando' : 'subiendo'}, con la octava`, t: 'seq', m: mids(l), vr: { k: 'staff', n: l, lab: true } }; },
  ac: (qs, al = .25, inv) => () => { const q = pick(qs), r = lowR(al), k = inv ? ri(0, QL[q][2].length) : 0, c = chord(r, q, k); if (!c.every(z => Math.abs(z.a) < 2)) return null; const sy = ri(0, 1); return { p: 1, q: `Toca ${sy ? cSym(r, q) : cName(r, q)}${inv ? (k ? ` en ${k}ª inversión (${lat(c[0])} en el bajo)` : ' en estado fundamental') : ''}`, t: 'chords', c: [{ m: mids(c), bass: !!inv }], vr: { k: 'staff', n: [c] } }; },
  gr: (ks, ps, k = 'mayor') => () => { const r = pick(ks), p = pick(ps), cs = p.map(d => deg(r, d, k)); return { p: 1, q: `En ${lat(r)} ${k === 'mayor' ? 'mayor' : 'menor'}, toca ${cs.map(c => c.rom).join(' – ')}`, t: 'chords', c: cs.map(c => ({ m: mids(c.ns) })), vr: { k: 'staff', n: cs.map(c => c.ns), lab: cs.map(c => cSym(c.root, c.q)) } }; },
  lista: f => () => { const x = f(); if (!x || !x.c.every(z => z.every(n => Math.abs(n.a) < 2))) return null; return { p: 1, q: x.q, t: 'chords', c: x.c.map(c => ({ m: mids(c) })), vr: { k: 'staff', n: x.c, lab: x.lab } }; },
  rit: (times, cells, bars = 1, bpm = 76) => () => { const time = pick(times), [a, b] = time.split('/').map(Number), B = b === 8 ? a / 2 : a, un = b === 8 && a % 3 === 0 ? 1.5 : 1; const out = []; for (let k = 0; k < bars; k++) { let f = [], T = 0; for (let i = 0; i < 80 && T < B; i++) { const c = pick(cells), L = lenR(c); if (T + L <= B + 1e-6 && (L >= un || L === un || un === 1)) { f.push(c); T += L; } } if (Math.abs(T - B) > 1e-6) return null; out.push(f.join(' ')); } const f = out.join(' | '); if (onsets(f).length < 3) return null; return { p: 1, q: `Toca este ritmo en ${time} con cualquier tecla`, t: 'rit', f, time, bpm, v: { k: 'rit', f, time, bpm } }; },
};
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const qid = x => hash(x.q + '|' + (x.o ? x.o[0] : JSON.stringify([x.m, x.c, x.f])) + '|' + JSON.stringify(x.v || '') + JSON.stringify(x.s || ''));
/* arma n preguntas distintas entre sí, evitando las ya vistas (seen: lista de ids, las más recientes al final) */
function build(gens, n, seen = []) {
  const bag = gens.flatMap(g => Array.from({ length: Math.round(g.w || 2) }, () => g)), out = [], ids = new Set(), old = new Set(seen); let order = mix(bag), stale = 0;
  for (let i = 0; out.length < n && i < 6000; i++) {
    if (!order.length) order = mix(bag);
    const x = order.pop()(); if (!x) continue; x.id = qid(x);
    if (ids.has(x.id) || (old.has(x.id) && stale < 1500)) { stale++; continue; }
    ids.add(x.id); if (x.o) { x.ok = x.o[0]; x.o = x.o.length === 2 ? x.o.slice().sort() : mix(x.o); } out.push(x);
  }
  return mix(out);
}
if (typeof module !== 'undefined') module.exports = { build, QG, PG };
