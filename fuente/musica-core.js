/* =========================================================
   TRIVIA MUSICAL · teoría, sonido y dibujos
   Las preguntas que se generan aquí se calculan con reglas de
   teoría musical, así la respuesta correcta siempre es exacta.
   Usa ctx, txt, box, ell, wrap, AC, muted y shuffle de comun.js.
   ========================================================= */
const LAT = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
const USN = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const SEMI = [0, 2, 4, 5, 7, 9, 11];
const MAJ = [0, 2, 4, 5, 7, 9, 11];
const mri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mpick = a => a[mri(0, a.length - 1)];
const acc = a => a > 0 ? '#'.repeat(a) : a < 0 ? 'b'.repeat(-a) : '';
/* nota = { s: letra 0..6 (Do..Si), a: alteración -1/0/1, o: octava (Do4 = Do central) } */
const N = (s, a, o) => ({ s: ((s % 7) + 7) % 7, a: a || 0, o: o == null ? 4 : o });
const latN = n => LAT[n.s] + acc(n.a);
const usN = n => USN[n.s] + acc(n.a);
const pc = n => ((SEMI[n.s] + n.a) % 12 + 12) % 12;
const midi = n => 12 * (n.o + 1) + SEMI[n.s] + n.a;
const freq = (m, cents) => 440 * Math.pow(2, (m - 69 + (cents || 0) / 100) / 12);
const dia = n => n.o * 7 + n.s;
const raro = n => (n.s === 2 && n.a === 1) || (n.s === 6 && n.a === 1) || (n.s === 0 && n.a === -1) || (n.s === 3 && n.a === -1) || Math.abs(n.a) > 1;
/* nota que está a cierta distancia (en letras y semitonos) hacia arriba */
function above(n, steps, semis) {
  const s = n.s + steps, o = n.o + Math.floor(s / 7), m = N(s % 7, 0, o);
  m.a = midi(n) + semis - midi(m);
  return m;
}
/* ---------- intervalos ---------- */
const ORD = ['unísono', '2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª'];
const PERF = { 1: 0, 4: 5, 5: 7, 8: 12 }, MAJS = { 2: 2, 3: 4, 6: 9, 7: 11 };
function intervalName(a, b) {
  const num = dia(b) - dia(a) + 1, sem = midi(b) - midi(a);
  if (num < 1 || num > 8) return null;
  let q;
  if (PERF[num] != null) { const d = sem - PERF[num]; q = d === 0 ? 'justa' : d === 1 ? 'aumentada' : d === -1 ? 'disminuida' : null; }
  else { const d = sem - MAJS[num]; q = d === 0 ? 'mayor' : d === -1 ? 'menor' : d === 1 ? 'aumentada' : d === -2 ? 'disminuida' : null; }
  if (!q) return null;
  if (num === 1) return q === 'justa' ? 'unísono' : null;
  if (num === 8 && q === 'justa') return '8ª justa';
  return ORD[num - 1] + ' ' + q;
}
const IVS = [['2ª menor', 1, 1], ['2ª mayor', 1, 2], ['3ª menor', 2, 3], ['3ª mayor', 2, 4], ['4ª justa', 3, 5], ['4ª aumentada', 3, 6], ['5ª disminuida', 4, 6], ['5ª justa', 4, 7], ['6ª menor', 5, 8], ['6ª mayor', 5, 9], ['7ª menor', 6, 10], ['7ª mayor', 6, 11], ['8ª justa', 7, 12]];
/* ---------- tonalidades y escalas ---------- */
const KEYS = [[0, 0], [4, 0], [3, 0], [1, 0], [5, 0], [2, 0], [6, -1], [2, -1], [5, -1]].map(([s, a]) => N(s, a, 4)); // Do Sol Fa Re La Mi Sib Mib Lab
const KEYS_EASY = KEYS.slice(0, 4);
function scale(t) { return MAJ.map((x, i) => above(t, i, x)); }
function keySig(t) { const sc = scale(t), sh = sc.filter(n => n.a > 0).length, fl = sc.filter(n => n.a < 0).length; return { sh, fl }; }
/* ---------- acordes ---------- */
const TRI = { Mayor: [4, 7], Menor: [3, 7], Disminuido: [3, 6], Aumentado: [4, 8] };
const SEV = { 'Séptima de dominante': [4, 7, 10], 'Séptima mayor': [4, 7, 11], 'Menor séptima': [3, 7, 10] };
function chord(root, ints) { return [root, ...ints.map((x, i) => above(root, (i + 1) * 2, x))]; }
function triadQ(ns) { const t = midi(ns[1]) - midi(ns[0]), f = midi(ns[2]) - midi(ns[0]); for (const k in TRI) if (TRI[k][0] === t && TRI[k][1] === f) return k; return null; }
const SUF_LAT = { Mayor: '', Menor: 'm', Disminuido: ' dism.', Aumentado: ' aum.' };
const SUF_US = { Mayor: '', Menor: 'm', Disminuido: 'dim', Aumentado: 'aug' };
const chordLat = (r, q) => latN(r) + SUF_LAT[q];
const chordUs = (r, q) => usN(r) + SUF_US[q];
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
function degreeChord(t, d) { const sc = scale(t), ns = [sc[d], sc[(d + 2) % 7], sc[(d + 4) % 7]].map((n, i) => i && dia(n) < dia(sc[d]) ? N(n.s, n.a, n.o + 1) : n); const q = triadQ(ns); return { root: sc[d], q, ns }; }
const romanOf = (d, q) => q === 'Mayor' ? ROM[d] : q === 'Menor' ? ROM[d].toLowerCase() : q === 'Disminuido' ? ROM[d].toLowerCase() + '°' : ROM[d] + '+';
const keyName = t => latN(t) + ' mayor';
/* ---------- ayudantes para armar alternativas ---------- */
const RARE = /^(Mi#|Si#|Dob|Fab|E#|B#|Cb|Fb)( |$)/;
function opts(correct, pool, n) {
  const out = [correct], seen = new Set([correct]);
  pool = pool.filter(x => !RARE.test(x));
  for (const x of shuffle(pool.slice())) { if (out.length >= (n || 4)) break; if (!seen.has(x)) { seen.add(x); out.push(x); } }
  return out;
}
const join = ns => ns.map(latN).join(' – ');

/* =========================================================
   SONIDO (un piano sencillo hecho con osciladores)
   ========================================================= */
function pianoNote(f, at, dur, vol) {
  if (!AC || muted) return;
  const t = AC.currentTime + at, g = AC.createGain();
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol || .22, t + .015); g.gain.exponentialRampToValueAtTime((vol || .22) * .35, t + .35); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  g.connect(AC.destination);
  [[1, 'triangle', 1], [2, 'sine', .35], [3, 'sine', .12]].forEach(([k, type, v]) => {
    const o = AC.createOscillator(), gg = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f * k, t); gg.gain.value = v;
    o.connect(gg); gg.connect(g); o.start(t); o.stop(t + dur + .05);
  });
}
/* ev: lista de [inicio en segundos, frecuencia, duración] */
function playEv(ev) { audioInit(); ev.forEach(([at, f, d]) => pianoNote(f, at, d, .2)); }
const seqEv = (fs, gap, dur) => fs.map((f, i) => [i * gap, f, dur || gap * 1.1]);

/* =========================================================
   DIBUJOS: pentagrama, figuras, teclado y parlante
   ========================================================= */
function gClef(x, y0, ls) {
  // y0 = línea inferior del pentagrama, ls = distancia entre líneas
  const gy = y0 - ls; // línea de Sol
  ctx.save(); ctx.strokeStyle = '#1d2b4f'; ctx.lineWidth = ls * .2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x + ls * .15, y0 + ls * 1.6);
  ctx.quadraticCurveTo(x - ls * .5, y0 + ls * 1.9, x - ls * .35, y0 + ls * 1.25);
  ctx.lineTo(x + ls * .2, y0 - ls * 4.9);
  ctx.quadraticCurveTo(x + ls * .9, y0 - ls * 5.6, x + ls * .55, y0 - ls * 4.3);
  ctx.quadraticCurveTo(x - ls * 1.1, y0 - ls * 2.7, x - ls * 1.05, gy);
  ctx.quadraticCurveTo(x - ls * .95, y0 + ls * .7, x + ls * .2, y0 + ls * .55);
  ctx.quadraticCurveTo(x + ls * 1.3, y0 + ls * .2, x + ls * 1.1, gy - ls * .55);
  ctx.quadraticCurveTo(x + ls * .8, gy - ls * 1.4, x - ls * .05, gy - ls * 1);
  ctx.quadraticCurveTo(x - ls * .55, gy - ls * .4, x - ls * .05, gy + ls * .15);
  ctx.stroke(); ctx.restore();
}
function fClef(x, y0, ls) {
  const fy = y0 - ls * 3; // línea de Fa
  ctx.save(); ctx.strokeStyle = '#1d2b4f'; ctx.fillStyle = '#1d2b4f'; ctx.lineWidth = ls * .26; ctx.lineCap = 'round';
  ell(x - ls * .55, fy, ls * .32, ls * .32, '#1d2b4f');
  ctx.beginPath(); ctx.moveTo(x - ls * .7, fy - ls * .1);
  ctx.quadraticCurveTo(x - ls * .5, fy - ls * 1.1, x + ls * .4, fy - ls * 1);
  ctx.quadraticCurveTo(x + ls * 1.4, fy - ls * .7, x + ls * 1.1, fy + ls * .6);
  ctx.quadraticCurveTo(x + ls * .7, fy + ls * 2, x - ls * .9, fy + ls * 2.7);
  ctx.stroke();
  ell(x + ls * 1.75, fy - ls * .5, ls * .17, ls * .17, '#1d2b4f'); ell(x + ls * 1.75, fy + ls * .5, ls * .17, ls * .17, '#1d2b4f');
  ctx.restore();
}
function accGlyph(a, x, y, ls, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = ls * .14; ctx.lineCap = 'round';
  if (a > 0) {
    ctx.beginPath(); ctx.moveTo(x - ls * .2, y - ls * 1.1); ctx.lineTo(x - ls * .2, y + ls * 1.2); ctx.moveTo(x + ls * .2, y - ls * 1.2); ctx.lineTo(x + ls * .2, y + ls * 1.1); ctx.stroke();
    ctx.lineWidth = ls * .26; ctx.beginPath(); ctx.moveTo(x - ls * .45, y - ls * .25); ctx.lineTo(x + ls * .45, y - ls * .45); ctx.moveTo(x - ls * .45, y + ls * .45); ctx.lineTo(x + ls * .45, y + ls * .25); ctx.stroke();
  } else if (a < 0) {
    ctx.beginPath(); ctx.moveTo(x - ls * .3, y - ls * 1.8); ctx.lineTo(x - ls * .3, y + ls * .5);
    ctx.quadraticCurveTo(x + ls * .7, y - ls * .1, x + ls * .3, y - ls * .5); ctx.quadraticCurveTo(x, y - ls * .7, x - ls * .3, y - ls * .2); ctx.stroke();
  }
  ctx.restore();
}
/* spec: { clef: 'sol' | 'fa', notes: [nota], chord: bool, cols: [color] } */
function drawStaff(x, y, w, h, spec, revealed) {
  box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
  const ls = Math.min(h / 10, w / 14), y0 = y + h / 2 + ls * 2, base = spec.clef === 'fa' ? 18 : 30; // Sol2 / Mi4 en la línea inferior
  ctx.strokeStyle = '#1d2b4f'; ctx.lineWidth = Math.max(1.5, ls * .1);
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + ls * .8, y0 - i * ls); ctx.lineTo(x + w - ls * .8, y0 - i * ls); ctx.stroke(); }
  if (spec.clef === 'fa') fClef(x + ls * 2.1, y0, ls); else gClef(x + ls * 2.2, y0, ls);
  const ns = spec.notes, n = ns.length, x0 = x + ls * 5.2, xw = x + w - ls * 1.6 - x0;
  ns.forEach((nt, i) => {
    const d = dia(nt) - base, ny = y0 - d * ls / 2;
    const nx = spec.chord ? x0 + xw / 2 + (i > 0 && dia(nt) - dia(ns[i - 1]) === 1 ? ls * 1.2 : 0) : n === 1 ? x0 + xw / 2 : x0 + xw * (i + .5) / n;
    ctx.strokeStyle = '#1d2b4f'; ctx.lineWidth = Math.max(1.5, ls * .12);
    for (let L = -2; L >= d; L -= 2) { ctx.beginPath(); ctx.moveTo(nx - ls * 1, y0 - L * ls / 2); ctx.lineTo(nx + ls * 1, y0 - L * ls / 2); ctx.stroke(); }
    for (let L = 10; L <= d; L += 2) { ctx.beginPath(); ctx.moveTo(nx - ls * 1, y0 - L * ls / 2); ctx.lineTo(nx + ls * 1, y0 - L * ls / 2); ctx.stroke(); }
    const col = spec.cols && spec.cols[i] || '#1d2b4f';
    ctx.save(); ctx.translate(nx, ny); ctx.rotate(-.35); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, ls * .68, ls * .48, 0, 0, 7); ctx.fill(); ctx.restore();
    if (nt.a) accGlyph(nt.a, nx - ls * 1.5, ny, ls, col);
    if (!spec.chord || i === n - 1) {
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, ls * .13); ctx.beginPath();
      if (spec.chord) { const lo = y0 - (dia(ns[0]) - base) * ls / 2; ctx.moveTo(nx + ls * .62, lo - ls * .1); ctx.lineTo(nx + ls * .62, ny - ls * 3.3); }
      else if (d < 4) { ctx.moveTo(nx + ls * .62, ny - ls * .1); ctx.lineTo(nx + ls * .62, ny - ls * 3.4); }
      else { ctx.moveTo(nx - ls * .62, ny + ls * .1); ctx.lineTo(nx - ls * .62, ny + ls * 3.4); }
      ctx.stroke();
    }
    if (revealed && spec.labels) txt(spec.labels[i], nx, y + h - 12, Math.max(16, ls * 1.1), '#2a7a3b');
  });
}
/* fila de nombres de notas con un hueco */
function noteRow(x, y, w, h, row, gap, fillTxt) {
  box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
  const n = row.length, cw = (w - 20) / n, bh = Math.min(h * .5, cw * 1.1);
  row.forEach((s, i) => {
    const cx = x + 10 + cw * (i + .5), cy = y + h / 2, g = i === gap;
    box(cx - cw / 2 + 3, cy - bh / 2, cw - 6, bh, 10, g ? (fillTxt ? '#2ec27e' : '#ffd23f') : '#e6ecf7');
    fitTxt(g ? (fillTxt || '?') : s, cx, cy + 2, Math.min(30, cw * .42), cw - 10, '#1d2b4f');
  });
}
/* figuras rítmicas: 4 redonda, 2 blanca, 1 negra, .5 corchea, .25 semicorchea */
function figure(v, x, y, s, dot, col) {
  col = col || '#1d2b4f';
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = s * .12; ctx.lineCap = 'round';
  ctx.translate(x, y); ctx.save(); ctx.rotate(-.35); ctx.beginPath(); ctx.ellipse(0, 0, s * .55, s * .38, 0, 0, 7);
  if (v >= 2) { ctx.lineWidth = s * .14; ctx.stroke(); } else ctx.fill();
  ctx.restore();
  if (v < 4) {
    ctx.lineWidth = s * .1; ctx.beginPath(); ctx.moveTo(s * .5, -s * .1); ctx.lineTo(s * .5, -s * 2.6); ctx.stroke();
    const flags = v === .5 ? 1 : v === .25 ? 2 : 0;
    for (let k = 0; k < flags; k++) { ctx.beginPath(); ctx.moveTo(s * .5, -s * 2.6 + k * s * .55); ctx.quadraticCurveTo(s * 1.4, -s * 1.9 + k * s * .55, s * 1.05, -s * 1.15 + k * s * .55); ctx.stroke(); }
  }
  if (dot) ell(s * 1.05, s * .05, s * .14, s * .14, col);
  ctx.restore();
}
function drawFigures(x, y, w, h, list) {
  box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
  const n = list.length, s = Math.min(h / 4.2, w / (n * 2.6));
  list.forEach((f, i) => {
    const cx = x + w * (i + .5) / n;
    if (f === '+') txt('+', cx, y + h * .55, s * 1.6, '#1d2b4f');
    else if (f === '=') txt('=', cx, y + h * .55, s * 1.6, '#1d2b4f');
    else figure(f.v, cx - s * .2, y + h * .72, s, f.dot);
  });
}
/* teclado de una octava y media; marca: { nombre de tecla: color } */
function drawKeys(x, y, w, h, marks, labels) {
  box(x, y, w, h, 18, '#2b2f45');
  const nW = 10, kw = (w - 24) / nW, ky = y + 12, kh = h - 24;
  for (let i = 0; i < nW; i++) {
    const kx = x + 12 + i * kw, nt = N(i, 0, 4 + Math.floor(i / 7)), key = latN(nt) + nt.o;
    box(kx + 1, ky, kw - 2, kh, 6, marks && marks[key] || '#fff', 'rgba(0,0,0,.3)', 2);
    if (labels && labels[key]) txt(labels[key], kx + kw / 2, ky + kh - 22, Math.min(26, kw * .45), '#1d2b4f');
  }
  for (let i = 0; i < nW - 1; i++) { if (i % 7 === 2 || i % 7 === 6) continue; const kx = x + 12 + (i + 1) * kw - kw * .3; box(kx, ky, kw * .6, kh * .58, 4, '#1b1d2b'); }
}
function speaker(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#1d2b4f';
  ctx.beginPath(); ctx.moveTo(-s * .9, -s * .35); ctx.lineTo(-s * .4, -s * .35); ctx.lineTo(s * .15, -s * .85); ctx.lineTo(s * .15, s * .85); ctx.lineTo(-s * .4, s * .35); ctx.lineTo(-s * .9, s * .35); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1d2b4f'; ctx.lineWidth = s * .13; ctx.lineCap = 'round';
  for (let k = 1; k <= 3; k++) { ctx.globalAlpha = t > 0 ? .35 + .65 * Math.max(0, Math.sin(t * 8 - k)) : .5; ctx.beginPath(); ctx.arc(s * .2, 0, s * (.35 + k * .3), -.7, .7); ctx.stroke(); }
  ctx.restore();
}
/* puntos que se iluminan mientras suena cada nota */
function dotsTimeline(x, y, w, ev, el, labels, revealed, correct) {
  const n = ev.length, r = Math.min(34, w / (n * 2.8));
  ev.forEach(([at, , d], i) => {
    const cx = x + w * (i + .5) / n, on = el >= at && el < at + d * .8;
    let col = on ? '#ffd23f' : '#dfe6f3';
    if (revealed && i === correct) col = '#2ec27e';
    ell(cx, y, r * (on ? 1.15 : 1), r * (on ? 1.15 : 1), col);
    txt(labels ? labels[i] : String(i + 1), cx, y + 2, r * .95, '#1d2b4f');
  });
}

/* =========================================================
   GENERADORES por tema: devuelven { q, o, pic?, snd?, fixed? }
   pic(x, y, w, h, revealed, el): dibuja la imagen de la pregunta
   snd(): toca el sonido y devuelve su duración
   ========================================================= */
const NAT_SH = [0, 1, 3, 4, 5], NAT_FL = [1, 2, 4, 5, 6]; // letras que aceptan # o b sin nombres raros
function randNote(lo, hi, alter) {
  for (;;) { const d = mri(lo, hi), n = N(d % 7, 0, Math.floor(d / 7)); if (alter && Math.random() < .35) { n.a = Math.random() < .5 ? 1 : -1; if (raro(n)) n.a = 0; } return n; }
}
function noteOpts(n) {
  const sameKind = [];
  for (let s = 0; s < 7; s++) { sameKind.push(LAT[s]); if (n.a > 0 && NAT_SH.includes(s)) sameKind.push(LAT[s] + '#'); if (n.a < 0 && NAT_FL.includes(s)) sameKind.push(LAT[s] + 'b'); }
  const near = [LAT[(n.s + 1) % 7], LAT[(n.s + 6) % 7], LAT[(n.s + 2) % 7]].map(x => x + acc(n.a)).filter(x => sameKind.includes(x));
  return opts(latN(n), near.concat(near, sameKind.filter(x => x !== latN(n))));
}
function genNotas(lv) {
  const bass = lv && Math.random() < .3;
  const n = bass ? randNote(16, 28, false) : lv ? randNote(26, 43, true) : randNote(28, 39, false);
  return { q: `¿Qué nota es esta? (clave de ${bass ? 'fa' : 'sol'})`, o: noteOpts(n), pic: (x, y, w, h, rv) => drawStaff(x, y, w, h, { clef: bass ? 'fa' : 'sol', notes: [n], labels: [latN(n)] }, rv) };
}
function genNomen(lv) {
  const t = lv ? mri(0, 5) : mri(0, 1);
  if (t <= 1) {
    const n = N(mri(0, 6), 0, 4);
    if (t === 0) return { q: `¿Cómo se escribe ${latN(n)} en notación americana?`, o: opts(usN(n), [USN[(n.s + 1) % 7], USN[(n.s + 6) % 7], USN[(n.s + 5) % 7], USN[(n.s + 2) % 7], ...USN]) };
    return { q: `En notación americana, ¿qué nota es la letra ${usN(n)}?`, o: opts(latN(n), [LAT[(n.s + 1) % 7], LAT[(n.s + 6) % 7], LAT[(n.s + 2) % 7], ...LAT]) };
  }
  const n = randNote(28, 34, false); n.a = Math.random() < .5 ? 1 : -1; if (raro(n)) n.a = -n.a; if (raro(n)) n.a = 0;
  const alt = a => N(n.s, a, 4), nb = N(n.s + 1, n.a, 4);
  if (t === 2) return { q: `¿Cómo se escribe ${latN(n)} en notación americana?`, o: opts(usN(n), [usN(alt(-n.a || 1)), usN(alt(0)), usN(nb), usN(N(n.s + 6, n.a, 4))]) };
  if (t === 3) return { q: `¿Qué nota es ${usN(n)} en notación latina?`, o: opts(latN(n), [latN(alt(-n.a || 1)), latN(alt(0)), latN(nb), latN(N(n.s + 6, n.a, 4))]) };
  const q = mpick(['Mayor', 'Menor']), r = N(mri(0, 6), mpick([0, 0, 1, -1]), 4); if (raro(r)) r.a = 0;
  if (t === 4) return { q: `¿Qué acorde es ${chordUs(r, q)} en notación latina?`, o: opts(latN(r) + ' ' + q.toLowerCase(), [latN(r) + ' ' + (q === 'Mayor' ? 'menor' : 'mayor'), latN(N(r.s + 1, r.a)) + ' ' + q.toLowerCase(), latN(N(r.s + 6, r.a)) + ' ' + q.toLowerCase(), latN(N(r.s, r.a ? 0 : 1)) + ' ' + q.toLowerCase()]) };
  return { q: `¿Cómo se escribe ${latN(r)} ${q.toLowerCase()} en cifrado americano?`, o: opts(chordUs(r, q), [chordUs(r, q === 'Mayor' ? 'Menor' : 'Mayor'), chordUs(N(r.s + 1, r.a), q), chordUs(N(r.s + 6, r.a), q), usN(r) + (q === 'Mayor' ? 'M7' : '7')]) };
}
function genInterv(lv) {
  for (;;) {
    const root = lv ? randNote(28, 34, true) : randNote(28, 33, false);
    const iv = lv ? mpick(IVS) : mpick(IVS.filter(x => ['2ª mayor', '3ª mayor', '3ª menor', '4ª justa', '5ª justa', '6ª mayor', '8ª justa'].includes(x[0])));
    const top = above(root, iv[1], iv[2]);
    if (raro(top) || raro(root) || (!lv && top.a)) continue;
    const name = intervalName(root, top); if (name !== iv[0]) continue;
    const pic = (x, y, w, h, rv) => drawStaff(x, y, w, h, { clef: 'sol', notes: [root, top], labels: [latN(root), latN(top)] }, rv);
    if (!lv) { const num = name.split(' ')[0]; return { q: `¿Qué intervalo hay de ${latN(root)} a ${latN(top)}?`, o: opts(num, ['2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª'].filter(x => Math.abs(parseInt(x) - parseInt(num)) <= 2)), pic }; }
    const same = IVS.map(x => x[0]).filter(x => x !== name && Math.abs(parseInt(x) - parseInt(name)) <= 1);
    return { q: mpick([`¿Qué intervalo forman ${latN(root)} y ${latN(top)}?`, '¿Qué intervalo forman estas dos notas?']), o: opts(name, same), pic };
  }
}
function missingOpts(m, shown) {
  const cand = [latN(N(m.s, m.a + 1)), latN(N(m.s, m.a - 1)), latN(N(m.s + 1, 0)), latN(N(m.s + 6, 0)), latN(N(m.s + 1, m.a)), latN(N(m.s + 6, m.a))].filter(x => !/(##|bb)/.test(x) && !shown.includes(x));
  const o = opts(latN(m), cand);
  return o.length >= 4 ? o : opts(latN(m), cand.concat([latN(N(m.s + 1, m.a)), latN(N(m.s + 6, m.a)), latN(N(m.s + 2, 0)), latN(N(m.s + 5, 0))]).filter(x => x !== latN(m)));
}
function genEscalas(lv) {
  const t = lv ? mpick(KEYS) : mpick(KEYS_EASY), sc = scale(t), k = lv ? mri(0, 3) : mri(0, 1);
  if (k === 0) {
    const m = mri(1, 6), shown = sc.map((n, i) => i === m ? '?' : latN(n));
    const row = shown.concat([latN(t)]);
    return { q: `¿Qué nota falta en la escala de ${keyName(t)}?`, o: missingOpts(sc[m], shown), pic: (x, y, w, h, rv) => noteRow(x, y, w, h, row, m, rv ? latN(sc[m]) : null) };
  }
  if (k === 1) {
    const { sh, fl } = keySig(t), n = sh + fl, word = sh ? 'sostenidos' : fl ? 'bemoles' : 'alteraciones';
    return { q: `¿Cuánt${sh || fl ? 'os' : 'as'} ${word} tiene la escala de ${keyName(t)}?`, o: opts(String(n), ['0', '1', '2', '3', '4', '5'].filter(x => x !== String(n))), pic: (x, y, w, h, rv) => drawStaff(x, y, w, h, { clef: 'sol', notes: sc.slice(0, 4), labels: sc.slice(0, 4).map(latN) }, rv) };
  }
  if (k === 2) {
    const rel = sc[5], others = KEYS.map(kk => scale(kk)[5]).filter(n => latN(n) !== latN(rel)).map(n => latN(n) + ' menor');
    return { q: `¿Cuál es la relativa menor de ${keyName(t)}?`, o: opts(latN(rel) + ' menor', [latN(sc[3]) + ' menor', latN(sc[4]) + ' menor', latN(sc[2]) + ' menor', ...others]) };
  }
  const d = mpick([3, 4, 6]), nm = { 3: 'la subdominante (IV grado)', 4: 'la dominante (V grado)', 6: 'la sensible (VII grado)' }[d];
  return { q: `¿Qué nota es ${nm} de ${keyName(t)}?`, o: opts(latN(sc[d]), sc.filter((_, i) => i !== d && i).map(latN)) };
}
function genAcordes(lv) {
  const k = lv ? mri(0, 2) : mri(0, 1);
  for (;;) {
    const root = randNote(28, 34, !!lv);
    if (k === 0) {
      const q = lv ? mpick(Object.keys(TRI)) : mpick(['Mayor', 'Menor']), ns = chord(root, TRI[q]);
      if (ns.some(raro)) continue;
      return { q: `¿Qué tipo de acorde es ${join(ns)}?`, o: lv ? opts(q, Object.keys(TRI)) : [q, q === 'Mayor' ? 'Menor' : 'Mayor'], pic: (x, y, w, h, rv) => drawStaff(x, y, w, h, { clef: 'sol', notes: ns, chord: true }, rv) };
    }
    if (k === 1) {
      const q = lv ? mpick(['Mayor', 'Menor', 'Disminuido']) : mpick(['Mayor', 'Menor']), ns = chord(root, TRI[q]);
      if (ns.some(raro)) continue;
      const wrong = Object.keys(TRI).filter(x => x !== q).map(x => chord(root, TRI[x])).filter(c => !c.some(raro)).map(join);
      wrong.push(join([ns[0], above(ns[0], 3, 5), ns[2]]));
      return { q: `¿Qué notas forman el acorde de ${latN(root)} ${q.toLowerCase()}?`, o: opts(join(ns), wrong) };
    }
    const q = mpick(Object.keys(SEV)), ns = chord(root, SEV[q]);
    if (ns.some(raro)) continue;
    return { q: `¿Qué tipo de acorde de séptima es ${join(ns)}?`, o: opts(q, [...Object.keys(SEV), 'Disminuido']), pic: (x, y, w, h, rv) => drawStaff(x, y, w, h, { clef: 'sol', notes: ns, chord: true }, rv) };
  }
}
const chordLatOf = c => chordLat(c.root, c.q);
function genAcomp(lv) {
  const t = lv ? mpick(KEYS) : mpick(KEYS_EASY), cs = [0, 1, 2, 3, 4, 5, 6].map(d => degreeChord(t, d)), k = lv ? mri(0, 3) : mri(0, 1);
  if (k === 0) {
    const d = lv ? mri(0, 6) : mpick([0, 3, 4]);
    return { q: `En ${keyName(t)}, ¿cuál es el acorde del grado ${romanOf(d, cs[d].q)}?`, o: opts(chordLatOf(cs[d]), cs.filter((_, i) => i !== d).map(chordLatOf)) };
  }
  if (k === 1) {
    const deg = mpick([1, 2, 3, 5, 6]), note = scale(t)[deg], three = [0, 3, 4], ok = three.find(d => cs[d].ns.some(n => pc(n) === pc(note)));
    return { q: `En ${keyName(t)}, ¿qué acorde (I, IV o V) contiene la nota ${latN(note)}?`, o: [chordLatOf(cs[ok]), ...three.filter(d => d !== ok).map(d => chordLatOf(cs[d]))] };
  }
  if (k === 2) {
    const v = cs[4].root, ans = latN(v) + '7';
    return { q: `¿Cuál es el acorde de dominante con séptima (V7) de ${keyName(t)}?`, o: opts(ans, [latN(cs[3].root) + '7', latN(t) + '7', latN(cs[1].root) + '7', latN(cs[5].root) + '7']) };
  }
  const prog = mpick([[0, 3, 4], [0, 4, 5, 3], [0, 5, 3, 4], [1, 4, 0]]), name = prog.map(d => romanOf(d, cs[d].q)).join('–');
  const ans = prog.map(d => chordLatOf(cs[d])).join(' – ');
  const shift = s => prog.map(d => chordLatOf(cs[(d + s) % 7])).join(' – ');
  const swap = prog.slice().reverse().map(d => chordLatOf(cs[d])).join(' – ');
  return { q: `En ${keyName(t)}, ¿qué acordes forman la progresión ${name}?`, o: opts(ans, [shift(1), shift(6), swap, shift(2)].filter(x => x.length <= 26)) };
}
function genRomanos(lv) {
  const t = lv ? mpick(KEYS) : mpick(KEYS_EASY), cs = [0, 1, 2, 3, 4, 5, 6].map(d => degreeChord(t, d)), all = cs.map((c, d) => romanOf(d, c.q)), k = lv ? mri(0, 2) : 0;
  if (k === 0) {
    const d = lv ? mri(0, 6) : mpick([0, 3, 4]);
    return { q: `En ${keyName(t)}, ¿qué grado (número romano) es el acorde ${chordLatOf(cs[d])}?`, o: opts(all[d], all.filter((_, i) => i !== d)) };
  }
  if (k === 1) {
    const d = mpick([1, 2, 5, 6]);
    return { q: `En ${keyName(t)}, ¿qué acorde corresponde al grado ${all[d]}?`, o: opts(chordLatOf(cs[d]), [latN(cs[d].root) + (cs[d].q === 'Menor' ? '' : 'm'), ...cs.filter((_, i) => i !== d).map(chordLatOf)]) };
  }
  const d = mri(0, 5);
  return { q: `En ${usN(t)} mayor (cifrado americano), ¿cuál es el acorde ${all[d]}?`, o: opts(chordUs(cs[d].root, cs[d].q), cs.filter((_, i) => i !== d).map(c => chordUs(c.root, c.q))) };
}
const FIG = [[4, 'redonda', 'redondas'], [2, 'blanca', 'blancas'], [1, 'negra', 'negras'], [.5, 'corchea', 'corcheas'], [.25, 'semicorchea', 'semicorcheas']];
function genRitmo(lv) {
  const k = lv ? mri(0, 2) : mri(0, 1);
  const numOpts = (n, max) => opts(String(n), Array.from({ length: max }, (_, i) => String(i + 1)).filter(x => Math.abs(+x - n) <= 3));
  if (k === 0) {
    const big = mpick(FIG.slice(0, lv ? 3 : 2)), small = mpick(FIG.filter(f => f[0] < big[0] && big[0] / f[0] <= (lv ? 16 : 4)));
    const n = big[0] / small[0];
    return { q: `¿Cuántas ${small[2]} caben en una ${big[1]}?`, o: numOpts(n, 16), pic: (x, y, w, h) => drawFigures(x, y, w, h, [{ v: big[0] }, '=', { v: small[0] }]) };
  }
  if (k === 1) {
    const f = mpick(FIG.slice(0, lv ? 4 : 3)), n = f[0];
    return { q: `En compás de 4/4, ¿cuántos tiempos dura una ${f[1]}?`, o: n < 1 ? opts(n === .5 ? 'Medio tiempo' : 'Un cuarto de tiempo', ['Medio tiempo', 'Un cuarto de tiempo', '1', '2']) : numOpts(n, 6), pic: (x, y, w, h) => drawFigures(x, y, w, h, [{ v: f[0] }]) };
  }
  const a = mpick(FIG.slice(1, 3)), b = mpick(FIG.slice(1, 4)), dot = Math.random() < .5, total = a[0] * (dot ? 1.5 : 1) + b[0];
  if (total % 1) return genRitmo(lv);
  return { q: `¿Cuántos tiempos suman estas figuras en 4/4?`, o: numOpts(total, 8), pic: (x, y, w, h) => drawFigures(x, y, w, h, [{ v: a[0], dot }, '+', { v: b[0] }]) };
}
/* ---------- temas con sonido ---------- */
function audioQ(q, o, ev, draw, extra) {
  const dur = ev.reduce((m, e) => Math.max(m, e[0] + e[2]), 0);
  return Object.assign({ q, o, audio: true, ev, dur, snd: () => { playEv(ev); return dur; }, pic: (x, y, w, h, rv, el) => draw(x, y, w, h, rv, el) }, extra || {});
}
function genDesaf(lv) {
  const labels = ['1ª nota', '2ª nota', '3ª nota', '4ª nota'], bad = mri(0, 3), cents = (lv ? mri(32, 45) : mri(70, 95)) * (Math.random() < .5 ? -1 : 1);
  let ms;
  if (!lv) { const m = midi(randNote(28, 33, false)); ms = [m, m, m, m]; }
  else { const t = mpick(KEYS_EASY), sc = scale(t), st = mri(0, 3); ms = [0, 1, 2, 3].map(i => midi(sc[st + i] || above(t, 7, 12))); }
  const ev = ms.map((m, i) => [.15 + i * .9, freq(m, i === bad ? cents : 0), .8]);
  return audioQ(lv ? 'Suenan 4 notas de una escala. ¿Cuál está desafinada?' : 'Suena la misma nota 4 veces. ¿Cuál está desafinada?', [labels[bad], ...labels.filter((_, i) => i !== bad)], ev,
    (x, y, w, h, rv, el) => { box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3); speaker(x + w / 2, y + h * .3, Math.min(h * .2, 40), el < ev[3][0] + 1 ? el : 0); dotsTimeline(x, y + h * .72, w, ev, el, null, rv, bad); }, { fixed: labels });
}
function genAdivina(lv) {
  const pool = lv ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4], d = mpick(pool), n = N(d % 7, 0, 4 + Math.floor(d / 7)), name = d === 7 ? 'Do agudo' : latN(n);
  const nameOf = i => i === 7 ? 'Do agudo' : LAT[i];
  const near = pool.filter(i => i !== d).sort((a, b) => Math.abs(a - d) - Math.abs(b - d)).slice(0, lv ? 3 : 4).map(nameOf);
  const ev = [[.15, freq(60), .9], [1.35, freq(midi(n)), 1.1]];
  return audioQ('Primero suena Do. ¿Qué nota suena después?', opts(name, near), ev,
    (x, y, w, h, rv, el) => { const key = latN(n) + n.o; drawKeys(x, y, w, h, Object.assign({ Do4: el >= .15 && el < 1 ? '#ffd23f' : '#cfe3ff' }, rv ? { [key]: '#2ec27e' } : el >= 1.35 && el < 2.4 ? {} : {}), Object.assign({ Do4: 'Do' }, rv ? { [key]: name === 'Do agudo' ? 'Do' : name } : {})); });
}
function genOido(lv) {
  const k = lv ? mri(0, 2) : mri(0, 2);
  const root = midi(randNote(28, 32, false));
  const plain = (x, y, w, h, rv, el, ev) => { box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3); speaker(x + w / 2, y + h * .3, Math.min(h * .2, 40), el < 4 ? el : 0); dotsTimeline(x + w * .1, y + h * .72, w * .8, ev, el, ev.map(() => '♪'), false); };
  if (!lv && k === 0) {
    const pats = { Sube: [0, 2, 4], Baja: [4, 2, 0], 'Se queda igual': [0, 0, 0], 'Sube y baja': [0, 4, 0] }, ans = mpick(Object.keys(pats));
    const sc = scale(N(0, 0, 4)), ev = pats[ans].map((d, i) => [.15 + i * .75, freq(midi(sc[d]) + root - 60), .7]);
    return audioQ('Escucha la melodía. ¿Cómo se mueve?', opts(ans, Object.keys(pats)), ev, (x, y, w, h, rv, el) => plain(x, y, w, h, rv, el, ev));
  }
  if (!lv && k === 1) {
    const n = mri(2, 5), ev = Array.from({ length: n }, (_, i) => [.15 + i * .65, freq(root + mpick([0, 2, 4, 5, 7])), .55]);
    return audioQ('¿Cuántas notas sonaron?', opts(String(n), ['2', '3', '4', '5']), ev, (x, y, w, h, rv, el) => { box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3); speaker(x + w / 2, y + h / 2, Math.min(h * .25, 50), el < 4 ? el : 0); });
  }
  if (k === 2 || (!lv && k === 2)) {
    const q = lv ? mpick(Object.keys(TRI)) : mpick(['Mayor', 'Menor']), ints = [0, ...TRI[q]];
    const ev = [...ints.map((s, i) => [.15 + i * .45, freq(root + s), .5]), ...ints.map(s => [1.6, freq(root + s), 1.4])];
    const o = lv ? opts(q, Object.keys(TRI)) : [q === 'Mayor' ? 'Mayor (alegre)' : 'Menor (triste)', q === 'Mayor' ? 'Menor (triste)' : 'Mayor (alegre)'];
    return audioQ(lv ? '¿Qué tipo de acorde suena?' : '¿El acorde suena mayor (alegre) o menor (triste)?', o, ev, (x, y, w, h, rv, el) => { box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3); speaker(x + w / 2, y + h / 2, Math.min(h * .25, 50), el < 3.2 ? el : 0); });
  }
  const ivs = [['2ª', 2], ['3ª', 4], ['4ª', 5], ['5ª', 7], ['8ª', 12]], iv = mpick(ivs), up = k === 0;
  const ev = up ? [[.15, freq(root), .8], [1.05, freq(root + iv[1]), 1]] : [[.15, freq(root), 1.6], [.15, freq(root + iv[1]), 1.6]];
  return audioQ(up ? 'Suenan dos notas, una después de la otra. ¿Qué intervalo es?' : 'Suenan dos notas juntas. ¿Qué intervalo es?', opts(iv[0], ivs.map(x => x[0])), ev, (x, y, w, h, rv, el) => plain(x, y, w, h, rv, el, up ? ev : ev.slice(0, 1)));
}
