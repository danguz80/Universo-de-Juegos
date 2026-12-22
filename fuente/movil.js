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
  let touched = false;
  /* ¿pantalla táctil de verdad? (entonces se usa el teclado del celular para escribir) */
  M.isTouch = () => force || touchDev || touched;
  addEventListener('touchstart', () => { touched = true; }, { passive: true, capture: true });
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

  /* ---------- teclado en pantalla para escribir nombres en la TV ----------
     Se maneja con las flechas y OK (control remoto o joystick) o apuntando con el puntero.
     VKB.open(título, texto, alCambiar) igual que askName. El juego llama VKB.update(I) mientras VKB.on()
     y VKB.draw(ctx, W, H) después de dibujar. */
  const ROWS = [
    'ABCDEFGHIJ'.split(''), 'KLMNÑOPQRS'.split(''), 'TUVWXYZÁÉÍ'.split(''), 'ÓÚ01234567'.split(''),
    [['8', 1], ['9', 1], ['Espacio', 3, ' '], ['⌫ Borrar', 2, 'del'], ['✓ Listo', 3, 'ok']],
  ].map(r => { let c = 0; return r.map(k => { const [l, w, v] = Array.isArray(k) ? k : [k, 1]; const o = { l, w, v: v || l, c }; c += w; return o; }); });
  let kb = null;
  const vkbType = ch => {
    if (!kb) return;
    if (ch === 'del') kb.val = kb.val.slice(0, -1);
    else if (ch === 'ok') { const v = kb.val.trim(); const f = kb.fn; kb = null; if (v) f(v); return; }
    else if (kb.val.length < 12) kb.val = kb.val.length ? kb.val + ch.toLowerCase() : ch;
    kb.fn(kb.val);
  };
  window.VKB = {
    on: () => !!kb,
    open(title, cur, fn) { kb = { title, val: cur || '', fn, r: 0, k: 0, t: 0 }; },
    close() { if (kb) vkbType('ok'); },
    update(I) {
      if (!kb) return;
      const row = ROWS[kb.r], col = row[kb.k].c;
      const pick = r => { const R = ROWS[r]; let best = 0; R.forEach((x, i) => { if (x.c <= col && col < x.c + x.w) best = i; }); return best; };
      if (I.pleft) kb.k = (kb.k + row.length - 1) % row.length;
      if (I.pright) kb.k = (kb.k + 1) % row.length;
      if (I.pup) { kb.r = (kb.r + ROWS.length - 1) % ROWS.length; kb.k = pick(kb.r); }
      if (I.pdown) { kb.r = (kb.r + 1) % ROWS.length; kb.k = pick(kb.r); }
      if (I.pok) vkbType(ROWS[kb.r][kb.k].v);
      else if (I.pback) vkbType('ok');
    },
    draw(c, W, H) {
      if (!kb) return;
      const F = '"Baloo 2", "Trebuchet MS", system-ui, sans-serif';
      const kw = Math.min(96, (W - 80) / 10), kh = kw * .78, gap = 8, bw = kw * 10, x0 = (W - bw) / 2;
      const ph = 196 + ROWS.length * kh, y0 = Math.max(10, (H - ph) / 2), py = y0;
      c.save();
      c.fillStyle = 'rgba(8,14,30,.78)'; c.fillRect(0, 0, W, H);
      const rr = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
      rr(x0 - 24, py, bw + 48, ph, 26); c.fillStyle = '#fff'; c.fill();
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#173b6c'; c.font = `800 30px ${F}`; c.fillText(kb.title, W / 2, py + 36);
      rr(x0, py + 64, bw, 64, 16); c.fillStyle = '#fff6d6'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#ffb703'; c.stroke();
      const blink = (Date.now() / 500 | 0) % 2 ? '|' : ' ';
      c.fillStyle = '#173b6c'; c.font = `800 38px ${F}`; c.fillText((kb.val || '') + blink, W / 2, py + 98);
      const ky = py + 150;
      if (window.hit) hit(0, 0, W, H, () => { });
      ROWS.forEach((R, r) => R.forEach((k, i) => {
        const x = x0 + k.c * kw + gap / 2, y = ky + r * kh, w = k.w * kw - gap, h = kh - gap, sel = kb && r === kb.r && i === kb.k;
        rr(x, y, w, h, 12);
        c.fillStyle = sel ? '#ffd23f' : k.v === 'ok' ? '#2ec27e' : k.v === 'del' ? '#ffd9d9' : '#e8eefb'; c.fill();
        if (sel) { c.lineWidth = 5; c.strokeStyle = '#173b6c'; c.stroke(); }
        c.fillStyle = k.v === 'ok' && !sel ? '#fff' : '#173b6c'; c.font = `800 ${k.w > 1 ? 26 : 32}px ${F}`; c.fillText(k.l, x + w / 2, y + h / 2 + 2);
        if (window.hit) hit(x, y, w, h, () => { kb && (kb.r = r, kb.k = i); vkbType(k.v); });
      }));
      c.fillStyle = '#5a6b86'; c.font = `700 20px ${F}`;
      c.fillText('Flechas para elegir · OK para escribir · Atrás o «Listo» para terminar', W / 2, py + ph - 22);
      c.restore();
    },
  };
  /* con un teclado de verdad también se puede escribir mientras está abierto */
  addEventListener('keydown', e => {
    if (!kb) return;
    let ch = null;
    if (e.key === 'Backspace') ch = 'del';
    else if (e.key && e.key.length === 1 && /[A-Za-zÀ-ÿÑñ0-9 ]/.test(e.key) && !e.ctrlKey && !e.metaKey) ch = e.key.toUpperCase();
    if (ch == null) return;
    e.preventDefault(); e.stopImmediatePropagation(); vkbType(ch);
  }, true);
})();
