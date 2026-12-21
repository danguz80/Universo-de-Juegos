function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _createForOfIteratorHelper(e, t) { var _n3 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n3) { if (Array.isArray(e) || (_n3 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n3 && (e = _n3); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n3 = _n3.call(e); }, n: function n() { u = !0; var r = _n3.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n3.return; if (null != r && (r = r.call(_n3), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
/* =========================================================
   TRIVIA MUSICAL · teoría, sonido y dibujos
   Las preguntas que se generan aquí se calculan con reglas de
   teoría musical, así la respuesta correcta siempre es exacta.
   Usa ctx, txt, box, ell, wrap, AC, muted y shuffle de comun.js.
   ========================================================= */
var LAT = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
var USN = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
var SEMI = [0, 2, 4, 5, 7, 9, 11];
var MAJ = [0, 2, 4, 5, 7, 9, 11];
var mri = function mri(a, b) {
  return a + Math.floor(Math.random() * (b - a + 1));
};
var mpick = function mpick(a) {
  return a[mri(0, a.length - 1)];
};
var acc = function acc(a) {
  return a > 0 ? '#'.repeat(a) : a < 0 ? 'b'.repeat(-a) : '';
};
/* nota = { s: letra 0..6 (Do..Si), a: alteración -1/0/1, o: octava (Do4 = Do central) } */
var N = function N(s, a, o) {
  return {
    s: (s % 7 + 7) % 7,
    a: a || 0,
    o: o == null ? 4 : o
  };
};
var latN = function latN(n) {
  return LAT[n.s] + acc(n.a);
};
var usN = function usN(n) {
  return USN[n.s] + acc(n.a);
};
var pc = function pc(n) {
  return ((SEMI[n.s] + n.a) % 12 + 12) % 12;
};
var midi = function midi(n) {
  return 12 * (n.o + 1) + SEMI[n.s] + n.a;
};
var freq = function freq(m, cents) {
  return 440 * Math.pow(2, (m - 69 + (cents || 0) / 100) / 12);
};
var dia = function dia(n) {
  return n.o * 7 + n.s;
};
var raro = function raro(n) {
  return n.s === 2 && n.a === 1 || n.s === 6 && n.a === 1 || n.s === 0 && n.a === -1 || n.s === 3 && n.a === -1 || Math.abs(n.a) > 1;
};
/* nota que está a cierta distancia (en letras y semitonos) hacia arriba */
function above(n, steps, semis) {
  var s = n.s + steps,
    o = n.o + Math.floor(s / 7),
    m = N(s % 7, 0, o);
  m.a = midi(n) + semis - midi(m);
  return m;
}
/* ---------- intervalos ---------- */
var ORD = ['unísono', '2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª'];
var PERF = {
    1: 0,
    4: 5,
    5: 7,
    8: 12
  },
  MAJS = {
    2: 2,
    3: 4,
    6: 9,
    7: 11
  };
function intervalName(a, b) {
  var num = dia(b) - dia(a) + 1,
    sem = midi(b) - midi(a);
  if (num < 1 || num > 8) return null;
  var q;
  if (PERF[num] != null) {
    var d = sem - PERF[num];
    q = d === 0 ? 'justa' : d === 1 ? 'aumentada' : d === -1 ? 'disminuida' : null;
  } else {
    var _d = sem - MAJS[num];
    q = _d === 0 ? 'mayor' : _d === -1 ? 'menor' : _d === 1 ? 'aumentada' : _d === -2 ? 'disminuida' : null;
  }
  if (!q) return null;
  if (num === 1) return q === 'justa' ? 'unísono' : null;
  if (num === 8 && q === 'justa') return '8ª justa';
  return ORD[num - 1] + ' ' + q;
}
var IVS = [['2ª menor', 1, 1], ['2ª mayor', 1, 2], ['3ª menor', 2, 3], ['3ª mayor', 2, 4], ['4ª justa', 3, 5], ['4ª aumentada', 3, 6], ['5ª disminuida', 4, 6], ['5ª justa', 4, 7], ['6ª menor', 5, 8], ['6ª mayor', 5, 9], ['7ª menor', 6, 10], ['7ª mayor', 6, 11], ['8ª justa', 7, 12]];
/* ---------- tonalidades y escalas ---------- */
var KEYS = [[0, 0], [4, 0], [3, 0], [1, 0], [5, 0], [2, 0], [6, -1], [2, -1], [5, -1]].map(function (_ref) {
  var _ref2 = _slicedToArray(_ref, 2),
    s = _ref2[0],
    a = _ref2[1];
  return N(s, a, 4);
}); // Do Sol Fa Re La Mi Sib Mib Lab
var KEYS_EASY = KEYS.slice(0, 4);
function scale(t) {
  return MAJ.map(function (x, i) {
    return above(t, i, x);
  });
}
function keySig(t) {
  var sc = scale(t),
    sh = sc.filter(function (n) {
      return n.a > 0;
    }).length,
    fl = sc.filter(function (n) {
      return n.a < 0;
    }).length;
  return {
    sh: sh,
    fl: fl
  };
}
/* ---------- acordes ---------- */
var TRI = {
  Mayor: [4, 7],
  Menor: [3, 7],
  Disminuido: [3, 6],
  Aumentado: [4, 8]
};
var SEV = {
  'Séptima de dominante': [4, 7, 10],
  'Séptima mayor': [4, 7, 11],
  'Menor séptima': [3, 7, 10]
};
function chord(root, ints) {
  return [root].concat(_toConsumableArray(ints.map(function (x, i) {
    return above(root, (i + 1) * 2, x);
  })));
}
function triadQ(ns) {
  var t = midi(ns[1]) - midi(ns[0]),
    f = midi(ns[2]) - midi(ns[0]);
  for (var k in TRI) if (TRI[k][0] === t && TRI[k][1] === f) return k;
  return null;
}
var SUF_LAT = {
  Mayor: '',
  Menor: 'm',
  Disminuido: ' dism.',
  Aumentado: ' aum.'
};
var SUF_US = {
  Mayor: '',
  Menor: 'm',
  Disminuido: 'dim',
  Aumentado: 'aug'
};
var chordLat = function chordLat(r, q) {
  return latN(r) + SUF_LAT[q];
};
var chordUs = function chordUs(r, q) {
  return usN(r) + SUF_US[q];
};
var ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
function degreeChord(t, d) {
  var sc = scale(t),
    ns = [sc[d], sc[(d + 2) % 7], sc[(d + 4) % 7]].map(function (n, i) {
      return i && dia(n) < dia(sc[d]) ? N(n.s, n.a, n.o + 1) : n;
    });
  var q = triadQ(ns);
  return {
    root: sc[d],
    q: q,
    ns: ns
  };
}
var romanOf = function romanOf(d, q) {
  return q === 'Mayor' ? ROM[d] : q === 'Menor' ? ROM[d].toLowerCase() : q === 'Disminuido' ? ROM[d].toLowerCase() + '°' : ROM[d] + '+';
};
var keyName = function keyName(t) {
  return latN(t) + ' mayor';
};
/* ---------- ayudantes para armar alternativas ---------- */
var RARE = /^(Mi#|Si#|Dob|Fab|E#|B#|Cb|Fb)( |$)/;
function opts(correct, pool, n) {
  var out = [correct],
    seen = new Set([correct]);
  pool = pool.filter(function (x) {
    return !RARE.test(x);
  });
  var _iterator = _createForOfIteratorHelper(shuffle(pool.slice())),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var x = _step.value;
      if (out.length >= (n || 4)) break;
      if (!seen.has(x)) {
        seen.add(x);
        out.push(x);
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return out;
}
var join = function join(ns) {
  return ns.map(latN).join(' – ');
};

/* =========================================================
   SONIDO (un piano sencillo hecho con osciladores)
   ========================================================= */
function pianoNote(f, at, dur, vol) {
  if (!AC || muted) return;
  var t = AC.currentTime + at,
    g = AC.createGain();
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(vol || .22, t + .015);
  g.gain.exponentialRampToValueAtTime((vol || .22) * .35, t + .35);
  g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  g.connect(AC.destination);
  [[1, 'triangle', 1], [2, 'sine', .35], [3, 'sine', .12]].forEach(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 3),
      k = _ref4[0],
      type = _ref4[1],
      v = _ref4[2];
    var o = AC.createOscillator(),
      gg = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f * k, t);
    gg.gain.value = v;
    o.connect(gg);
    gg.connect(g);
    o.start(t);
    o.stop(t + dur + .05);
  });
}
/* ev: lista de [inicio en segundos, frecuencia, duración] */
function playEv(ev) {
  audioInit();
  ev.forEach(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 3),
      at = _ref6[0],
      f = _ref6[1],
      d = _ref6[2];
    return pianoNote(f, at, d, .2);
  });
}
var seqEv = function seqEv(fs, gap, dur) {
  return fs.map(function (f, i) {
    return [i * gap, f, dur || gap * 1.1];
  });
};

/* =========================================================
   DIBUJOS: pentagrama, figuras, teclado y parlante
   ========================================================= */
function gClef(x, y0, ls) {
  // y0 = línea inferior del pentagrama, ls = distancia entre líneas
  var gy = y0 - ls; // línea de Sol
  ctx.save();
  ctx.strokeStyle = '#1d2b4f';
  ctx.lineWidth = ls * .2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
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
  ctx.stroke();
  ctx.restore();
}
function fClef(x, y0, ls) {
  var fy = y0 - ls * 3; // línea de Fa
  ctx.save();
  ctx.strokeStyle = '#1d2b4f';
  ctx.fillStyle = '#1d2b4f';
  ctx.lineWidth = ls * .26;
  ctx.lineCap = 'round';
  ell(x - ls * .55, fy, ls * .32, ls * .32, '#1d2b4f');
  ctx.beginPath();
  ctx.moveTo(x - ls * .7, fy - ls * .1);
  ctx.quadraticCurveTo(x - ls * .5, fy - ls * 1.1, x + ls * .4, fy - ls * 1);
  ctx.quadraticCurveTo(x + ls * 1.4, fy - ls * .7, x + ls * 1.1, fy + ls * .6);
  ctx.quadraticCurveTo(x + ls * .7, fy + ls * 2, x - ls * .9, fy + ls * 2.7);
  ctx.stroke();
  ell(x + ls * 1.75, fy - ls * .5, ls * .17, ls * .17, '#1d2b4f');
  ell(x + ls * 1.75, fy + ls * .5, ls * .17, ls * .17, '#1d2b4f');
  ctx.restore();
}
function accGlyph(a, x, y, ls, col) {
  ctx.save();
  ctx.strokeStyle = col;
  ctx.lineWidth = ls * .14;
  ctx.lineCap = 'round';
  if (a > 0) {
    ctx.beginPath();
    ctx.moveTo(x - ls * .2, y - ls * 1.1);
    ctx.lineTo(x - ls * .2, y + ls * 1.2);
    ctx.moveTo(x + ls * .2, y - ls * 1.2);
    ctx.lineTo(x + ls * .2, y + ls * 1.1);
    ctx.stroke();
    ctx.lineWidth = ls * .26;
    ctx.beginPath();
    ctx.moveTo(x - ls * .45, y - ls * .25);
    ctx.lineTo(x + ls * .45, y - ls * .45);
    ctx.moveTo(x - ls * .45, y + ls * .45);
    ctx.lineTo(x + ls * .45, y + ls * .25);
    ctx.stroke();
  } else if (a < 0) {
    ctx.beginPath();
    ctx.moveTo(x - ls * .3, y - ls * 1.8);
    ctx.lineTo(x - ls * .3, y + ls * .5);
    ctx.quadraticCurveTo(x + ls * .7, y - ls * .1, x + ls * .3, y - ls * .5);
    ctx.quadraticCurveTo(x, y - ls * .7, x - ls * .3, y - ls * .2);
    ctx.stroke();
  }
  ctx.restore();
}
/* spec: { clef: 'sol' | 'fa', notes: [nota], chord: bool, cols: [color] } */
function drawStaff(x, y, w, h, spec, revealed) {
  box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
  var ls = Math.min(h / 10, w / 14),
    y0 = y + h / 2 + ls * 2,
    base = spec.clef === 'fa' ? 18 : 30; // Sol2 / Mi4 en la línea inferior
  ctx.strokeStyle = '#1d2b4f';
  ctx.lineWidth = Math.max(1.5, ls * .1);
  for (var i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(x + ls * .8, y0 - i * ls);
    ctx.lineTo(x + w - ls * .8, y0 - i * ls);
    ctx.stroke();
  }
  if (spec.clef === 'fa') fClef(x + ls * 2.1, y0, ls);else gClef(x + ls * 2.2, y0, ls);
  var ns = spec.notes,
    n = ns.length,
    x0 = x + ls * 5.2,
    xw = x + w - ls * 1.6 - x0;
  ns.forEach(function (nt, i) {
    var d = dia(nt) - base,
      ny = y0 - d * ls / 2;
    var nx = spec.chord ? x0 + xw / 2 + (i > 0 && dia(nt) - dia(ns[i - 1]) === 1 ? ls * 1.2 : 0) : n === 1 ? x0 + xw / 2 : x0 + xw * (i + .5) / n;
    ctx.strokeStyle = '#1d2b4f';
    ctx.lineWidth = Math.max(1.5, ls * .12);
    for (var L = -2; L >= d; L -= 2) {
      ctx.beginPath();
      ctx.moveTo(nx - ls * 1, y0 - L * ls / 2);
      ctx.lineTo(nx + ls * 1, y0 - L * ls / 2);
      ctx.stroke();
    }
    for (var _L = 10; _L <= d; _L += 2) {
      ctx.beginPath();
      ctx.moveTo(nx - ls * 1, y0 - _L * ls / 2);
      ctx.lineTo(nx + ls * 1, y0 - _L * ls / 2);
      ctx.stroke();
    }
    var col = spec.cols && spec.cols[i] || '#1d2b4f';
    ctx.save();
    ctx.translate(nx, ny);
    ctx.rotate(-.35);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, ls * .68, ls * .48, 0, 0, 7);
    ctx.fill();
    ctx.restore();
    if (nt.a) accGlyph(nt.a, nx - ls * 1.5, ny, ls, col);
    if (!spec.chord || i === n - 1) {
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(1.5, ls * .13);
      ctx.beginPath();
      if (spec.chord) {
        var lo = y0 - (dia(ns[0]) - base) * ls / 2;
        ctx.moveTo(nx + ls * .62, lo - ls * .1);
        ctx.lineTo(nx + ls * .62, ny - ls * 3.3);
      } else if (d < 4) {
        ctx.moveTo(nx + ls * .62, ny - ls * .1);
        ctx.lineTo(nx + ls * .62, ny - ls * 3.4);
      } else {
        ctx.moveTo(nx - ls * .62, ny + ls * .1);
        ctx.lineTo(nx - ls * .62, ny + ls * 3.4);
      }
      ctx.stroke();
    }
    if (revealed && spec.labels) txt(spec.labels[i], nx, y + h - 12, Math.max(16, ls * 1.1), '#2a7a3b');
  });
}
/* fila de nombres de notas con un hueco */
function noteRow(x, y, w, h, row, gap, fillTxt) {
  box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
  var n = row.length,
    cw = (w - 20) / n,
    bh = Math.min(h * .5, cw * 1.1);
  row.forEach(function (s, i) {
    var cx = x + 10 + cw * (i + .5),
      cy = y + h / 2,
      g = i === gap;
    box(cx - cw / 2 + 3, cy - bh / 2, cw - 6, bh, 10, g ? fillTxt ? '#2ec27e' : '#ffd23f' : '#e6ecf7');
    fitTxt(g ? fillTxt || '?' : s, cx, cy + 2, Math.min(30, cw * .42), cw - 10, '#1d2b4f');
  });
}
/* figuras rítmicas: 4 redonda, 2 blanca, 1 negra, .5 corchea, .25 semicorchea */
function figure(v, x, y, s, dot, col) {
  col = col || '#1d2b4f';
  ctx.save();
  ctx.strokeStyle = col;
  ctx.fillStyle = col;
  ctx.lineWidth = s * .12;
  ctx.lineCap = 'round';
  ctx.translate(x, y);
  ctx.save();
  ctx.rotate(-.35);
  ctx.beginPath();
  ctx.ellipse(0, 0, s * .55, s * .38, 0, 0, 7);
  if (v >= 2) {
    ctx.lineWidth = s * .14;
    ctx.stroke();
  } else ctx.fill();
  ctx.restore();
  if (v < 4) {
    ctx.lineWidth = s * .1;
    ctx.beginPath();
    ctx.moveTo(s * .5, -s * .1);
    ctx.lineTo(s * .5, -s * 2.6);
    ctx.stroke();
    var flags = v === .5 ? 1 : v === .25 ? 2 : 0;
    for (var k = 0; k < flags; k++) {
      ctx.beginPath();
      ctx.moveTo(s * .5, -s * 2.6 + k * s * .55);
      ctx.quadraticCurveTo(s * 1.4, -s * 1.9 + k * s * .55, s * 1.05, -s * 1.15 + k * s * .55);
      ctx.stroke();
    }
  }
  if (dot) ell(s * 1.05, s * .05, s * .14, s * .14, col);
  ctx.restore();
}
function drawFigures(x, y, w, h, list) {
  box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
  var n = list.length,
    s = Math.min(h / 4.2, w / (n * 2.6));
  list.forEach(function (f, i) {
    var cx = x + w * (i + .5) / n;
    if (f === '+') txt('+', cx, y + h * .55, s * 1.6, '#1d2b4f');else if (f === '=') txt('=', cx, y + h * .55, s * 1.6, '#1d2b4f');else figure(f.v, cx - s * .2, y + h * .72, s, f.dot);
  });
}
/* teclado de una octava y media; marca: { nombre de tecla: color } */
function drawKeys(x, y, w, h, marks, labels) {
  box(x, y, w, h, 18, '#2b2f45');
  var nW = 10,
    kw = (w - 24) / nW,
    ky = y + 12,
    kh = h - 24;
  for (var i = 0; i < nW; i++) {
    var kx = x + 12 + i * kw,
      nt = N(i, 0, 4 + Math.floor(i / 7)),
      key = latN(nt) + nt.o;
    box(kx + 1, ky, kw - 2, kh, 6, marks && marks[key] || '#fff', 'rgba(0,0,0,.3)', 2);
    if (labels && labels[key]) txt(labels[key], kx + kw / 2, ky + kh - 22, Math.min(26, kw * .45), '#1d2b4f');
  }
  for (var _i = 0; _i < nW - 1; _i++) {
    if (_i % 7 === 2 || _i % 7 === 6) continue;
    var _kx = x + 12 + (_i + 1) * kw - kw * .3;
    box(_kx, ky, kw * .6, kh * .58, 4, '#1b1d2b');
  }
}
function speaker(x, y, s, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#1d2b4f';
  ctx.beginPath();
  ctx.moveTo(-s * .9, -s * .35);
  ctx.lineTo(-s * .4, -s * .35);
  ctx.lineTo(s * .15, -s * .85);
  ctx.lineTo(s * .15, s * .85);
  ctx.lineTo(-s * .4, s * .35);
  ctx.lineTo(-s * .9, s * .35);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1d2b4f';
  ctx.lineWidth = s * .13;
  ctx.lineCap = 'round';
  for (var k = 1; k <= 3; k++) {
    ctx.globalAlpha = t > 0 ? .35 + .65 * Math.max(0, Math.sin(t * 8 - k)) : .5;
    ctx.beginPath();
    ctx.arc(s * .2, 0, s * (.35 + k * .3), -.7, .7);
    ctx.stroke();
  }
  ctx.restore();
}
/* puntos que se iluminan mientras suena cada nota */
function dotsTimeline(x, y, w, ev, el, labels, revealed, correct) {
  var n = ev.length,
    r = Math.min(34, w / (n * 2.8));
  ev.forEach(function (_ref7, i) {
    var _ref8 = _slicedToArray(_ref7, 3),
      at = _ref8[0],
      d = _ref8[2];
    var cx = x + w * (i + .5) / n,
      on = el >= at && el < at + d * .8;
    var col = on ? '#ffd23f' : '#dfe6f3';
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
var NAT_SH = [0, 1, 3, 4, 5],
  NAT_FL = [1, 2, 4, 5, 6]; // letras que aceptan # o b sin nombres raros
function randNote(lo, hi, alter) {
  for (;;) {
    var d = mri(lo, hi),
      n = N(d % 7, 0, Math.floor(d / 7));
    if (alter && Math.random() < .35) {
      n.a = Math.random() < .5 ? 1 : -1;
      if (raro(n)) n.a = 0;
    }
    return n;
  }
}
function noteOpts(n) {
  var sameKind = [];
  for (var s = 0; s < 7; s++) {
    sameKind.push(LAT[s]);
    if (n.a > 0 && NAT_SH.includes(s)) sameKind.push(LAT[s] + '#');
    if (n.a < 0 && NAT_FL.includes(s)) sameKind.push(LAT[s] + 'b');
  }
  var near = [LAT[(n.s + 1) % 7], LAT[(n.s + 6) % 7], LAT[(n.s + 2) % 7]].map(function (x) {
    return x + acc(n.a);
  }).filter(function (x) {
    return sameKind.includes(x);
  });
  return opts(latN(n), near.concat(near, sameKind.filter(function (x) {
    return x !== latN(n);
  })));
}
function genNotas(lv) {
  var bass = lv && Math.random() < .3;
  var n = bass ? randNote(16, 28, false) : lv ? randNote(26, 43, true) : randNote(28, 39, false);
  return {
    q: "\xBFQu\xE9 nota es esta? (clave de ".concat(bass ? 'fa' : 'sol', ")"),
    o: noteOpts(n),
    pic: function pic(x, y, w, h, rv) {
      return drawStaff(x, y, w, h, {
        clef: bass ? 'fa' : 'sol',
        notes: [n],
        labels: [latN(n)]
      }, rv);
    }
  };
}
function genNomen(lv) {
  var t = lv ? mri(0, 5) : mri(0, 1);
  if (t <= 1) {
    var _n = N(mri(0, 6), 0, 4);
    if (t === 0) return {
      q: "\xBFC\xF3mo se escribe ".concat(latN(_n), " en notaci\xF3n americana?"),
      o: opts(usN(_n), [USN[(_n.s + 1) % 7], USN[(_n.s + 6) % 7], USN[(_n.s + 5) % 7], USN[(_n.s + 2) % 7]].concat(USN))
    };
    return {
      q: "En notaci\xF3n americana, \xBFqu\xE9 nota es la letra ".concat(usN(_n), "?"),
      o: opts(latN(_n), [LAT[(_n.s + 1) % 7], LAT[(_n.s + 6) % 7], LAT[(_n.s + 2) % 7]].concat(LAT))
    };
  }
  var n = randNote(28, 34, false);
  n.a = Math.random() < .5 ? 1 : -1;
  if (raro(n)) n.a = -n.a;
  if (raro(n)) n.a = 0;
  var alt = function alt(a) {
      return N(n.s, a, 4);
    },
    nb = N(n.s + 1, n.a, 4);
  if (t === 2) return {
    q: "\xBFC\xF3mo se escribe ".concat(latN(n), " en notaci\xF3n americana?"),
    o: opts(usN(n), [usN(alt(-n.a || 1)), usN(alt(0)), usN(nb), usN(N(n.s + 6, n.a, 4))])
  };
  if (t === 3) return {
    q: "\xBFQu\xE9 nota es ".concat(usN(n), " en notaci\xF3n latina?"),
    o: opts(latN(n), [latN(alt(-n.a || 1)), latN(alt(0)), latN(nb), latN(N(n.s + 6, n.a, 4))])
  };
  var q = mpick(['Mayor', 'Menor']),
    r = N(mri(0, 6), mpick([0, 0, 1, -1]), 4);
  if (raro(r)) r.a = 0;
  if (t === 4) return {
    q: "\xBFQu\xE9 acorde es ".concat(chordUs(r, q), " en notaci\xF3n latina?"),
    o: opts(latN(r) + ' ' + q.toLowerCase(), [latN(r) + ' ' + (q === 'Mayor' ? 'menor' : 'mayor'), latN(N(r.s + 1, r.a)) + ' ' + q.toLowerCase(), latN(N(r.s + 6, r.a)) + ' ' + q.toLowerCase(), latN(N(r.s, r.a ? 0 : 1)) + ' ' + q.toLowerCase()])
  };
  return {
    q: "\xBFC\xF3mo se escribe ".concat(latN(r), " ").concat(q.toLowerCase(), " en cifrado americano?"),
    o: opts(chordUs(r, q), [chordUs(r, q === 'Mayor' ? 'Menor' : 'Mayor'), chordUs(N(r.s + 1, r.a), q), chordUs(N(r.s + 6, r.a), q), usN(r) + (q === 'Mayor' ? 'M7' : '7')])
  };
}
function genInterv(lv) {
  var _loop = function _loop() {
      var root = lv ? randNote(28, 34, true) : randNote(28, 33, false);
      var iv = lv ? mpick(IVS) : mpick(IVS.filter(function (x) {
        return ['2ª mayor', '3ª mayor', '3ª menor', '4ª justa', '5ª justa', '6ª mayor', '8ª justa'].includes(x[0]);
      }));
      var top = above(root, iv[1], iv[2]);
      if (raro(top) || raro(root) || !lv && top.a) return 0; // continue
      var name = intervalName(root, top);
      if (name !== iv[0]) return 0; // continue
      var pic = function pic(x, y, w, h, rv) {
        return drawStaff(x, y, w, h, {
          clef: 'sol',
          notes: [root, top],
          labels: [latN(root), latN(top)]
        }, rv);
      };
      if (!lv) {
        var num = name.split(' ')[0];
        return {
          v: {
            q: "\xBFQu\xE9 intervalo hay de ".concat(latN(root), " a ").concat(latN(top), "?"),
            o: opts(num, ['2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª'].filter(function (x) {
              return Math.abs(parseInt(x) - parseInt(num)) <= 2;
            })),
            pic: pic
          }
        };
      }
      var same = IVS.map(function (x) {
        return x[0];
      }).filter(function (x) {
        return x !== name && Math.abs(parseInt(x) - parseInt(name)) <= 1;
      });
      return {
        v: {
          q: mpick(["\xBFQu\xE9 intervalo forman ".concat(latN(root), " y ").concat(latN(top), "?"), '¿Qué intervalo forman estas dos notas?']),
          o: opts(name, same),
          pic: pic
        }
      };
    },
    _ret;
  for (;;) {
    _ret = _loop();
    if (_ret === 0) continue;
    if (_ret) return _ret.v;
  }
}
function missingOpts(m, shown) {
  var cand = [latN(N(m.s, m.a + 1)), latN(N(m.s, m.a - 1)), latN(N(m.s + 1, 0)), latN(N(m.s + 6, 0)), latN(N(m.s + 1, m.a)), latN(N(m.s + 6, m.a))].filter(function (x) {
    return !/(##|bb)/.test(x) && !shown.includes(x);
  });
  var o = opts(latN(m), cand);
  return o.length >= 4 ? o : opts(latN(m), cand.concat([latN(N(m.s + 1, m.a)), latN(N(m.s + 6, m.a)), latN(N(m.s + 2, 0)), latN(N(m.s + 5, 0))]).filter(function (x) {
    return x !== latN(m);
  }));
}
function genEscalas(lv) {
  var t = lv ? mpick(KEYS) : mpick(KEYS_EASY),
    sc = scale(t),
    k = lv ? mri(0, 3) : mri(0, 1);
  if (k === 0) {
    var m = mri(1, 6),
      shown = sc.map(function (n, i) {
        return i === m ? '?' : latN(n);
      });
    var row = shown.concat([latN(t)]);
    return {
      q: "\xBFQu\xE9 nota falta en la escala de ".concat(keyName(t), "?"),
      o: missingOpts(sc[m], shown),
      pic: function pic(x, y, w, h, rv) {
        return noteRow(x, y, w, h, row, m, rv ? latN(sc[m]) : null);
      }
    };
  }
  if (k === 1) {
    var _keySig = keySig(t),
      sh = _keySig.sh,
      fl = _keySig.fl,
      n = sh + fl,
      word = sh ? 'sostenidos' : fl ? 'bemoles' : 'alteraciones';
    return {
      q: "\xBFCu\xE1nt".concat(sh || fl ? 'os' : 'as', " ").concat(word, " tiene la escala de ").concat(keyName(t), "?"),
      o: opts(String(n), ['0', '1', '2', '3', '4', '5'].filter(function (x) {
        return x !== String(n);
      })),
      pic: function pic(x, y, w, h, rv) {
        return drawStaff(x, y, w, h, {
          clef: 'sol',
          notes: sc.slice(0, 4),
          labels: sc.slice(0, 4).map(latN)
        }, rv);
      }
    };
  }
  if (k === 2) {
    var rel = sc[5],
      others = KEYS.map(function (kk) {
        return scale(kk)[5];
      }).filter(function (n) {
        return latN(n) !== latN(rel);
      }).map(function (n) {
        return latN(n) + ' menor';
      });
    return {
      q: "\xBFCu\xE1l es la relativa menor de ".concat(keyName(t), "?"),
      o: opts(latN(rel) + ' menor', [latN(sc[3]) + ' menor', latN(sc[4]) + ' menor', latN(sc[2]) + ' menor'].concat(_toConsumableArray(others)))
    };
  }
  var d = mpick([3, 4, 6]),
    nm = {
      3: 'la subdominante (IV grado)',
      4: 'la dominante (V grado)',
      6: 'la sensible (VII grado)'
    }[d];
  return {
    q: "\xBFQu\xE9 nota es ".concat(nm, " de ").concat(keyName(t), "?"),
    o: opts(latN(sc[d]), sc.filter(function (_, i) {
      return i !== d && i;
    }).map(latN))
  };
}
function genAcordes(lv) {
  var k = lv ? mri(0, 2) : mri(0, 1);
  var _loop2 = function _loop2() {
      var root = randNote(28, 34, !!lv);
      if (k === 0) {
        var _q = lv ? mpick(Object.keys(TRI)) : mpick(['Mayor', 'Menor']),
          _ns = chord(root, TRI[_q]);
        if (_ns.some(raro)) return 0; // continue
        return {
          v: {
            q: "\xBFQu\xE9 tipo de acorde es ".concat(join(_ns), "?"),
            o: lv ? opts(_q, Object.keys(TRI)) : [_q, _q === 'Mayor' ? 'Menor' : 'Mayor'],
            pic: function pic(x, y, w, h, rv) {
              return drawStaff(x, y, w, h, {
                clef: 'sol',
                notes: _ns,
                chord: true
              }, rv);
            }
          }
        };
      }
      if (k === 1) {
        var _q2 = lv ? mpick(['Mayor', 'Menor', 'Disminuido']) : mpick(['Mayor', 'Menor']),
          _ns2 = chord(root, TRI[_q2]);
        if (_ns2.some(raro)) return 0; // continue
        var wrong = Object.keys(TRI).filter(function (x) {
          return x !== _q2;
        }).map(function (x) {
          return chord(root, TRI[x]);
        }).filter(function (c) {
          return !c.some(raro);
        }).map(join);
        wrong.push(join([_ns2[0], above(_ns2[0], 3, 5), _ns2[2]]));
        return {
          v: {
            q: "\xBFQu\xE9 notas forman el acorde de ".concat(latN(root), " ").concat(_q2.toLowerCase(), "?"),
            o: opts(join(_ns2), wrong)
          }
        };
      }
      var q = mpick(Object.keys(SEV)),
        ns = chord(root, SEV[q]);
      if (ns.some(raro)) return 0; // continue
      return {
        v: {
          q: "\xBFQu\xE9 tipo de acorde de s\xE9ptima es ".concat(join(ns), "?"),
          o: opts(q, [].concat(_toConsumableArray(Object.keys(SEV)), ['Disminuido'])),
          pic: function pic(x, y, w, h, rv) {
            return drawStaff(x, y, w, h, {
              clef: 'sol',
              notes: ns,
              chord: true
            }, rv);
          }
        }
      };
    },
    _ret2;
  for (;;) {
    _ret2 = _loop2();
    if (_ret2 === 0) continue;
    if (_ret2) return _ret2.v;
  }
}
var chordLatOf = function chordLatOf(c) {
  return chordLat(c.root, c.q);
};
function genAcomp(lv) {
  var t = lv ? mpick(KEYS) : mpick(KEYS_EASY),
    cs = [0, 1, 2, 3, 4, 5, 6].map(function (d) {
      return degreeChord(t, d);
    }),
    k = lv ? mri(0, 3) : mri(0, 1);
  if (k === 0) {
    var d = lv ? mri(0, 6) : mpick([0, 3, 4]);
    return {
      q: "En ".concat(keyName(t), ", \xBFcu\xE1l es el acorde del grado ").concat(romanOf(d, cs[d].q), "?"),
      o: opts(chordLatOf(cs[d]), cs.filter(function (_, i) {
        return i !== d;
      }).map(chordLatOf))
    };
  }
  if (k === 1) {
    var deg = mpick([1, 2, 3, 5, 6]),
      note = scale(t)[deg],
      three = [0, 3, 4],
      ok = three.find(function (d) {
        return cs[d].ns.some(function (n) {
          return pc(n) === pc(note);
        });
      });
    return {
      q: "En ".concat(keyName(t), ", \xBFqu\xE9 acorde (I, IV o V) contiene la nota ").concat(latN(note), "?"),
      o: [chordLatOf(cs[ok])].concat(_toConsumableArray(three.filter(function (d) {
        return d !== ok;
      }).map(function (d) {
        return chordLatOf(cs[d]);
      })))
    };
  }
  if (k === 2) {
    var v = cs[4].root,
      _ans = latN(v) + '7';
    return {
      q: "\xBFCu\xE1l es el acorde de dominante con s\xE9ptima (V7) de ".concat(keyName(t), "?"),
      o: opts(_ans, [latN(cs[3].root) + '7', latN(t) + '7', latN(cs[1].root) + '7', latN(cs[5].root) + '7'])
    };
  }
  var prog = mpick([[0, 3, 4], [0, 4, 5, 3], [0, 5, 3, 4], [1, 4, 0]]),
    name = prog.map(function (d) {
      return romanOf(d, cs[d].q);
    }).join('–');
  var ans = prog.map(function (d) {
    return chordLatOf(cs[d]);
  }).join(' – ');
  var shift = function shift(s) {
    return prog.map(function (d) {
      return chordLatOf(cs[(d + s) % 7]);
    }).join(' – ');
  };
  var swap = prog.slice().reverse().map(function (d) {
    return chordLatOf(cs[d]);
  }).join(' – ');
  return {
    q: "En ".concat(keyName(t), ", \xBFqu\xE9 acordes forman la progresi\xF3n ").concat(name, "?"),
    o: opts(ans, [shift(1), shift(6), swap, shift(2)].filter(function (x) {
      return x.length <= 26;
    }))
  };
}
function genRomanos(lv) {
  var t = lv ? mpick(KEYS) : mpick(KEYS_EASY),
    cs = [0, 1, 2, 3, 4, 5, 6].map(function (d) {
      return degreeChord(t, d);
    }),
    all = cs.map(function (c, d) {
      return romanOf(d, c.q);
    }),
    k = lv ? mri(0, 2) : 0;
  if (k === 0) {
    var _d2 = lv ? mri(0, 6) : mpick([0, 3, 4]);
    return {
      q: "En ".concat(keyName(t), ", \xBFqu\xE9 grado (n\xFAmero romano) es el acorde ").concat(chordLatOf(cs[_d2]), "?"),
      o: opts(all[_d2], all.filter(function (_, i) {
        return i !== _d2;
      }))
    };
  }
  if (k === 1) {
    var _d3 = mpick([1, 2, 5, 6]);
    return {
      q: "En ".concat(keyName(t), ", \xBFqu\xE9 acorde corresponde al grado ").concat(all[_d3], "?"),
      o: opts(chordLatOf(cs[_d3]), [latN(cs[_d3].root) + (cs[_d3].q === 'Menor' ? '' : 'm')].concat(_toConsumableArray(cs.filter(function (_, i) {
        return i !== _d3;
      }).map(chordLatOf))))
    };
  }
  var d = mri(0, 5);
  return {
    q: "En ".concat(usN(t), " mayor (cifrado americano), \xBFcu\xE1l es el acorde ").concat(all[d], "?"),
    o: opts(chordUs(cs[d].root, cs[d].q), cs.filter(function (_, i) {
      return i !== d;
    }).map(function (c) {
      return chordUs(c.root, c.q);
    }))
  };
}
var FIG = [[4, 'redonda', 'redondas'], [2, 'blanca', 'blancas'], [1, 'negra', 'negras'], [.5, 'corchea', 'corcheas'], [.25, 'semicorchea', 'semicorcheas']];
function genRitmo(lv) {
  var k = lv ? mri(0, 2) : mri(0, 1);
  var numOpts = function numOpts(n, max) {
    return opts(String(n), Array.from({
      length: max
    }, function (_, i) {
      return String(i + 1);
    }).filter(function (x) {
      return Math.abs(+x - n) <= 3;
    }));
  };
  if (k === 0) {
    var big = mpick(FIG.slice(0, lv ? 3 : 2)),
      small = mpick(FIG.filter(function (f) {
        return f[0] < big[0] && big[0] / f[0] <= (lv ? 16 : 4);
      }));
    var n = big[0] / small[0];
    return {
      q: "\xBFCu\xE1ntas ".concat(small[2], " caben en una ").concat(big[1], "?"),
      o: numOpts(n, 16),
      pic: function pic(x, y, w, h) {
        return drawFigures(x, y, w, h, [{
          v: big[0]
        }, '=', {
          v: small[0]
        }]);
      }
    };
  }
  if (k === 1) {
    var f = mpick(FIG.slice(0, lv ? 4 : 3)),
      _n2 = f[0];
    return {
      q: "En comp\xE1s de 4/4, \xBFcu\xE1ntos tiempos dura una ".concat(f[1], "?"),
      o: _n2 < 1 ? opts(_n2 === .5 ? 'Medio tiempo' : 'Un cuarto de tiempo', ['Medio tiempo', 'Un cuarto de tiempo', '1', '2']) : numOpts(_n2, 6),
      pic: function pic(x, y, w, h) {
        return drawFigures(x, y, w, h, [{
          v: f[0]
        }]);
      }
    };
  }
  var a = mpick(FIG.slice(1, 3)),
    b = mpick(FIG.slice(1, 4)),
    dot = Math.random() < .5,
    total = a[0] * (dot ? 1.5 : 1) + b[0];
  if (total % 1) return genRitmo(lv);
  return {
    q: "\xBFCu\xE1ntos tiempos suman estas figuras en 4/4?",
    o: numOpts(total, 8),
    pic: function pic(x, y, w, h) {
      return drawFigures(x, y, w, h, [{
        v: a[0],
        dot: dot
      }, '+', {
        v: b[0]
      }]);
    }
  };
}
/* ---------- temas con sonido ---------- */
function audioQ(q, o, ev, draw, extra) {
  var dur = ev.reduce(function (m, e) {
    return Math.max(m, e[0] + e[2]);
  }, 0);
  return Object.assign({
    q: q,
    o: o,
    audio: true,
    ev: ev,
    dur: dur,
    snd: function snd() {
      playEv(ev);
      return dur;
    },
    pic: function pic(x, y, w, h, rv, el) {
      return draw(x, y, w, h, rv, el);
    }
  }, extra || {});
}
function genDesaf(lv) {
  var labels = ['1ª nota', '2ª nota', '3ª nota', '4ª nota'],
    bad = mri(0, 3),
    cents = (lv ? mri(32, 45) : mri(70, 95)) * (Math.random() < .5 ? -1 : 1);
  var ms;
  if (!lv) {
    var m = midi(randNote(28, 33, false));
    ms = [m, m, m, m];
  } else {
    var t = mpick(KEYS_EASY),
      sc = scale(t),
      st = mri(0, 3);
    ms = [0, 1, 2, 3].map(function (i) {
      return midi(sc[st + i] || above(t, 7, 12));
    });
  }
  var ev = ms.map(function (m, i) {
    return [.15 + i * .9, freq(m, i === bad ? cents : 0), .8];
  });
  return audioQ(lv ? 'Suenan 4 notas de una escala. ¿Cuál está desafinada?' : 'Suena la misma nota 4 veces. ¿Cuál está desafinada?', [labels[bad]].concat(_toConsumableArray(labels.filter(function (_, i) {
    return i !== bad;
  }))), ev, function (x, y, w, h, rv, el) {
    box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
    speaker(x + w / 2, y + h * .3, Math.min(h * .2, 40), el < ev[3][0] + 1 ? el : 0);
    dotsTimeline(x, y + h * .72, w, ev, el, null, rv, bad);
  }, {
    fixed: labels
  });
}
function genAdivina(lv) {
  var pool = lv ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4],
    d = mpick(pool),
    n = N(d % 7, 0, 4 + Math.floor(d / 7)),
    name = d === 7 ? 'Do agudo' : latN(n);
  var nameOf = function nameOf(i) {
    return i === 7 ? 'Do agudo' : LAT[i];
  };
  var near = pool.filter(function (i) {
    return i !== d;
  }).sort(function (a, b) {
    return Math.abs(a - d) - Math.abs(b - d);
  }).slice(0, lv ? 3 : 4).map(nameOf);
  var ev = [[.15, freq(60), .9], [1.35, freq(midi(n)), 1.1]];
  return audioQ('Primero suena Do. ¿Qué nota suena después?', opts(name, near), ev, function (x, y, w, h, rv, el) {
    var key = latN(n) + n.o;
    drawKeys(x, y, w, h, Object.assign({
      Do4: el >= .15 && el < 1 ? '#ffd23f' : '#cfe3ff'
    }, rv ? _defineProperty({}, key, '#2ec27e') : el >= 1.35 && el < 2.4 ? {} : {}), Object.assign({
      Do4: 'Do'
    }, rv ? _defineProperty({}, key, name === 'Do agudo' ? 'Do' : name) : {}));
  });
}
function genOido(lv) {
  var k = lv ? mri(0, 2) : mri(0, 2);
  var root = midi(randNote(28, 32, false));
  var plain = function plain(x, y, w, h, rv, el, ev) {
    box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
    speaker(x + w / 2, y + h * .3, Math.min(h * .2, 40), el < 4 ? el : 0);
    dotsTimeline(x + w * .1, y + h * .72, w * .8, ev, el, ev.map(function () {
      return '♪';
    }), false);
  };
  if (!lv && k === 0) {
    var pats = {
        Sube: [0, 2, 4],
        Baja: [4, 2, 0],
        'Se queda igual': [0, 0, 0],
        'Sube y baja': [0, 4, 0]
      },
      ans = mpick(Object.keys(pats));
    var sc = scale(N(0, 0, 4)),
      _ev = pats[ans].map(function (d, i) {
        return [.15 + i * .75, freq(midi(sc[d]) + root - 60), .7];
      });
    return audioQ('Escucha la melodía. ¿Cómo se mueve?', opts(ans, Object.keys(pats)), _ev, function (x, y, w, h, rv, el) {
      return plain(x, y, w, h, rv, el, _ev);
    });
  }
  if (!lv && k === 1) {
    var n = mri(2, 5),
      _ev2 = Array.from({
        length: n
      }, function (_, i) {
        return [.15 + i * .65, freq(root + mpick([0, 2, 4, 5, 7])), .55];
      });
    return audioQ('¿Cuántas notas sonaron?', opts(String(n), ['2', '3', '4', '5']), _ev2, function (x, y, w, h, rv, el) {
      box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
      speaker(x + w / 2, y + h / 2, Math.min(h * .25, 50), el < 4 ? el : 0);
    });
  }
  if (k === 2 || !lv && k === 2) {
    var q = lv ? mpick(Object.keys(TRI)) : mpick(['Mayor', 'Menor']),
      ints = [0].concat(_toConsumableArray(TRI[q]));
    var _ev3 = [].concat(_toConsumableArray(ints.map(function (s, i) {
      return [.15 + i * .45, freq(root + s), .5];
    })), _toConsumableArray(ints.map(function (s) {
      return [1.6, freq(root + s), 1.4];
    })));
    var o = lv ? opts(q, Object.keys(TRI)) : [q === 'Mayor' ? 'Mayor (alegre)' : 'Menor (triste)', q === 'Mayor' ? 'Menor (triste)' : 'Mayor (alegre)'];
    return audioQ(lv ? '¿Qué tipo de acorde suena?' : '¿El acorde suena mayor (alegre) o menor (triste)?', o, _ev3, function (x, y, w, h, rv, el) {
      box(x, y, w, h, 18, '#fffdf4', 'rgba(0,0,0,.12)', 3);
      speaker(x + w / 2, y + h / 2, Math.min(h * .25, 50), el < 3.2 ? el : 0);
    });
  }
  var ivs = [['2ª', 2], ['3ª', 4], ['4ª', 5], ['5ª', 7], ['8ª', 12]],
    iv = mpick(ivs),
    up = k === 0;
  var ev = up ? [[.15, freq(root), .8], [1.05, freq(root + iv[1]), 1]] : [[.15, freq(root), 1.6], [.15, freq(root + iv[1]), 1.6]];
  return audioQ(up ? 'Suenan dos notas, una después de la otra. ¿Qué intervalo es?' : 'Suenan dos notas juntas. ¿Qué intervalo es?', opts(iv[0], ivs.map(function (x) {
    return x[0];
  })), ev, function (x, y, w, h, rv, el) {
    return plain(x, y, w, h, rv, el, up ? ev : ev.slice(0, 1));
  });
}