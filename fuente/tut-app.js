/* =========================================================
   TUTORIALES · aplicación
   Perfiles y avance, diagnóstico, mapa, lecciones, pruebas,
   exámenes, piano (pantalla, teclado del computador y MIDI)
   y navegación con flechas, control remoto o gamepad.
   ========================================================= */
(() => {
const PASA = .75, N_LEC = 15, EX_T = 22, EX_P = 8, DIAG = 6;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), ven = $('#ven'), SOLO = !!window.TUT_SOLO;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const need = n => Math.ceil(n * PASA - 1e-9), pct = (a, b) => Math.round(a / b * 100);

/* ---------- personajes (los mismos del Universo de Juegos) ---------- */
const CH = [['Zorro', '#ff8a3d', '#ffe8d1'], ['Rana', '#3fbf5f', '#dcf7cc'], ['Gata', '#9b6bff', '#ece2ff'], ['Oso', '#4fb3ee', '#e3f5ff']];
function av(i, cl = '') {
  const [, c, b] = CH[i] || CH[0], S = 'stroke="rgba(0,0,0,.4)" stroke-width="2.5" stroke-linejoin="round"'; let e = '', o = '';
  for (const s of [-1, 1]) {
    if (i === 0 || i === 2) e += `<path d="M${s * 19} -46L${s * 17} -68L${s * 3} -55Z" fill="${c}" ${S}/><path d="M${s * 15} -52L${s * 15} -62L${s * 8} -55Z" fill="${i ? '#ffb3d1' : '#3b2a22'}"/>`;
    if (i === 3) e += `<circle cx="${s * 14}" cy="-55" r="8" fill="${c}" ${S}/><circle cx="${s * 14}" cy="-55" r="4" fill="${b}"/>`;
    const y = i === 1 ? -57 : -40; if (i === 1) o += `<circle cx="${s * 9}" cy="-57" r="9" fill="${c}" ${S}/>`;
    o += `<ellipse cx="${s * 8.5 + 2}" cy="${y}" rx="6" ry="6.6" fill="#fff"/><circle cx="${s * 8.5 + 4}" cy="${y}" r="3.2" fill="#1d1d2b"/><ellipse cx="${s * 13 + 2}" cy="-31" rx="4" ry="2.5" fill="#ff6b8b" opacity=".5"/>`;
  }
  return `<svg class="${cl}" viewBox="-28 -72 56 74" aria-hidden="true"><ellipse cx="-10" cy="-4" rx="9" ry="5" fill="${c}" ${S}/><ellipse cx="10" cy="-4" rx="9" ry="5" fill="${c}" ${S}/>${e}<rect x="-20" y="-58" width="40" height="54" rx="17" fill="${c}" ${S}/><ellipse cy="-22" rx="13" ry="14" fill="${b}"/>${o}<path d="M-1 -31Q2.5 -26 6 -31" fill="none" ${S}/></svg>`;
}

/* ---------- avance: se guarda en este navegador y en la base de datos del artefacto ---------- */
const LSK = 'tut-musica-v1'; let ST = { p: {}, cur: null }, nube = 'cargando', dbp = null;
try { ST = Object.assign(ST, JSON.parse(localStorage.getItem(LSK) || '{}')); } catch (e) { }
const P = () => ST.p[ST.cur], vivos = () => Object.values(ST.p).filter(p => !p.del);
const mejor = (a = {}, b = {}) => { const r = { ...a }; for (const k in b) if (!r[k] || b[k].s > r[k].s) r[k] = b[k]; return r; };
function unir(a, b) {
  if (!a) return b; if (!b) return a; if ((a.ep || 0) !== (b.ep || 0)) return (a.ep || 0) > (b.ep || 0) ? a : b;
  const [n, v] = (a.upd || 0) >= (b.upd || 0) ? [a, b] : [b, a], seen = { ...(v.seen || {}), ...(n.seen || {}) };
  return { ...n, del: !!(a.del || b.del), start: a.start == null ? b.start : b.start == null ? a.start : Math.max(a.start, b.start), done: mejor(a.done, b.done), ex: mejor(a.ex, b.ex), seen };
}
const locales = () => { try { localStorage.setItem(LSK, JSON.stringify(ST)); } catch (e) { } };
const base = () => dbp || (dbp = window.claude && typeof claude.use === 'function' ? Promise.race([Promise.resolve().then(() => claude.use('db')).catch(() => null), new Promise(r => setTimeout(() => r(null), 12000))]) : Promise.resolve(null));
const limpio = p => JSON.parse(JSON.stringify(p));
let cola = Promise.resolve();
function guardar(p = P()) {
  if (!p) return; p.upd = Date.now(); locales();
  cola = cola.then(async () => { const db = await base(); if (!db) return; try { const d = db.doc('tut_musica/' + p.id), s = await d.get(); const m = unir(ST.p[p.id], s.exists ? limpio(s.data()) : null); ST.p[p.id] = m; await d.set(limpio(m)); nube = 'nube'; } catch (e) { nube = 'local'; } });
}
(async () => {
  const db = await base(); if (!db) { nube = 'local'; pieNube(); return; }
  try {
    const s = await db.collection('tut_musica').get(); const vistos = {};
    s.docs.forEach(d => { if (!d.exists) return; const r = limpio(d.data()); if (!r || !r.id) return; vistos[r.id] = JSON.stringify(r.done) + JSON.stringify(r.ex) + r.start; ST.p[r.id] = unir(ST.p[r.id], r); });
    nube = 'nube'; locales(); Object.values(ST.p).forEach(p => { if (vistos[p.id] !== JSON.stringify(p.done) + JSON.stringify(p.ex) + p.start) guardar(p); });
    if (vista === 'perfiles') perfiles(); else if (vista === 'mapa') mapa(nivelVisto);
  } catch (e) { nube = 'local'; }
  pieNube();
})();
const txtNube = () => nube === 'nube' ? 'Tu avance se guarda en tu cuenta: puedes seguir en otro aparato.' : nube === 'local' ? 'Tu avance se guarda solo en este navegador.' : 'Buscando tu avance…';
function pieNube() { const e = $('#nube'); if (e) e.textContent = txtNube(); }

/* reglas de avance */
const nivelOk = L => L.i < P().start || L.u.every(U => P().ex[U.id]);
const nivelAb = L => L.i <= P().start || nivelOk(TEORIA[L.i - 1]);
const uniAb = U => nivelAb(TEORIA[U.lv]) && (U.lv < P().start || U.i === 0 || !!P().ex[TEORIA[U.lv].u[U.i - 1].id] || !!P().ex[U.id]);
const lecAb = l => !!P().done[l.id] || (uniAb(l.un) && (l.un.lv < P().start || !!P().ex[l.un.id] || l.i === 0 || !!P().done[l.un.l[l.i - 1].id]));
const exaAb = U => uniAb(U) && (U.lv < P().start || !!P().ex[U.id] || U.l.every(l => P().done[l.id]));
/* lo siguiente por hacer */
function sigue() { for (const L of TEORIA) { if (L.i < P().start || nivelOk(L)) continue; for (const U of L.u) { if (P().ex[U.id]) continue; const l = U.l.find(l => !P().done[l.id]); return l ? { l, U, L } : { U, L, ex: 1 }; } } return null; }

/* ---------- pantallas ---------- */
let vista = '', nivelVisto = 0, volver = null, prac = null;
const IC = { son: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>', no: '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>', si: '<path d="M16 8q3 4 0 8M18.5 5.500q5 6.5 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', pia: '<path d="M3 5h18v14H3z M9 5v14M15 5v14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 5h4v8H7zM13 5h4v8h-4z" fill="currentColor"/>', atr: '<path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', voz: '<path d="M4 5h16v11H10l-5 4v-4H4z" fill="currentColor"/>' };
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${k.split('+').map(x => IC[x]).join('')}</svg>`;
let voz = false; try { voz = localStorage.getItem('tut-voz') === '1'; } catch (e) { }
function calla() { try { speechSynthesis.cancel(); } catch (e) { } }
function lee(t, fin) {
  if (!voz || !('speechSynthesis' in window)) return fin();
  let ya = false; const f = () => { if (!ya) { ya = true; fin(); } };
  try { calla(); const u = new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g, '').replace(/♯/g, ' sostenido').replace(/♭/g, ' bemol').replace(/[–→]/g, ', ')); u.lang = 'es-CL'; const vs = speechSynthesis.getVoices(), v = vs.find(v => /es[-_](CL|419|MX|US)/i.test(v.lang)) || vs.find(v => /^es/i.test(v.lang)); if (v) u.voice = v; u.onend = f; u.onerror = f; speechSynthesis.speak(u); setTimeout(() => { if (!speechSynthesis.speaking) f(); }, 1500); } catch (e) { f(); }
}
function pone(v, html, foco, atras) {
  stopAll(); calla(); if (prac) { prac.fin(); prac = null; }
  $$('.cf').forEach(c => c.remove()); vista = v; volver = atras || null; app.innerHTML = html; scrollTo(0, 0);
  const f = foco && $(foco, app); if (f) f.focus({ preventScroll: true });
}
const cab = (t, x = {}) => `<header class="top"><button class="ch nv" data-a="atras">${ico('atr')} ${x.at || 'Volver'}</button><h1>${t}</h1>${x.mid || ''}${x.pia === 0 ? '' : `<button class="ch nv${midiN().length ? ' si' : ''}" data-a="midi" id="cm" aria-label="Conectar piano MIDI">${ico('pia')} <em>${midiN().length ? 'Piano conectado' : 'Conectar piano'}</em></button>`}<button class="ch nv" data-a="mudo" aria-label="Sonido">${ico(muted ? 'son+no' : 'son+si')}</button></header>`;

function inicio() {
  pone('inicio', cab('Tutoriales', { at: SOLO ? 'Tutoriales' : 'Universo de Juegos', pia: 0 }) + `<div class="tm"><button class="tj nv" data-a="teoria" id="f0"><b>Teoría musical</b><span>5 niveles, de aprendiz a experto. Lecciones cortas con animaciones y sonido, y práctica en el piano.</span>${keys({ n: ['C4', 'E4', 'G4'], lab: false }).h}</button><div class="tj no"><b>Más temas</b><span>Aquí aparecerán los próximos tutoriales.</span></div></div>`, '#f0', () => { if (!SOLO) location.href = 'index.html'; });
}
function perfiles() {
  const v = vivos();
  pone('perfiles', cab('¿Quién va a estudiar?', { pia: 0 }) + `<div class="cen">${v.length ? `<div class="pf">${v.map(p => `<button class="pe nv" data-a="soy" data-v="${esc(p.id)}">${av(p.c)}${esc(p.n)}<small>${p.start == null ? 'Sin diagnóstico' : TEORIA[nivelDe(p)].n}</small></button>`).join('')}</div>` : '<p>Crea un perfil para guardar tu avance. Cada persona de la familia puede tener el suyo.</p>'}
  <h2>${v.length ? 'Agregar a alguien' : 'Elige tu personaje'}</h2><div class="pf">${CH.map((c, i) => `<button class="pe nv" style="width:7.500rem" data-a="nuevo" data-v="${i}">${av(i)}${c[0]}</button>`).join('')}</div>
  <div class="fila">${v.length ? '<button class="ch nv" data-a="borrarv">Borrar un perfil</button>' : ''}<button class="ch nv" data-a="codigo">Llevar mi avance a otro lugar</button></div><p class="pie" id="nube">${txtNube()}</p></div>`, '.pe', inicio);
}
const nivelDe = p => { const c = ST.cur; ST.cur = p.id; const s = sigue(); ST.cur = c; return s ? s.L.i : 4; };
function nuevo(i) {
  ventana(`<h2>¿Cómo te llamas?</h2><input id="nm" class="nv" maxlength="14" autocomplete="off" value="" placeholder="${CH[i][0]}"><div class="fila"><button class="bt nv" data-a="crear" data-v="${i}">Crear perfil</button><button class="bt g nv" data-a="cierra">Cancelar</button></div>`, '#nm');
}
function crear(i) {
  const id = 'p' + Date.now().toString(36) + ri(100, 999), n = ($('#nm').value.trim() || CH[i][0]).slice(0, 14);
  ST.p[id] = { id, n, c: i, start: null, done: {}, ex: {}, seen: {}, ep: 0 }; ST.cur = id; guardar(); cierra(); diagIntro();
}
function diagIntro() {
  const re = P().start != null;
  pone('diag', cab('Prueba de diagnóstico', { pia: 0 }) + `<div class="cen">${av(P().c, 'cara')}<h2>${re ? 'Repite tu diagnóstico' : `Hola, ${esc(P().n)}. Veamos cuánto sabes`}</h2><p>Son hasta <b>24 preguntas</b>, de fácil a difícil, en 4 bloques de ${DIAG}. Tu puntaje decide en qué nivel empiezas. Avanzas de bloque con ${need(DIAG)} correctas de ${DIAG}, y la prueba termina en el bloque que no alcances.</p><p>${re ? 'Tu avance se conserva, y tu nivel solo puede subir.' : 'Si no sabes una respuesta, elige «No lo sé»: así el resultado será más justo.'}</p><div class="fila"><button class="bt nv" data-a="diag" id="f0">Empezar la prueba</button>${re ? '' : '<button class="bt g nv" data-a="cero">Partir desde cero</button>'}</div></div>`, '#f0', re ? () => mapa() : perfiles);
  $('.cara').style.height = '8rem';
}
function mapa(lv) {
  const s = sigue(); if (lv == null) lv = s ? s.L.i : 4; nivelVisto = lv; const L = TEORIA[lv], p = P();
  document.documentElement.style.setProperty('--lv', L.c);
  const lec = (l, k) => { const d = p.done[l.id], ab = lecAb(l), ya = s && s.l === l; return `<button class="le nv${d ? ' ok' : ''}${ya ? ' ya' : ''}" data-a="lec" data-v="${l.id}" ${ab ? '' : 'disabled'} ${ya ? 'id="f0"' : ''}><i>${d ? '✓' : k + 1}</i><span>${l.n}</span><small>${d ? d.s + ' %' : ab ? (l.p ? 'Piano' : 'Teoría') : 'Bloqueada'}</small></button>`; };
  pone('mapa', cab(`Teoría musical · ${esc(p.n)}`, { at: 'Perfiles', mid: '<button class="ch nv" data-a="rediag">Diagnóstico</button>' }) + `<div class="map"><nav class="lvs">${TEORIA.map(x => { const n = x.u.reduce((a, U) => a + U.l.filter(l => p.done[l.id]).length + (p.ex[U.id] ? 1 : 0), 0); return `<button class="lv nv${x.i === lv ? ' sel' : ''}${nivelAb(x) ? '' : ' cer'}" style="--c:${x.c}" data-a="nivel" data-v="${x.i}">${x.n}<small>${x.i < p.start && n < 15 ? 'Superado en diagnóstico' : nivelOk(x) ? 'Completado' : nivelAb(x) ? pct(n, 15) + ' %' : 'Bloqueado'}</small></button>`; }).join('')}</nav>
  <p style="text-align:center;font-weight:600">${nivelAb(L) ? L.d : `Se abre al completar el nivel ${TEORIA[lv - 1].n}. ${L.d}`}</p>
  <div class="uns">${L.u.map(U => { const e = p.ex[U.id], ab = exaAb(U), ya = s && s.ex && s.U === U; return `<section class="un${uniAb(U) ? '' : ' cer'}"><h3>Unidad ${U.i + 1}: ${U.n}</h3><div class="ls">${U.l.map(lec).join('')}</div><button class="le ex nv${e ? ' ok' : ''}" data-a="exa" data-v="${U.id}" ${ab ? '' : 'disabled'} ${ya ? 'id="f0"' : ''}><i>${e ? '✓' : '★'}</i><span>Examen de la unidad</span><small>${e ? e.s + ' %' : ab ? '30 preguntas' : 'Bloqueado'}</small></button></section>`; }).join('')}</div>
  <p class="pie" id="nube">${txtNube()}</p></div>`, $('#f0') ? '#f0' : '.lv.sel', perfiles);
  const f = $('#f0'); if (f) f.focus({ preventScroll: true });
}
const buscaL = id => { const [a, b, c] = id.split('.').map(Number); return TEORIA[a].u[b].l[c]; }, buscaU = id => { const [a, b] = id.split('.').map(Number); return TEORIA[a].u[b]; };

/* ---------- lección: láminas ---------- */
let LEC = null, lam = 0, dib = null;
function lamina(l, i) {
  LEC = l; lam = i; const s = l.s[i], U = l.un, ult = i === l.s.length - 1; dib = draw(s[2]);
  document.documentElement.style.setProperty('--lv', TEORIA[U.lv].c);
  pone('lec', cab(l.n, { at: 'Mapa', mid: `<button class="ch nv${voz ? ' si' : ''}" data-a="voz" aria-label="Leer en voz alta">${ico('voz')} <em>${voz ? 'Leyendo' : 'Leer en voz alta'}</em></button>` }) + `<div class="lec"><div class="bar">${l.s.map((_, k) => `<i class="${k <= i ? 'v' : ''}"></i>`).join('')}</div><div class="lam${s[3] ? ' ej' : ''}"><div class="dice">${av(P().c)}<div class="pp"><h2>${s[0]}</h2><p>${s[1]}</p></div></div>${s[3] ? '<div class="qz" id="pz"></div>' : `<div class="dv${Array.isArray(s[2]) ? ' dos' : ''}" id="dv">${dib.h}</div>`}</div>
  <div class="fila">${i ? '<button class="bt g nv" data-a="lant">Anterior</button>' : ''}${s[3] ? '<button class="bt g nv" data-a="otro">Otro ejercicio</button>' : dib.ev.length ? '<button class="bt b nv" data-a="oir">Escuchar</button>' : ''}<button class="bt nv" data-a="${ult ? 'prueba' : 'lsig'}" id="f0">${ult ? `Empezar la prueba (${N_LEC} ${l.p ? 'ejercicios' : 'preguntas'})` : 'Siguiente'}</button></div></div>`, '#f0', () => mapa(U.lv));
  if (s[3]) probar(); const k = playId; lee(s[0] + '. ' + s[1], () => { if (vista === 'lec' && k === playId && !s[3]) play(dib.ev, $('#dv')); });
}
function probar() { const x = build([LEC.s[lam][3]], 1)[0]; if (prac) prac.fin(); prac = new Practica($('#pz'), x, null); }

/* ---------- pruebas, exámenes y diagnóstico ---------- */
let R = null;
function prueba(l) { const k = l.id; R = { t: 'lec', l, U: l.un, k, qs: build(l.g, N_LEC, P().seen[k]), i: 0, r: [] }; pregunta(); }
function examen(U) {
  const k = 'E' + U.id, seen = P().seen[k] || [], T = U.l.filter(l => !l.p).flatMap(l => l.g), Q = U.l.filter(l => l.p).flatMap(l => l.g);
  R = { t: 'ex', U, k, qs: [...build(T, EX_T, seen), ...build(Q, EX_P, seen)], i: 0, r: [] };
  pone('exi', cab(`Examen · ${U.n}`, { at: 'Mapa' }) + `<div class="cen"><h2>30 preguntas en dos partes</h2><p><b>Parte teórica:</b> ${EX_T} preguntas de las tres lecciones de teoría.<br><b>Parte práctica:</b> ${EX_P} ejercicios en el piano.</p><p>Necesitas ${need(30)} correctas (75 %). Si no lo logras, puedes intentarlo de nuevo con preguntas distintas.</p><button class="bt nv" data-a="preg" id="f0">Empezar el examen</button></div>`, '#f0', () => mapa(U.lv));
}
function diagnostico() {
  R = { t: 'diag', qs: [], i: 0, r: [], bl: 0, k: 'D' }; bloque(); pregunta();
}
/* un bloque del diagnóstico: una pregunta de cada una de 6 lecciones distintas del nivel */
function bloque() { const ls = mix(TEORIA[R.bl].u.flatMap(U => U.l.filter(l => !l.p))).slice(0, DIAG); ls.forEach(l => R.qs.push(...build(l.g, 1, P().seen.D || []))); }
function anota(ok, det) {
  const x = R.qs[R.i]; R.r.push({ ok, x, det }); const s = P().seen, k = R.k, max = R.t === 'ex' ? 240 : 90;
  s[k] = [...(s[k] || []).filter(z => z !== x.id), x.id].slice(-max); locales();
}
function pregunta() {
  const x = R.qs[R.i], n = R.t === 'diag' ? DIAG * 4 : R.qs.length, tit = R.t === 'diag' ? `Diagnóstico · bloque ${R.bl + 1}` : R.t === 'ex' ? `Examen · ${R.U.n}` : R.l.n;
  pone('preg', cab(tit, { at: 'Salir' }) + `<div class="qz"><div class="bar" style="width:100%">${Array.from({ length: n }, (_, k) => `<i class="${R.r[k] ? (R.r[k].ok ? 'ok' : 'no') : k === R.i ? 'v' : ''}"></i>`).join('')}</div><span class="tipo">${x.p ? 'Práctica' : 'Teoría'} · ${R.i + 1} de ${n}</span>${x.p ? '<div id="pz" class="qz" style="width:100%"></div>' : `<h2>${x.q}</h2><div class="dv" id="dv" ${x.v ? '' : 'hidden'}>${draw(x.v).h}</div>${x.s ? '<button class="bt b nv" data-a="son" id="so">Escuchar otra vez</button>' : ''}<div class="ops">${x.o.map((o, i) => `<button class="op nv" data-a="resp" data-v="${i}">${o}</button>`).join('')}</div>${R.t === 'diag' ? '<button class="ch nv" data-a="nose">No lo sé</button>' : ''}`}<div class="fb" id="fb" role="status"></div></div>`, '.op', salir);
  if (x.p) prac = new Practica($('#pz'), x, (ok, det) => { anota(ok, det); tras(ok, det || ''); });
  else if (x.s) play(seqEv(x.s)); else if (x.v && x.v.k === 'rit' && !x.v.quiet) play(rit(x.v).ev, $('#dv'));
}
function responde(i) {
  const x = R.qs[R.i]; if (R.r[R.i]) return; const ok = i >= 0 && x.o[i] === x.ok; stopAll();
  $$('.op').forEach((b, k) => { b.disabled = true; if (x.o[k] === x.ok) b.classList.add('ok'); else if (k === i) b.classList.add('no'); });
  const ns = $('[data-a=nose]'); if (ns) ns.remove(); anota(ok);
  if (x.vr) { const d = $('#dv'), r = draw(x.vr); d.hidden = false; d.innerHTML = r.h; if (!ok) setTimeout(() => R && vista === 'preg' && play(r.ev, d), 700); }
  tras(ok, ok ? '' : `La respuesta es <b>${x.ok}</b>.` + (x.why ? ' ' + x.why : ''));
}
function tras(ok, t) {
  ok ? FX.ok() : FX.bad(); const b = $('.bar').children[R.i]; b.className = ok ? 'ok' : 'no';
  $('#fb').innerHTML = `<span>${ok ? pick(['¡Muy bien!', '¡Correcto!', '¡Eso es!', '¡Excelente!']) : 'Casi.'} ${t}</span><button class="bt nv" data-a="psig" id="ps">${finaliza() ? 'Ver resultado' : 'Siguiente'}</button>`; $('#ps').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
const buenas = (a = 0, b = 1e9) => R.r.slice(a, b).filter(r => r.ok).length;
const finaliza = () => R.t !== 'diag' ? R.i + 1 >= R.qs.length : (R.i + 1) % DIAG === 0 && (buenas(R.bl * DIAG) < need(DIAG) || R.bl === 3);
function siguiente() {
  if (!R.r[R.i]) return; if (finaliza()) return resultado(); R.i++;
  if (R.t === 'diag' && R.i % DIAG === 0) { R.bl++; bloque(); }
  if (R.t === 'ex' && R.i === EX_T) return pone('exi', cab(`Examen · ${R.U.n}`, { at: 'Salir' }) + `<div class="cen"><h2>Ahora, la parte práctica</h2><p>${EX_P} ejercicios en el piano. Puedes usar tu controlador MIDI, el teclado del computador o el piano de la pantalla.</p><button class="bt nv" data-a="preg" id="f0">Continuar</button></div>`, '#f0', salir);
  pregunta();
}
function salir() { ventana('<h2>¿Salir de la prueba?</h2><p>Perderás las respuestas de este intento.</p><div class="fila"><button class="bt nv" data-a="cierra" id="v0">Seguir aquí</button><button class="bt g nv" data-a="sale">Salir</button></div>', '#v0'); }
const errores = () => { const e = R.r.filter(r => !r.ok); return e.length ? `<div class="err" tabindex="0">${e.map(r => `<div>${r.x.q}<br><b>${r.x.p ? (r.det || 'Repasa este ejercicio') : r.x.ok}</b></div>`).join('')}</div>` : ''; };
function resultado() {
  const p = P(), n = R.r.length, b = buenas(), ok = b >= need(n), s = pct(b, n);
  if (R.t === 'diag') {
    const niv = buenas(R.bl * DIAG) >= need(DIAG) ? 4 : R.bl, sube = p.start == null || niv > p.start; if (sube) p.start = niv; p.diag = { b, n: DIAG * 4, t: Date.now() }; guardar(); setTimeout(() => { FX.win(); if (niv) confeti(); }, 30);
    return pone('res', cab('Resultado del diagnóstico', { pia: 0 }) + `<div class="cen pp"><p>Puntaje</p><div class="nota">${b} de ${DIAG * 4}</div><h2>${sube ? `Empiezas en el nivel ${TEORIA[niv].n}` : `Sigues en el nivel ${TEORIA[p.start].n}`}</h2><p>${TEORIA[p.start].d}.${p.start ? ' Los niveles anteriores quedan abiertos por si quieres repasar.' : ''}</p>${errores()}<button class="bt nv" data-a="mapa" id="f0">Ver mis unidades</button></div>`, '#f0', () => mapa());
  }
  let t, m, bts; const L = TEORIA[R.U.lv];
  if (R.t === 'lec') {
    const l = R.l, nx = l.un.l[l.i + 1]; if (ok) { if (!p.done[l.id] || p.done[l.id].s < s) p.done[l.id] = { s, t: Date.now() }; }
    t = ok ? '¡Lección aprobada!' : 'Todavía no'; m = ok ? (nx ? `Se abrió la lección «${nx.n}».` : 'Terminaste las lecciones de la unidad. Ahora puedes rendir el examen.') : `Necesitas ${need(n)} correctas para aprobar. Vuelve a ver la lección y haz la prueba otra vez, con preguntas distintas.`;
    bts = ok ? (nx ? `<button class="bt nv" data-a="lec" data-v="${nx.id}" id="f0">Ir a la siguiente lección</button>` : `<button class="bt nv" data-a="exa" data-v="${l.un.id}" id="f0">Ir al examen</button>`) : `<button class="bt nv" data-a="lec" data-v="${l.id}" id="f0">Volver al inicio de la lección</button>`;
  } else {
    const U = R.U, antes = nivelOk(L); if (ok) { if (!p.ex[U.id] || p.ex[U.id].s < s) p.ex[U.id] = { s, t: Date.now() }; } const fin = ok && !antes && nivelOk(L), nu = L.u[U.i + 1], nl = TEORIA[L.i + 1];
    t = fin ? `¡Completaste el nivel ${L.n}!` : ok ? '¡Unidad aprobada!' : 'Todavía no'; m = `Teoría: ${buenas(0, EX_T)} de ${EX_T}. Práctica: ${buenas(EX_T)} de ${EX_P}. ` + (fin ? (nl ? `Pasas al nivel ${nl.n}: ${nl.d.toLowerCase()}.` : 'Terminaste todo el curso de teoría musical. ¡Felicitaciones!') : ok ? (nu ? `Se abrió la unidad «${nu.n}».` : 'Aprobaste la última unidad del nivel.') : `Necesitas ${need(n)} correctas. Tienes una nueva oportunidad, con preguntas distintas.`);
    bts = fin ? `<button class="bt nv" data-a="nivel" data-v="${nl ? nl.i : 4}" id="f0">${nl ? 'Ir a ' + nl.n : 'Ver mi avance'}</button>` : ok ? `<button class="bt nv" data-a="${nu ? 'lec' : 'mapa'}" data-v="${nu ? nu.l[0].id : ''}" id="f0">${nu ? 'Empezar la siguiente unidad' : 'Ver el mapa'}</button>` : `<button class="bt nv" data-a="exa" data-v="${U.id}" id="f0">Intentar de nuevo</button>`;
  }
  guardar();
  pone('res', cab(R.t === 'ex' ? `Examen · ${R.U.n}` : R.l.n, { at: 'Mapa' }) + `<div class="cen pp"><h2>${t}</h2><div class="nota" style="color:${ok ? 'var(--ok)' : 'var(--no)'}">${s} %</div><div class="med" style="--c:${ok ? 'var(--ok)' : 'var(--no)'}"><i style="width:${s}%"></i></div><p>${b} de ${n} correctas. ${m}</p>${errores()}<div class="fila">${bts}<button class="bt g nv" data-a="mapa">Ver el mapa</button></div></div>`, '#f0', () => mapa(R.U.lv));
  if (ok) { FX.win(); confeti(); } else FX.bad();
}
function confeti() { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; for (let i = 0; i < 70; i++) { const c = document.createElement('i'); c.className = 'cf'; c.style.cssText = `left:${Math.random() * 100}vw;background:${pick(['#ff4d6d', '#ffc928', '#2ec27e', '#3a86ff', '#ff8c1a', '#b56bff'])};animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random()}s`; document.body.append(c); setTimeout(() => c.remove(), 6000); } }

/* ---------- ejercicio práctico ---------- */
const NEG = [1, 3, 6, 8, 10], K0 = 60, K1 = 83;
const nomM = m => { const p = m % 12, i = SEMI.indexOf(p); return i >= 0 ? LAT[i] : LAT[SEMI.indexOf(p - 1)] + '♯'; };
class Practica {
  constructor(el, x, res) {
    this.el = el; el.classList.toggle('rt', x.t === 'rit'); this.x = x; this.res = res; this.vivo = true; this.cur = 64; this.reset();
    const n = x.t === 'seq' ? x.m.length : x.t === 'chords' ? x.c.length : 0;
    el.innerHTML = `<h2>${x.q}</h2>${x.v ? `<div class="dv" id="pv">${draw(x.v).h}</div>` : '<div class="dv" id="pv" hidden></div>'}${x.t === 'rit' ? `<div class="pul" id="pul"><button class="bt b nv" data-a="pini" id="pi">Empezar</button></div>` : `<div class="pts" id="pts">${Array.from({ length: n }, (_, i) => `<i>${n > 1 ? i + 1 : '?'}</i>`).join('')}</div>`}${x.ear ? '<button class="bt b nv" data-a="son">Escuchar otra vez</button>' : ''}<div class="pn" id="pn" tabindex="0" role="application" aria-label="Piano. Flechas para elegir la tecla, OK para tocar">${keys({ from: 'C4', to: 'B5', n: [], lab: 'all' }).h}</div><div class="fb" id="pf" role="status">${res ? '<button class="ch nv" data-a="psalto">No lo sé</button>' : ''}</div>`;
    $('.pn svg', el).setAttribute('preserveAspectRatio', 'none');
    const pn = $('#pn', el); this.pn = pn;
    pn.addEventListener('pointerdown', e => { const t = e.target.closest('.tc'); if (t) { audioOn(); this.on(+t.dataset.m, 'toque'); } });
    pn.addEventListener('focus', () => this.marca()); pn.addEventListener('blur', () => $$('.cur', pn).forEach(k => k.classList.remove('cur')));
    if (res) (x.t === 'rit' ? $('#pi', el) : pn).focus({ preventScroll: true });
    if (x.ear) play(seqEv(x.s));
  }
  reset() { this.i = 0; this.off0 = null; this.fis = new Set(); this.lat = new Set(); this.nue = new Set(); this.gol = []; this.corre = false; this.listo = false; }
  fin() { this.vivo = false; clearTimeout(this.tm); clearTimeout(this.tr); (this.tp || []).forEach(clearTimeout); }
  marca() { $$('.cur', this.pn).forEach(k => k.classList.remove('cur')); const k = $(`[data-m="${this.cur}"]`, this.pn); if (k) { k.classList.add('cur'); const b = k.getBoundingClientRect(), p = this.pn.getBoundingClientRect(); if (b.left < p.left || b.right > p.right) this.pn.scrollLeft += b.left - p.left - p.width / 2; } }
  mueve(d) { const n = this.cur + d; if (n < K0 || n > K1) return; this.cur = n; this.marca(); }
  /* tecla física → tecla dibujada (cualquier octava cae dentro del dibujo) */
  dibujo(m) { while (m < K0) m += 12; while (m > K1) m -= 12; return $(`[data-m="${m}"]`, this.pn); }
  luz(m, c, ms = 260) { const k = this.dibujo(m); if (!k) return; k.classList.add(c); if (ms) setTimeout(() => k.classList.remove(c), ms); }
  on(m, src) {
    if (!this.vivo) return; tone(m, 0, .8, .2);
    if (this.x.t === 'rit') { this.luz(m, 'on'); if (this.corre) this.gol.push(performance.now()); return; }
    if (this.listo) { this.luz(m, 'on'); return; }
    if (this.x.t === 'seq') return this.seq(m);
    if (src === 'midi' || src === 'tecla') this.fis.add(m); else if (this.lat.has(m)) { this.lat.delete(m); this.nue.delete(m); const k = this.dibujo(m); if (k) k.classList.remove('on'); return; } else this.lat.add(m);
    this.nue.add(m); const k = this.dibujo(m); if (k) k.classList.add('on'); clearTimeout(this.tm); this.tm = setTimeout(() => this.acorde(), 170);
  }
  off(m) { this.fis.delete(m); if (this.x.t === 'chords' && !this.lat.has(m)) { const k = this.dibujo(m); if (k) k.classList.remove('on'); } }
  seq(m) {
    const T = this.x.m, i = this.i; let ok; if (i === 0) { ok = (m - T[0]) % 12 === 0; this.off0 = m - T[0]; } else ok = m - this.off0 === T[i];
    const d = $('#pts', this.el).children[i]; d.textContent = nomM(m); d.className = ok ? 'v' : 'x'; this.luz(m, ok ? 'bien' : 'mal', 500);
    if (!ok) return this.acaba(false, `Tocaste ${nomM(m)}${T.length > 1 ? ` en la nota ${i + 1}` : ''}.`); if (++this.i === T.length) this.acaba(true);
  }
  acorde() {
    if (!this.vivo || this.listo) return; const c = this.x.c[this.i], q = s => new Set([...s].map(m => m % 12)), T = q(c.m), all = new Set([...this.fis, ...this.lat]), A = q(all), igual = A.size === T.size && [...T].every(z => A.has(z));
    if (!igual && q(this.nue).size < T.size) return; const bajo = !c.bass || Math.min(...all) % 12 === c.m[0] % 12, d = $('#pts', this.el).children[this.i];
    if (igual && bajo) { d.className = 'v'; d.textContent = '✓'; this.lat.clear(); this.nue.clear(); $$('.tc.on', this.pn).forEach(k => { k.classList.remove('on'); k.classList.add('bien'); setTimeout(() => k.classList.remove('bien'), 380); }); if (++this.i === this.x.c.length) this.acaba(true); return; }
    d.className = 'x'; d.textContent = '✗'; this.acaba(false, igual ? 'Las notas son correctas, pero el bajo no.' : `Tocaste ${[...all].sort((a, b) => a - b).map(nomM).join(' – ')}.`);
  }
  empieza() {
    if (this.corre) return; const x = this.x, [a, b8] = x.time.split('/').map(Number), comp = b8 === 8 && a % 3 === 0, un = comp ? 1.5 : 1, np = comp ? a / 3 : b8 === 8 ? a / 2 : a, cta = np === 2 ? 4 : np, b = 60 / x.bpm * un, tot = lenR(x.f) / un;
    this.gol = []; this.corre = true; this.listo = false; $('#pf', this.el).innerHTML = '<span>Escucha la cuenta y luego toca.</span>'; this.pn.focus({ preventScroll: true });
    $('#pul', this.el).innerHTML = '<span id="pc"></span>' + Array.from({ length: Math.ceil(np) }, () => '<i></i>').join('');
    const ev = []; for (let k = 0; k < cta + Math.ceil(tot - .01); k++) ev.push({ t: k * b, d: .05, click: (k < cta ? k : k - cta) % np === 0 ? 2 : 1 });
    if (!this.res) rit({ f: x.f, time: x.time, bpm: x.bpm, quiet: 1 }).ev.forEach(e => ev.push({ ...e, m: [], t: e.t + cta * b }));
    play(ev, $('#pv', this.el)); const lt = AC ? (AC.outputLatency || AC.baseLatency || 0) : 0; this.t0 = performance.now() + (.06 + lt + cta * b) * 1000;
    this.tp = ev.filter(e => e.click).map((e, k) => setTimeout(() => { if (!this.vivo) return; const l = $$('#pul i', this.el); l.forEach(z => z.classList.remove('on')); const j = (k < cta ? k : k - cta) % l.length; l[j].classList.add('on'); $('#pc', this.el).textContent = k < cta ? k + 1 : '¡Toca!'; }, (.06 + lt + e.t) * 1000));
    this.tr = setTimeout(() => this.juzga(), (.06 + lt + cta * b + tot * b + .28) * 1000);
  }
  juzga() {
    this.corre = false; const b = 60 / this.x.bpm, T = onsets(this.x.f).map(p => p * b), G = this.gol.map(t => (t - this.t0) / 1000).filter(t => t > -.35); let m = '', ok = false;
    if (G.length !== T.length) m = `Había que tocar ${T.length} veces y tocaste ${G.length}.`;
    else { const d = G.map((g, i) => g - T[i]), md = Math.max(-.12, Math.min(.12, d.reduce((a, z) => a + z, 0) / d.length)), gap = Math.min(...T.slice(1).map((t, i) => t - T[i])), tol = Math.min(.17, gap * .45), pe = d.map(z => z - md), i = pe.findIndex(z => Math.abs(z) > tol); ok = i < 0; if (!ok) m = `El golpe ${i + 1} llegó ${pe[i] > 0 ? 'tarde' : 'antes de tiempo'}.`; }
    $('#pul', this.el).innerHTML = this.res ? '' : '<button class="bt b nv" data-a="pini">Intentar otra vez</button>'; this.acaba(ok, m);
  }
  acaba(ok, m = '') {
    if (this.listo) return; this.listo = true; clearTimeout(this.tm);
    const x = this.x, sol = () => { if (!x.vr) { if (x.t === 'rit') return; if (x.t === 'seq') this.luz(x.m[0], 'bien', 1600); return; } const v = $('#pv', this.el), r = draw(x.vr); v.hidden = false; v.innerHTML = r.h; if (!ok) this.tr = setTimeout(() => this.vivo && play(r.ev, v), 900); };
    if (!ok || x.vr) sol(); if (!ok && x.t === 'rit') this.tr = setTimeout(() => this.vivo && play(rit(x.v).ev, $('#pv', this.el)), 900);
    const nm = !ok && x.t === 'seq' && x.m.length === 1 ? ` Era ${/\((ci)/.test(x.q) ? nomM(x.m[0]) : x.vr && x.vr.n.length === 1 ? lat(x.vr.n[0]) : nomM(x.m[0])}.` : '';
    if (this.res) { $('#pf', this.el).innerHTML = ''; this.res(ok, m + nm); }
    else { ok ? FX.ok() : FX.bad(); $('#pf', this.el).innerHTML = `<span>${ok ? '¡Muy bien! Prueba otro ejercicio o sigue adelante.' : m + nm}</span>${ok || x.t === 'rit' ? '' : '<button class="ch nv" data-a="prep">Reintentar</button>'}`; }
  }
}

/* ---------- piano MIDI ---------- */
let MA = null, midiE = '', ultima = '';
const midiN = () => MA ? [...MA.inputs.values()].filter(i => i.state !== 'disconnected') : [], bloqueo = () => { const f = document.permissionsPolicy || document.featurePolicy; try { return !!f && !f.allowsFeature('midi'); } catch (e) { return false; } };
function msgMidi(e) { const [s, n, v] = e.data, k = s & 0xf0; if (k === 0x90 && v > 0) notaOn(n, 'midi'); else if (k === 0x80 || (k === 0x90 && !v)) prac && prac.off(n); }
function notaOn(n, src) { ultima = nomM(n); const u = $('#ult'); if (u) u.textContent = `Recibí: ${ultima}`; if (prac) prac.on(n, src); else if (src === 'midi') tone(n, 0, .8, .2); }
function enchufa() { midiN().forEach(i => i.onmidimessage = msgMidi); const c = $('#cm'); if (c) { c.classList.toggle('si', !!midiN().length); $('em', c).textContent = midiN().length ? 'Piano conectado' : 'Conectar piano'; } if ($('#vmidi')) venMidi(); }
async function pideMidi() {
  midiE = ''; if (!navigator.requestMIDIAccess) midiE = 'nosop'; else if (bloqueo()) midiE = 'bloq';
  else try { MA = await navigator.requestMIDIAccess({ sysex: false }); MA.onstatechange = enchufa; enchufa(); } catch (e) { midiE = 'neg'; }
  venMidi();
}
function venMidi() {
  const L = midiN(), solo = SOLO ? '' : ' Usa la versión descargable de Tutoriales en Chrome o Edge: ahí el piano MIDI funciona, y con «Llevar mi avance» (en Perfiles) trasladas tu progreso.';
  const m = L.length ? `<p><b>Conectado:</b> ${L.map(i => esc(i.name || 'Piano MIDI')).join(', ')}</p><p>Toca una tecla para probar. <b id="ult">${ultima ? 'Recibí: ' + ultima : ''}</b></p>`
    : midiE === 'nosop' ? `<p>Este navegador no admite pianos MIDI. Abre Tutoriales en <b>Chrome</b> o <b>Edge</b>, en un computador.</p>` : midiE === 'bloq' ? `<p>Esta página web no tiene permiso para usar dispositivos MIDI.${solo}</p>` : midiE === 'neg' ? `<p>El navegador no dio permiso para usar MIDI. Revisa el permiso «Dispositivos MIDI» junto a la dirección de la página.${solo}</p>`
    : MA ? '<p>No veo ningún piano. Enchúfalo por USB y enciéndelo: aparecerá aquí solo.</p>' : '<p>Conecta tu controlador por USB, enciéndelo y toca «Buscar piano». El navegador te pedirá permiso.</p>';
  ventana(`<h2 id="vmidi">Tu piano</h2>${m}<p>También puedes practicar con el piano de la pantalla, o con el teclado del computador: <b>A S D F G H J K</b> son las blancas desde Do, y <b>W E T Y U</b> las negras.</p><div class="fila">${L.length ? '' : '<button class="bt nv" data-a="mbus">Buscar piano</button>'}<button class="bt ${L.length ? '' : 'g'} nv" data-a="cierra" id="v0">Listo</button></div>`, L.length ? '#v0' : '[data-a=mbus]');
}
try { if (navigator.requestMIDIAccess && !bloqueo() && navigator.permissions) navigator.permissions.query({ name: 'midi' }).then(r => { if (r.state === 'granted') navigator.requestMIDIAccess().then(a => { MA = a; MA.onstatechange = enchufa; enchufa(); }).catch(() => { }); }).catch(() => { }); } catch (e) { }

/* ---------- ventanas ---------- */
let antes = null;
function ventana(h, foco) { if (!ven.innerHTML) antes = document.activeElement; ven.innerHTML = `<div class="vt" role="dialog" aria-modal="true"><div class="pp">${h}</div></div>`; const f = foco && $(foco, ven); if (f) f.focus(); }
function cierra() { ven.innerHTML = ''; if (antes && antes.isConnected) antes.focus({ preventScroll: true }); antes = null; }
const codifica = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))), decod = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/\s/g, '')))));
function codigo() {
  const c = codifica(vivos().map(p => ({ ...p, seen: {} })));
  ventana(`<h2>Llevar mi avance</h2><p>Copia este código y pégalo en Tutoriales en otro lugar. Reúne todos los perfiles.</p><textarea id="cod" class="nv" rows="3" readonly>${c}</textarea><div class="fila"><button class="bt nv" data-a="copia">Copiar código</button></div><p>¿Traes un código? Pégalo aquí:</p><textarea id="cin" class="nv" rows="3"></textarea><p id="cm2" role="status"></p><div class="fila"><button class="bt nv" data-a="trae">Agregar avance</button><button class="bt g nv" data-a="cierra">Cerrar</button></div>`);
}
function trae() {
  const m = $('#cm2'); try {
    const l = decod($('#cin').value); if (!Array.isArray(l) || !l.length) throw 0; let n = 0;
    l.forEach(p => { if (!/^p[a-z0-9]{4,20}$/.test(p.id)) return; const nums = o => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => /^\d\.\d(\.\d)?$/.test(k) && v && +v.s >= 0).map(([k, v]) => [k, { s: +v.s, t: +v.t || 0 }])); const q = { id: p.id, n: String(p.n || 'Jugador').slice(0, 14), c: (+p.c || 0) % 4, start: p.start == null ? null : Math.max(0, Math.min(4, +p.start | 0)), done: nums(p.done), ex: nums(p.ex), seen: {}, ep: +p.ep || 0, upd: +p.upd || 0 }; ST.p[q.id] = unir(ST.p[q.id], q); guardar(ST.p[q.id]); n++; });
    if (!n) throw 0; cierra(); perfiles();
  } catch (e) { m.textContent = 'Ese código no se puede leer. Cópialo completo e inténtalo otra vez.'; }
}

/* ---------- acciones ---------- */
const AC_T = {
  atras: () => volver && volver(), teoria: perfiles, soy: v => { ST.cur = v; locales(); P().start == null ? diagIntro() : mapa(); }, nuevo: v => nuevo(+v), crear: v => crear(+v), cierra,
  diag: diagnostico, rediag: diagIntro, cero: () => { P().start = 0; guardar(); mapa(0); }, mapa: () => mapa(R && R.U && R.t === 'lec' ? R.U.lv : undefined), nivel: v => mapa(+v),
  lec: v => lamina(buscaL(v), 0), exa: v => examen(buscaU(v)), lsig: () => lamina(LEC, lam + 1), lant: () => lamina(LEC, lam - 1), prueba: () => prueba(LEC), oir: () => { calla(); play(dib.ev, $('#dv')); }, otro: probar,
  card: (v, el) => { const d = el.closest('.cds'), all = vista === 'lec' ? LEC.s[lam][2] : R.qs[R.i].v, s = (Array.isArray(all) ? all[0] : all).it[v]; const snd = s[2] && typeof s[2] !== 'number' ? s[2] : s[3]; const ev = seqEv(snd).map(e => ({ ...e, i: null })), L = ev.reduce((a, e) => Math.max(a, e.t + e.d), 0); play([...ev, { t: 0, d: L, i: v, m: [] }], d); },
  voz: () => { voz = !voz; try { localStorage.setItem('tut-voz', voz ? '1' : '0'); } catch (e) { } lamina(LEC, lam); },
  preg: pregunta, resp: v => responde(+v), nose: () => responde(-1), psig: siguiente, son: () => play(seqEv(R && vista === 'preg' ? R.qs[R.i].s : prac.x.s)), sale: () => { cierra(); R.t === 'diag' ? (P().start == null ? diagIntro() : mapa()) : mapa(R.U.lv); },
  pini: () => { audioOn(); prac.empieza(); }, psalto: () => prac.acaba(false, ''), prep: () => { const x = prac.x; prac.fin(); prac = new Practica($('#pz'), x, null); prac.pn.focus({ preventScroll: true }); },
  midi: venMidi, mbus: pideMidi, mudo: (v, el) => { muted = !muted; if (muted) stopAll(); try { localStorage.setItem('tut-mudo', muted ? '1' : '0'); } catch (e) { } const b = $('[data-a=mudo]'); if (b) b.innerHTML = ico(muted ? 'son+no' : 'son+si'); },
  codigo, trae, copia: async (v, el) => { try { await navigator.clipboard.writeText($('#cod').value); el.textContent = 'Copiado'; } catch (e) { $('#cod').select(); el.textContent = 'Selecciona y copia'; } },
  borrarv: () => ventana(`<h2>¿Qué perfil quieres borrar?</h2><p>Se borrará también su avance.</p><div class="fila">${vivos().map(p => `<button class="bt b nv" style="background:#e3e8f5" data-a="borra" data-v="${esc(p.id)}">${esc(p.n)}</button>`).join('')}</div><div class="fila"><button class="bt nv" data-a="cierra" id="v0">Cancelar</button></div>`, '#v0'),
  borra: v => ventana(`<h2>¿Borrar a ${esc(ST.p[v].n)}?</h2><p>No se puede deshacer.</p><div class="fila"><button class="bt nv" data-a="cierra" id="v0">Cancelar</button><button class="bt g nv" data-a="borrasi" data-v="${esc(v)}">Borrar</button></div>`, '#v0'), borrasi: v => { ST.p[v].del = true; guardar(ST.p[v]); if (ST.cur === v) ST.cur = null; cierra(); perfiles(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; audioOn(); const f = AC_T[b.dataset.a]; if (f) f(b.dataset.v, b); });

/* ---------- navegación con flechas ---------- */
function mover(d) {
  const raiz = ven.innerHTML ? ven : app, a = document.activeElement;
  if (a && a.id === 'pn' && (d === 'left' || d === 'right')) { prac.mueve(d === 'left' ? -1 : 1); return; }
  const els = $$('.nv,.pn', raiz).filter(e => !e.disabled && e.offsetParent !== null); if (!els.length) return;
  if (!els.includes(a)) { els[0].focus(); return; }
  const r = a.getBoundingClientRect(), v = d === 'up' || d === 'down', s = d === 'down' || d === 'right' ? 1 : -1; let best = null, bd = 1e9;
  for (const e of els) {
    if (e === a) continue; const q = e.getBoundingClientRect(), pr = v ? (s > 0 ? q.top - r.bottom : r.top - q.bottom) : (s > 0 ? q.left - r.right : r.left - q.right); if (pr < -6) continue;
    const se = v ? Math.max(0, q.left - r.right, r.left - q.right) + Math.abs((q.left + q.right - r.left - r.right) / 2) * .2 : Math.max(0, q.top - r.bottom, r.top - q.bottom) * 3 + Math.abs((q.top + q.bottom - r.top - r.bottom) / 2) * .3, z = Math.max(0, pr) + se * 1.5; if (z < bd) { bd = z; best = e; }
  }
  if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); FX.move(); } else if (v) scrollBy(0, s * 200);
}
function okBtn(rep) { audioOn(); const a = document.activeElement; if (prac && prac.corre) { if (!rep) prac.on(67, 'ok'); return; } if (a && a.id === 'pn') { if (!rep) { if (prac.x.t === 'rit') prac.on(67, 'ok'); else prac.on(prac.cur, 'ok'); } return; } if (!rep) { if (a && a !== document.body && a.click) a.click(); else mover('down'); } }
function atrasBtn() { if (ven.innerHTML) cierra(); else if (volver) volver(); }
const TK = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Left: 'left', Right: 'right', Up: 'up', Down: 'down', GamepadDPadUp: 'up', GamepadDPadDown: 'down', GamepadDPadLeft: 'left', GamepadDPadRight: 'right', Enter: 'ok', ' ': 'ok', Select: 'ok', Accept: 'ok', GamepadA: 'ok', Escape: 'back', GoBack: 'back', BrowserBack: 'back', GamepadB: 'back' }, TN = { 37: 'left', 39: 'right', 38: 'up', 40: 'down', 13: 'ok', 27: 'back', 461: 'back', 10009: 'back', 19: 'up', 20: 'down', 21: 'left', 22: 'right', 23: 'ok', 66: 'ok', 96: 'ok', 97: 'back', 99: 'ok', 100: 'ok' };
const PIA = { KeyA: 60, KeyW: 61, KeyS: 62, KeyE: 63, KeyD: 64, KeyF: 65, KeyT: 66, KeyG: 67, KeyY: 68, KeyH: 69, KeyU: 70, KeyJ: 71, KeyK: 72, KeyO: 73, KeyL: 74, KeyP: 75, Semicolon: 76 };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target.tagName, esc_ = /^(INPUT|TEXTAREA)$/.test(t) && !e.target.readOnly;
  if (prac && !ven.innerHTML && PIA[e.code] != null) { e.preventDefault(); if (!e.repeat) { audioOn(); notaOn(PIA[e.code], 'tecla'); } return; }
  const k = TK[e.key] || (esc_ ? null : TN[e.keyCode]); if (esc_ && !(k === 'up' || k === 'down' || k === 'back' || (e.key === 'Enter' && t === 'INPUT'))) return;
  if (esc_ && e.key === 'Enter') { e.preventDefault(); const c = $('[data-a=crear]', ven); if (c) c.click(); return; }
  if (!k) { if (e.key === 'm' || e.key === 'M') AC_T.mudo(); else if (e.key === 'f' || e.key === 'F') { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }); } catch (x) { } } return; }
  e.preventDefault(); if (k === 'ok') okBtn(e.repeat); else if (k === 'back') atrasBtn(); else mover(k);
});
addEventListener('keyup', e => { if (prac && PIA[e.code] != null) prac.off(PIA[e.code]); });
/* gamepads: cruz o palanca para moverse, A para aceptar, B para volver */
let gp = {}, gt = 0;
(function pads(ts) {
  let l = []; try { l = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { } const s = {};
  for (let i = 0; i < l.length; i++) { const p = l[i]; if (!p) continue; const b = k => p.buttons[k] && p.buttons[k].pressed, x = p.axes[0] || 0, y = p.axes[1] || 0; if (b(14) || x < -.6) s.left = 1; if (b(15) || x > .6) s.right = 1; if (b(12) || y < -.6) s.up = 1; if (b(13) || y > .6) s.down = 1; if (b(0) || b(2)) s.ok = 1; if (b(1) || b(8) || b(9)) s.back = 1; }
  for (const k in s) { if (!gp[k]) { gt = ts + 420; k === 'ok' ? okBtn() : k === 'back' ? atrasBtn() : mover(k); } else if (k !== 'ok' && k !== 'back' && ts > gt) { gt = ts + 130; mover(k); } }
  gp = s; requestAnimationFrame(pads);
})(0);
window.__TUT = { get R() { return R; }, get prac() { return prac; }, get ST() { return ST; }, notaOn, off: n => prac && prac.off(n) };
inicio();
})();
