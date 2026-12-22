function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
/* =========================================================
   Universo de Juegos · código común
   Pantalla, dibujo, sonido, controles (teclado, control remoto
   y gamepads), personajes, partículas y marcadores.
   Cada juego define: scene (texto), y opcionalmente
   window.typedName(e) y window.pointerOk().
   ========================================================= */
var cv = document.getElementById('c'),
  ctx = cv.getContext('2d');
var W = 1280,
  H = 720,
  PORT = false,
  R = 1;
var MOBILE = function MOBILE() {
  return !!(window.MOB && MOB.on);
};
function fit() {
  if (window.MOB) {
    var _MOB$dims = MOB.dims();
    var _MOB$dims2 = _slicedToArray(_MOB$dims, 3);
    W = _MOB$dims2[0];
    H = _MOB$dims2[1];
    PORT = _MOB$dims2[2];
  }
  var s = Math.min(innerWidth / W, innerHeight / H);
  cv.style.width = Math.floor(W * s) + 'px';
  cv.style.height = Math.floor(H * s) + 'px';
  R = Math.min(2.5, Math.max(1, s * (devicePixelRatio || 1)));
  cv.width = Math.round(W * R);
  cv.height = Math.round(H * R);
  if (window.onFit) window.onFit();
}
addEventListener('resize', fit);
fit();
if (window.MOB) MOB.onChange = fit;
/* texto según el aparato: tv (teclado o control) o celular (toque) */
var K = function K(tv, mob) {
  return MOBILE() ? mob : tv;
};

/* ---------- utilidades de dibujo ---------- */
var FONT = '"Baloo 2", "Trebuchet MS", system-ui, sans-serif';
var rnd = function rnd(a, b) {
    return a + Math.random() * (b - a);
  },
  ri = function ri(a, b) {
    return Math.floor(rnd(a, b + 1));
  };
var clamp = function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
};
var shuffle = function shuffle(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.random() * (i + 1) | 0;
    var _ref = [a[j], a[i]];
    a[i] = _ref[0];
    a[j] = _ref[1];
  }
  return a;
};
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function box(x, y, w, h, r, fill, stroke) {
  var lw = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 4;
  rr(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}
function txt(s, x, y, size) {
  var color = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : '#fff';
  var align = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 'center';
  var stroke = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : null;
  var weight = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 800;
  ctx.font = "".concat(weight, " ").concat(size, "px ").concat(FONT);
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if (stroke) {
    ctx.lineJoin = 'round';
    ctx.lineWidth = stroke[1];
    ctx.strokeStyle = stroke[0];
    ctx.strokeText(s, x, y);
  }
  ctx.fillStyle = color;
  ctx.fillText(s, x, y);
}
function fitTxt(s, x, y, size, maxW, color) {
  var align = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 'center';
  var stroke = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : null;
  ctx.font = "800 ".concat(size, "px ").concat(FONT);
  var w = ctx.measureText(s).width;
  txt(s, x, y, w > maxW ? Math.max(14, Math.floor(size * maxW / w)) : size, color, align, stroke);
}
function wrap(s, x, y, maxW, size, color) {
  var lh = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 1.18;
  ctx.font = "800 ".concat(size, "px ").concat(FONT);
  var lines = [];
  var line = '';
  var _iterator = _createForOfIteratorHelper(s.split(' ')),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var w = _step.value;
      var t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) {
        lines.push(line);
        line = w;
      } else line = t;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  lines.push(line);
  var y0 = y - (lines.length - 1) * size * lh / 2;
  lines.forEach(function (l, i) {
    return txt(l, x, y0 + i * size * lh, size, color);
  });
}
function ell(cx, cy, rx, ry, col, stroke) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = col;
  ctx.fill();
  if (stroke) ctx.stroke();
}
function grad(a, b) {
  var g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}
function cloud(x, y, s) {
  ell(x, y, 60 * s, 26 * s, '#fff');
  ell(x - 40 * s, y + 6 * s, 36 * s, 20 * s, '#fff');
  ell(x + 38 * s, y + 4 * s, 40 * s, 22 * s, '#fff');
  ell(x + 4 * s, y - 18 * s, 34 * s, 24 * s, '#fff');
}
function star(r) {
  var n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5;
  var k = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : .45;
  ctx.beginPath();
  for (var i = 0; i < n * 2; i++) {
    var a = -Math.PI / 2 + i * Math.PI / n,
      rad = i % 2 ? r * k : r;
    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
}
function starIcon(x, y, r, on) {
  var col = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : '#ffd23f';
  ctx.save();
  ctx.translate(x, y);
  star(r);
  ctx.fillStyle = on ? col : 'rgba(255,255,255,.25)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = on ? '#a0700a' : 'rgba(0,0,0,.25)';
  ctx.stroke();
  ctx.restore();
}
function trophy(x, y, s) {
  var col = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '#ffc928';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#a0700a';
  ctx.beginPath();
  ctx.arc(-46, -40, 22, Math.PI * .5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(46, -40, 22, -Math.PI * .5, Math.PI * .5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-50, -72);
  ctx.lineTo(50, -72);
  ctx.quadraticCurveTo(48, 0, 0, 8);
  ctx.quadraticCurveTo(-48, 0, -50, -72);
  ctx.fillStyle = col;
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(-8, 6, 16, 24);
  box(-36, 28, 72, 18, 6, col, '#a0700a', 5);
  ctx.translate(0, -36);
  ctx.fillStyle = '#fff6c2';
  star(16);
  ctx.fill();
  ctx.restore();
}

/* ---------- sonido ---------- */
var AC = null,
  muted = false;
function audioInit() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {}
  }
  if (AC && AC.state === 'suspended') AC.resume().catch(function () {});
}
function tone(f) {
  var d = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : .12;
  var type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'square';
  var vol = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : .06;
  var slide = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 0;
  var delay = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 0;
  if (!AC || muted) return;
  var t = AC.currentTime + delay,
    o = AC.createOscillator(),
    g = AC.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g);
  g.connect(AC.destination);
  o.start(t);
  o.stop(t + d + .05);
}
var S = {
  move: function move() {
    return tone(520, .05, 'square', .03);
  },
  ok: function ok() {
    tone(660, .08);
    tone(880, .12, 'square', .06, 0, .08);
  },
  bad: function bad() {
    return tone(230, .3, 'sawtooth', .05, 110);
  },
  coin: function coin() {
    tone(988, .06, 'square', .04);
    tone(1319, .12, 'square', .04, 0, .06);
  },
  win: function win() {
    return [523, 659, 784, 1047].forEach(function (f, i) {
      return tone(f, .18, 'square', .05, 0, i * .11);
    });
  },
  fan: function fan() {
    return [392, 523, 659, 784, 659, 784, 1047].forEach(function (f, i) {
      return tone(f, .22, 'triangle', .09, 0, i * .14);
    });
  }
};

/* ---------- controles ----------
   Jugador 1: control 1, o W A S D + Espacio
   Jugador 2: control 2, o flechas + Enter (también el control remoto)
   En menús y por turnos sirve cualquiera. */
var ACTS = ['left', 'right', 'up', 'down', 'ok', 'back'];
var BYCODE = {
  KeyA: [0, 'left'],
  KeyD: [0, 'right'],
  KeyW: [0, 'up'],
  KeyS: [0, 'down'],
  Space: [0, 'ok'],
  ArrowLeft: [1, 'left'],
  ArrowRight: [1, 'right'],
  ArrowUp: [1, 'up'],
  ArrowDown: [1, 'down'],
  Enter: [1, 'ok'],
  NumpadEnter: [1, 'ok'],
  Escape: [0, 'back']
};
var BYKEY = {
  ArrowLeft: [1, 'left'],
  ArrowRight: [1, 'right'],
  ArrowUp: [1, 'up'],
  ArrowDown: [1, 'down'],
  Enter: [1, 'ok'],
  Left: [1, 'left'],
  Right: [1, 'right'],
  Up: [1, 'up'],
  Down: [1, 'down'],
  Select: [1, 'ok'],
  Accept: [1, 'ok'],
  GamepadA: [1, 'ok'],
  GamepadB: [0, 'back'],
  GamepadDPadUp: [1, 'up'],
  GamepadDPadDown: [1, 'down'],
  GamepadDPadLeft: [1, 'left'],
  GamepadDPadRight: [1, 'right'],
  ' ': [0, 'ok'],
  Escape: [0, 'back'],
  GoBack: [0, 'back'],
  BrowserBack: [0, 'back']
};
/* también los códigos que mandan algunos controles Bluetooth (cruz y botones al estilo Android) */
var BYNUM = {
  37: [1, 'left'],
  39: [1, 'right'],
  38: [1, 'up'],
  40: [1, 'down'],
  13: [1, 'ok'],
  27: [0, 'back'],
  461: [0, 'back'],
  10009: [0, 'back'],
  19: [1, 'up'],
  20: [1, 'down'],
  21: [1, 'left'],
  22: [1, 'right'],
  23: [1, 'ok'],
  66: [1, 'ok'],
  96: [1, 'ok'],
  97: [0, 'back'],
  99: [1, 'ok'],
  100: [1, 'ok']
};
var mapKey = function mapKey(e) {
  return BYCODE[e.code] || BYKEY[e.key] || BYNUM[e.keyCode];
};
var kb = [{}, {}],
  tap = [{}, {}],
  prev = [{}, {}];
addEventListener('keydown', function (e) {
  audioInit();
  if (window.MOB && MOB.typing()) return;
  if (window.typedName && window.typedName(e)) return;
  var m = mapKey(e);
  if (m) {
    kb[m[0]][m[1]] = true;
    if (!e.repeat) tap[m[0]][m[1]] = true;
    e.preventDefault();
  }
  if (e.code === 'KeyF' || e.key === 'f' || e.key === 'F') toggleFS();
  if (e.code === 'KeyM' || e.key === 'm' || e.key === 'M') muted = !muted;
});
addEventListener('keyup', function (e) {
  var m = mapKey(e);
  if (m) kb[m[0]][m[1]] = false;
});
addEventListener('blur', function () {
  for (var _i = 0, _kb = kb; _i < _kb.length; _i++) {
    var k = _kb[_i];
    for (var a in k) k[a] = false;
  }
});
if (window.MOB) MOB.attach(cv, function () {
  return [W, H];
}, function (x, y, p) {
  audioInit();
  cv.focus();
  if (window.pointerAt && window.pointerAt(x, y, p)) return true;
  if (!window.pointerOk || window.pointerOk()) {
    tap[1].ok = true;
    return true;
  }
  return false;
});
cv.addEventListener(window.PointerEvent ? 'pointerdown' : 'mousedown', function () {
  audioInit();
});
function toggleFS() {
  try {
    if (document.fullscreenElement) document.exitFullscreen();else document.documentElement.requestFullscreen().catch(function () {});
  } catch (e) {}
}
/* Lee los controles de juego. Sin «...» ni Array.from: en navegadores de TV antiguos la lista de
   controles no se puede recorrer así. Acepta controles con botones estándar y genéricos (Bluetooth). */
var REST = {};
function padList() {
  var out = [];
  try {
    var l = navigator.getGamepads ? navigator.getGamepads() : navigator.webkitGetGamepads ? navigator.webkitGetGamepads() : null;
    if (l) for (var i = 0; i < l.length; i++) if (l[i]) out.push(l[i]);
  } catch (e) {}
  return out;
}
function getPads() {
  return padList().map(function (p) {
    var st = {},
      B = p.buttons || [],
      A = p.axes || [];
    var b = function b(i) {
      var x = B[i];
      return !!x && (_typeof(x) === 'object' ? x.pressed || x.value > .5 : x > .5);
    };
    if (p.mapping === 'standard') {
      var ax = A[0] || 0,
        ay = A[1] || 0;
      if (b(14) || ax < -.5) st.left = 1;
      if (b(15) || ax > .5) st.right = 1;
      if (b(12) || ay < -.5 || b(3)) st.up = 1;
      if (b(13) || ay > .5) st.down = 1;
      if (b(0) || b(2)) st.ok = 1;
      if (b(1) || b(9) || b(8)) st.back = 1;
      return st;
    }
    /* control genérico: cualquier palanca o cruz, medida desde su posición de reposo */
    var rest = REST[p.index + p.id] || (REST[p.index + p.id] = A.map(function (v) {
      return Math.abs(v) > .9 ? v : 0;
    }));
    for (var i = 0; i < Math.min(A.length, 8); i++) {
      var v = A[i] - (rest[i] || 0);
      if (Math.abs(v) < .5 || Math.abs(rest[i] || 0) > .9) continue;
      if (i % 2 === 0) st[v < 0 ? 'left' : 'right'] = 1;else st[v < 0 ? 'up' : 'down'] = 1;
    }
    if (A.length > 9 && Math.abs(A[9]) <= 1.05) {
      var h = A[9];
      if (h < -.85 || h > .9) st.up = 1;else if (h < -.2) st.right = 1;else if (h < .5) st.down = 1;else st.left = 1;
    }
    if (b(12)) st.up = 1;
    if (b(13)) st.down = 1;
    if (b(14)) st.left = 1;
    if (b(15)) st.right = 1;
    if (b(0) || b(1) || b(2) || b(3)) st.ok = 1;
    if (b(8) || b(9)) st.back = 1;
    return st;
  });
}
var padN = 0;
function readInput() {
  var pads = getPads();
  padN = pads.length;
  var Is = [{}, {}];
  for (var k = 0; k < 2; k++) {
    var gp = pads[k] || {};
    for (var _i2 = 0, _ACTS = ACTS; _i2 < _ACTS.length; _i2++) {
      var a = _ACTS[_i2];
      var c = !!(kb[k][a] || gp[a]);
      Is[k][a] = c;
      Is[k]['p' + a] = c && !prev[k][a] && !kb[k][a] || !!tap[k][a];
      prev[k][a] = c;
      tap[k][a] = false;
    }
  }
  var I = {};
  for (var _i3 = 0, _ACTS2 = ACTS; _i3 < _ACTS2.length; _i3++) {
    var _a = _ACTS2[_i3];
    I[_a] = Is[0][_a] || Is[1][_a];
    I['p' + _a] = Is[0]['p' + _a] || Is[1]['p' + _a];
  }
  /* con solo un joystick no hay teclas ni clics: el sonido se enciende al primer botón del control */
  if ((!AC || AC.state === 'suspended') && ACTS.some(function (a) {
    return I['p' + a];
  })) audioInit();
  return [I, Is];
}
var padsText = function padsText() {
  return padN ? "".concat(padN, " control").concat(padN > 1 ? 'es' : '', " de juego detectado").concat(padN > 1 ? 's' : '') : 'Sin controles de juego: aprieta un botón del control para que aparezca';
};
function toUniverse() {
  try {
    location.href = 'index.html';
  } catch (e) {}
}

/* ---------- personajes ---------- */
var CH = [{
  n: 'Zorro Chispa',
  c: '#ff8a3d',
  b: '#ffe8d1',
  e: 'fox'
}, {
  n: 'Rana Brinco',
  c: '#3fbf5f',
  b: '#dcf7cc',
  e: 'frog'
}, {
  n: 'Gata Luna',
  c: '#9b6bff',
  b: '#ece2ff',
  e: 'cat'
}, {
  n: 'Oso Copito',
  c: '#4fb3ee',
  b: '#e3f5ff',
  e: 'bear'
}];
function hero(x, y, w, h, ci) {
  var face = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 1;
  var an = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 0;
  var al = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 1;
  var C = CH[ci];
  ctx.save();
  ctx.globalAlpha = al;
  ctx.translate(x + w / 2, y + h);
  ctx.scale(w / 40, h / 60);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(0,0,0,.4)';
  ctx.lineJoin = 'round';
  var step = Math.sin(an) * 3;
  ell(-10, -4 - Math.max(0, step), 9, 5, C.c, 1);
  ell(10, -4 + Math.min(0, step), 9, 5, C.c, 1);
  if (C.e === 'fox' || C.e === 'cat') for (var _i4 = 0, _arr = [-1, 1]; _i4 < _arr.length; _i4++) {
    var s = _arr[_i4];
    ctx.beginPath();
    ctx.moveTo(s * 19, -46);
    ctx.lineTo(s * (C.e === 'fox' ? 18 : 16), -68);
    ctx.lineTo(s * 3, -55);
    ctx.closePath();
    ctx.fillStyle = C.c;
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s * 15, -52);
    ctx.lineTo(s * 15, -62);
    ctx.lineTo(s * 8, -55);
    ctx.closePath();
    ctx.fillStyle = C.e === 'fox' ? '#3b2a22' : '#ffb3d1';
    ctx.fill();
  }
  if (C.e === 'bear') for (var _i5 = 0, _arr2 = [-1, 1]; _i5 < _arr2.length; _i5++) {
    var _s = _arr2[_i5];
    ell(_s * 14, -55, 8, 8, C.c, 1);
    ell(_s * 14, -55, 4, 4, C.b);
  }
  rr(-20, -58, 40, 54, 17);
  ctx.fillStyle = C.c;
  ctx.fill();
  ctx.stroke();
  ell(0, -22, 13, 14, C.b);
  var ex = face * 2.5;
  if (C.e === 'frog') {
    ell(-9, -57, 9, 9, C.c, 1);
    ell(9, -57, 9, 9, C.c, 1);
    ell(-9 + ex * .4, -57, 6, 6, '#fff');
    ell(9 + ex * .4, -57, 6, 6, '#fff');
    ell(-9 + ex, -57, 3, 3, '#1d1d2b');
    ell(9 + ex, -57, 3, 3, '#1d1d2b');
  } else {
    ell(-8 + ex, -40, 6, 7, '#fff');
    ell(8 + ex, -40, 6, 7, '#fff');
    ell(-8 + ex * 1.6, -40, 3, 3.5, '#1d1d2b');
    ell(8 + ex * 1.6, -40, 3, 3.5, '#1d1d2b');
  }
  ctx.globalAlpha = al * .5;
  ell(-13 + ex, -31, 4, 2.5, '#ff6b8b');
  ell(13 + ex, -31, 4, 2.5, '#ff6b8b');
  ctx.globalAlpha = al;
  ctx.beginPath();
  ctx.arc(ex, -33, 4, .15 * Math.PI, .85 * Math.PI);
  ctx.stroke();
  if (C.e === 'cat') {
    ctx.beginPath();
    for (var _i6 = 0, _arr3 = [-1, 1]; _i6 < _arr3.length; _i6++) {
      var _s2 = _arr3[_i6];
      ctx.moveTo(_s2 * 10 + ex, -33);
      ctx.lineTo(_s2 * 24 + ex, -35);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------- partículas ---------- */
var CONF = ['#ff4d6d', '#ffc928', '#2ec27e', '#3a86ff', '#ff8c1a', '#b56bff'];
var parts = [];
function burst(x, y) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 40;
  for (var i = 0; i < n; i++) {
    var a = rnd(0, Math.PI * 2),
      v = rnd(150, 520);
    parts.push({
      x: x,
      y: y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 220,
      l: rnd(.8, 1.7),
      c: CONF[ri(0, 5)],
      s: rnd(7, 13),
      r: rnd(0, 6)
    });
  }
}
function rain(n) {
  for (var i = 0; i < n; i++) parts.push({
    x: rnd(0, W),
    y: rnd(-120, -10),
    vx: rnd(-60, 60),
    vy: rnd(80, 240),
    l: rnd(2.5, 4.5),
    c: CONF[ri(0, 5)],
    s: rnd(8, 14),
    r: rnd(0, 6)
  });
}
function partsTick(dt) {
  for (var _i7 = 0, _parts = parts; _i7 < _parts.length; _i7++) {
    var p = _parts[_i7];
    p.vy += 600 * dt;
    p.vx *= .99;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.l -= dt;
    p.r += dt * 6;
  }
  for (var i = parts.length - 1; i >= 0; i--) if (parts[i].l <= 0 || parts[i].y > H + 40) parts.splice(i, 1);
  for (var _i8 = 0, _parts2 = parts; _i8 < _parts2.length; _i8++) {
    var _p = _parts2[_i8];
    ctx.save();
    ctx.translate(_p.x, _p.y);
    ctx.rotate(_p.r);
    ctx.fillStyle = _p.c;
    ctx.globalAlpha = Math.min(1, _p.l * 2);
    ctx.fillRect(-_p.s / 2, -_p.s / 4, _p.s, _p.s / 2);
    ctx.restore();
  }
}

/* ---------- marcadores y textos ---------- */
function bar(x, y, w, h, f, col) {
  box(x, y, w, h, h / 2, 'rgba(0,0,0,.35)');
  if (f > 0) box(x, y, Math.max(h, w * clamp(f, 0, 1)), h, h / 2, col);
}
function hint(s) {
  var y = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 690;
  txt(s, W / 2, y, 26, 'rgba(255,255,255,.92)', 'center', ['rgba(0,0,0,.45)', 6]);
}
function prompt(s) {
  var y = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 668;
  var size = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 34;
  var k = 1 + .04 * Math.sin(now * 5);
  ctx.save();
  ctx.translate(W / 2, y);
  ctx.scale(k, k);
  ctx.font = "800 ".concat(size, "px ").concat(FONT);
  var w = ctx.measureText(s).width,
    z = w > W - 60 ? Math.floor(size * (W - 60) / w) : size;
  txt(s, 0, 0, z, '#ffe45c', 'center', ['#14213d', 9]);
  ctx.restore();
}
/* botón dibujado que también se puede tocar */
function button(x, y, w, h, label, fn) {
  var o = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : {};
  var f = o.sel;
  if (f) box(x - 6, y - 6, w + 12, h + 12, h / 2 + 6, 'rgba(255,210,63,.4)');
  box(x, y, w, h, o.r != null ? o.r : h / 2, o.fill || (f ? '#ffd23f' : 'rgba(255,255,255,.9)'), o.stroke || (f ? '#fff' : null), 5);
  if (label) fitTxt(label, x + w / 2, y + h / 2 + 2, o.size || Math.min(34, h * .45), w - 24, o.ink || '#173b6c');
  if (fn) hit(x, y, w, h, fn, o.pad || 0);
}
/* botón redondo de esquina (volver, pausa) */
function roundBtn(x, y, r, glyph, fn) {
  ell(x, y + 3, r, r, 'rgba(0,0,0,.3)');
  ell(x, y, r, r, 'rgba(20,33,61,.8)');
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,255,255,.7)';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.stroke();
  if (glyph === 'pause') {
    box(x - r * .32, y - r * .4, r * .22, r * .8, 3, '#fff');
    box(x + r * .1, y - r * .4, r * .22, r * .8, 3, '#fff');
  } else if (glyph === 'back') {
    ctx.lineWidth = r * .18;
    ctx.strokeStyle = '#fff';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x + r * .1, y - r * .38);
    ctx.lineTo(x - r * .3, y);
    ctx.lineTo(x + r * .1, y + r * .38);
    ctx.moveTo(x - r * .3, y);
    ctx.lineTo(x + r * .4, y);
    ctx.stroke();
    ctx.lineCap = 'butt';
  } else txt(glyph, x, y + 2, r, '#fff');
  hit(x - r, y - r, r * 2, r * 2, fn, 12);
}
var now = 0;