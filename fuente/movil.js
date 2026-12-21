/* =========================================================
   Universo de Juegos · modo celular
   En celular o tablet todo se maneja tocando la pantalla.
   Con el celular vertical, el juego usa un formato vertical
   (720 de ancho y el alto que tenga la pantalla).
   Para probarlo en un computador: agrega ?movil=1 a la dirección.
   ========================================================= */
(function () {
  let force = false;
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('movil')) { force = q.get('movil') !== '0'; sessionStorage.setItem('universo-movil', force ? '1' : '0'); }
    else if (sessionStorage.getItem('universo-movil') === '1') force = true;
  } catch (e) { }
  const mm = s => { try { return matchMedia(s).matches; } catch (e) { return false; } };
  /* modo puntero: en TV con flecha en pantalla (o con mouse) se usan los mismos botones que en el celular.
     Se activa al hacer clic o mover el puntero y se desactiva al usar las flechas del teclado o del control. */
  const touchDev = mm('(pointer: coarse)') && !mm('(any-pointer: fine)');
  let ptrPref = null;
  try { ptrPref = sessionStorage.getItem('universo-puntero'); } catch (e) { }
  const M = window.MOB = {
    on: force || touchDev || ptrPref === '1',
    /* tamaño lógico del juego: [ancho, alto, vertical] */
    dims() {
      const iw = innerWidth || 1280, ih = innerHeight || 720;
      if (M.on && ih > iw * 1.1) return [720, Math.round(Math.max(1100, Math.min(1600, 720 * ih / iw))), true];
      return [1280, 720, false];
    },
    hits: [], queue: [], ptr: new Map(), onChange: null,
  };
  M.setPointer = v => {
    if (force || touchDev || M.on === v) return;
    M.on = v;
    try { sessionStorage.setItem('universo-puntero', v ? '1' : '0'); } catch (e) { }
    if (M.onChange) M.onChange();
  };
  const ARROWS = { 37: 1, 38: 1, 39: 1, 40: 1, 19: 1, 20: 1, 21: 1, 22: 1 };
  addEventListener('keydown', e => { if (ARROWS[e.keyCode] || /^Arrow/.test(e.key || '')) M.setPointer(false); }, true);
  addEventListener('touchstart', () => { if (!M.on) { M.on = true; try { sessionStorage.setItem('universo-movil', '1'); } catch (e) { } if (M.onChange) M.onChange(); } }, { passive: true, once: true });

  /* zonas que se pueden tocar: se registran de nuevo cada vez que se dibuja */
  window.hit = (x, y, w, h, fn, pad = 0) => { M.hits.push([x - pad, y - pad, w + 2 * pad, h + 2 * pad, fn]); };
  M.reset = () => { M.hits.length = 0; };
  M.flush = () => { const q = M.queue.splice(0); q.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };

  /* conecta el canvas: getWH() da [W, H]; fallback(x, y, p) recibe los toques fuera de una zona */
  M.attach = (cv, getWH, fallback) => {
    const pos = e => { const r = cv.getBoundingClientRect(), [W, H] = getWH(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
    /* navegadores antiguos (algunas TV) no tienen eventos de puntero: se usa el mouse */
    const PE = !!window.PointerEvent, EV = PE ? ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] : ['mousedown', 'mousemove', 'mouseup', 'mouseleave'];
    const pid = e => e.pointerId != null ? e.pointerId : 1;
    let moved = 0, lx = null, ly = null;
    cv.addEventListener(EV[0], e => {
      if (!PE || e.pointerType === 'mouse') M.setPointer(true);
      try { if (PE) cv.setPointerCapture(e.pointerId); } catch (er) { }
      const [x, y] = pos(e), p = { id: pid(e), x, y, x0: x, y0: y, t0: performance.now(), used: false };
      for (let i = M.hits.length - 1; i >= 0; i--) {
        const [hx, hy, hw, hh, fn] = M.hits[i];
        if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) { p.used = true; M.queue.push(() => fn(x, y)); break; }
      }
      if (!p.used && fallback) p.used = !!fallback(x, y, p);
      M.ptr.set(pid(e), p);
      e.preventDefault();
    });
    cv.addEventListener(EV[1], e => {
      if (!M.on && (!PE || e.pointerType === 'mouse')) {
        if (lx != null) moved += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly);
        lx = e.clientX; ly = e.clientY;
        if (moved > 60) { moved = 0; M.setPointer(true); }
      }
      const p = M.ptr.get(pid(e)); if (p) { const [x, y] = pos(e); p.x = x; p.y = y; } });
    const end = e => { const p = M.ptr.get(pid(e)); if (p) { M.ptr.delete(pid(e)); if (M.onUp) M.onUp(p); } };
    cv.addEventListener(EV[2], end); cv.addEventListener(EV[3], end);
    cv.addEventListener('contextmenu', e => e.preventDefault());
  };
  /* dedos apoyados que no tocaron un botón */
  M.free = () => [...M.ptr.values()].filter(p => !p.used);

  /* cuadro para escribir un nombre con el teclado del celular */
  let box = null;
  window.askName = (title, current, onChange) => {
    if (box) box.remove();
    box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:50;background:rgba(8,14,30,.72);display:flex;align-items:flex-start;justify-content:center;padding-top:12vh;font-family:"Baloo 2","Trebuchet MS",system-ui,sans-serif';
    const card = document.createElement('div');
    card.style.cssText = 'background:#fff;border-radius:22px;padding:18px 18px 16px;width:min(88vw,420px);box-shadow:0 10px 40px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:12px';
    const h = document.createElement('div'); h.textContent = title; h.style.cssText = 'font-weight:800;font-size:22px;color:#173b6c;text-align:center';
    const inp = document.createElement('input');
    inp.type = 'text'; inp.maxLength = 12; inp.value = current; inp.autocomplete = 'off'; inp.setAttribute('autocapitalize', 'words'); inp.setAttribute('enterkeyhint', 'done'); inp.setAttribute('aria-label', title);
    inp.style.cssText = 'font-weight:800;font-size:26px;font-family:inherit;padding:12px 14px;border:3px solid #ffb703;border-radius:14px;outline:none;color:#173b6c;width:100%;box-sizing:border-box;-webkit-user-select:text;user-select:text';
    const ok = document.createElement('button'); ok.type = 'button'; ok.textContent = 'Listo';
    ok.style.cssText = 'font-weight:800;font-size:24px;font-family:inherit;padding:14px;border:0;border-radius:16px;background:#ffd23f;color:#173b6c';
    card.append(h, inp, ok); box.appendChild(card); document.body.appendChild(box);
    const stop = e => e.stopPropagation();
    ['keydown', 'keyup', 'keypress'].forEach(t => card.addEventListener(t, stop));
    const close = () => { if (!box) return; onChange(inp.value.trim() || current); inp.blur(); box.remove(); box = null; };
    inp.addEventListener('input', () => onChange(inp.value));
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); close(); } });
    ok.addEventListener('click', close);
    box.addEventListener(window.PointerEvent ? 'pointerdown' : 'mousedown', e => { if (e.target === box) close(); });
    inp.focus(); try { inp.setSelectionRange(0, inp.value.length); } catch (e) { }
  };
  M.typing = () => !!box;
})();
