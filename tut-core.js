function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toArray(e) { return _iterableToArray(e) || _unsupportedIterableToArray(e) || _nonIterableRest(); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* =========================================================
   TUTORIALES · motor de teoría musical
   1) teoría  2) sonido  3) dibujos animados  4) preguntas teóricas
   5) ejercicios prácticos de piano
   Las notas se escriben 'C4', 'F#4', 'Bb3' (Do central = C4).
   Las respuestas se calculan con reglas de teoría.
   ========================================================= */

/* ---------- 1) teoría ---------- */
var LAT = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'],
  USA = 'CDEFGAB',
  SEMI = [0, 2, 4, 5, 7, 9, 11];
var ri = function ri(a, b) {
    return a + Math.floor(Math.random() * (b - a + 1));
  },
  pick = function pick(a) {
    return a[ri(0, a.length - 1)];
  };
var mix = function mix(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = ri(0, i);
    var _ref = [a[j], a[i]];
    a[i] = _ref[0];
    a[j] = _ref[1];
  }
  return a;
};
var acc = function acc(a) {
  return a > 0 ? '♯'.repeat(a) : '♭'.repeat(-a);
};
var N = function N(x) {
  if (typeof x !== 'string') return x;
  var m = /^([A-G])(#*|b*)(\d?)$/.exec(x);
  return {
    s: USA.indexOf(m[1]),
    a: m[2][0] === '#' ? m[2].length : -m[2].length,
    o: m[3] === '' ? 4 : +m[3]
  };
};
var lat = function lat(n) {
    n = N(n);
    return LAT[n.s] + acc(n.a);
  },
  usa = function usa(n) {
    n = N(n);
    return USA[n.s] + acc(n.a);
  };
var dia = function dia(n) {
    n = N(n);
    return n.o * 7 + n.s;
  },
  midi = function midi(n) {
    n = N(n);
    return 12 * (n.o + 1) + SEMI[n.s] + n.a;
  },
  pc = function pc(n) {
    return (midi(n) % 12 + 12) % 12;
  };
var fromDia = function fromDia(d) {
  var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  return {
    s: d % 7,
    a: a,
    o: Math.floor(d / 7)
  };
};
var up = function up(n, st, se) {
  n = N(n);
  var r = fromDia(dia(n) + st);
  r.a = midi(n) + se - midi(r);
  return r;
};
var down = function down(n, st, se) {
  n = N(n);
  var r = fromDia(dia(n) - st);
  r.a = midi(n) - se - midi(r);
  return r;
};
var octv = function octv(n, k) {
  n = N(n);
  return {
    s: n.s,
    a: n.a,
    o: n.o + k
  };
};
/* nota de uso común: sin dobles alteraciones ni Mi♯, Si♯, Do♭, Fa♭ */
var nice = function nice(n) {
  n = N(n);
  return Math.abs(n.a) < 2 && !(n.a === 1 && (n.s === 2 || n.s === 6)) && !(n.a === -1 && (n.s === 0 || n.s === 3));
};
var names = function names(ns) {
  return ns.map(lat).join(' – ');
};
var IV = {
  '2ª menor': [1, 1],
  '2ª mayor': [1, 2],
  '3ª menor': [2, 3],
  '3ª mayor': [2, 4],
  '4ª justa': [3, 5],
  '4ª aumentada': [3, 6],
  '5ª disminuida': [4, 6],
  '5ª justa': [4, 7],
  '5ª aumentada': [4, 8],
  '6ª menor': [5, 8],
  '6ª mayor': [5, 9],
  '7ª disminuida': [6, 9],
  '7ª menor': [6, 10],
  '7ª mayor': [6, 11],
  '8ª justa': [7, 12],
  '2ª aumentada': [1, 3],
  '9ª menor': [8, 13],
  '9ª mayor': [8, 14],
  '10ª menor': [9, 15],
  '10ª mayor': [9, 16],
  '11ª justa': [10, 17],
  '11ª aumentada': [10, 18],
  '12ª justa': [11, 19],
  '13ª menor': [12, 20],
  '13ª mayor': [12, 21]
};
var IV_BAS = ['2ª menor', '2ª mayor', '3ª menor', '3ª mayor', '4ª justa', '5ª justa', '6ª menor', '6ª mayor', '7ª menor', '7ª mayor', '8ª justa'];
var IV_ALT = ['4ª aumentada', '5ª disminuida', '5ª aumentada', '7ª disminuida', '2ª aumentada', '4ª justa', '5ª justa', '3ª menor', '6ª mayor'];
var IV_COM = ['9ª menor', '9ª mayor', '10ª menor', '10ª mayor', '11ª justa', '11ª aumentada', '12ª justa', '13ª menor', '13ª mayor'];
var QL = {
  // tipo: [nombre, cifrado, intervalos]
  M: ['mayor', '', [[2, 4], [4, 7]]],
  m: ['menor', 'm', [[2, 3], [4, 7]]],
  dim: ['disminuido', 'dim', [[2, 3], [4, 6]]],
  aug: ['aumentado', 'aug', [[2, 4], [4, 8]]],
  sus2: ['sus2', 'sus2', [[1, 2], [4, 7]]],
  sus4: ['sus4', 'sus4', [[3, 5], [4, 7]]],
  7: ['séptima de dominante', '7', [[2, 4], [4, 7], [6, 10]]],
  maj7: ['séptima mayor', 'maj7', [[2, 4], [4, 7], [6, 11]]],
  m7: ['menor séptima', 'm7', [[2, 3], [4, 7], [6, 10]]],
  m7b5: ['semidisminuido', 'm7♭5', [[2, 3], [4, 6], [6, 10]]],
  dim7: ['séptima disminuida', 'dim7', [[2, 3], [4, 6], [6, 9]]],
  6: ['sexta', '6', [[2, 4], [4, 7], [5, 9]]],
  add9: ['add9', 'add9', [[2, 4], [4, 7], [8, 14]]],
  9: ['novena de dominante', '9', [[2, 4], [4, 7], [6, 10], [8, 14]]],
  maj9: ['novena mayor', 'maj9', [[2, 4], [4, 7], [6, 11], [8, 14]]],
  m9: ['menor novena', 'm9', [[2, 3], [4, 7], [6, 10], [8, 14]]],
  '7b9': ['séptima con ♭9', '7♭9', [[2, 4], [4, 7], [6, 10], [8, 13]]],
  '7#9': ['séptima con ♯9', '7♯9', [[2, 4], [4, 7], [6, 10], [8, 15]]],
  13: ['trecena', '13', [[2, 4], [4, 7], [6, 10], [8, 14], [12, 21]]]
};
/* acorde; inv = inversión (0 fundamental, 1 primera…) */
function chord(r) {
  var q = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'M';
  var inv = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  var c = [N(r)].concat(_toConsumableArray(QL[q][2].map(function (_ref2) {
    var _ref3 = _slicedToArray(_ref2, 2),
      a = _ref3[0],
      b = _ref3[1];
    return up(r, a, b);
  })));
  for (var i = 0; i < inv; i++) c = [].concat(_toConsumableArray(c.slice(1)), [octv(c[0], 1)]);
  return c;
}
var cName = function cName(r, q) {
    return lat(r) + ' ' + QL[q][0];
  },
  cSym = function cSym(r, q) {
    return usa(r) + QL[q][1];
  };
var cStr = function cStr(c) {
  return c.map(function (n) {
    n = N(n);
    return USA[n.s] + (n.a > 0 ? '#'.repeat(n.a) : 'b'.repeat(-n.a)) + n.o;
  }).join('+');
};
var seven = function seven(se) {
  return se.map(function (x, i) {
    return [i, x];
  });
};
var SC = {
  'mayor': seven([0, 2, 4, 5, 7, 9, 11]),
  'menor natural': seven([0, 2, 3, 5, 7, 8, 10]),
  'menor armónica': seven([0, 2, 3, 5, 7, 8, 11]),
  'menor melódica': seven([0, 2, 3, 5, 7, 9, 11]),
  'dórica': seven([0, 2, 3, 5, 7, 9, 10]),
  'frigia': seven([0, 1, 3, 5, 7, 8, 10]),
  'lidia': seven([0, 2, 4, 6, 7, 9, 11]),
  'mixolidia': seven([0, 2, 4, 5, 7, 9, 10]),
  'locria': seven([0, 1, 3, 5, 6, 8, 10]),
  'lidia dominante': seven([0, 2, 4, 6, 7, 9, 10]),
  'alterada': seven([0, 1, 3, 4, 6, 8, 10]),
  'pentatónica mayor': [[0, 0], [1, 2], [2, 4], [4, 7], [5, 9]],
  'pentatónica menor': [[0, 0], [2, 3], [3, 5], [4, 7], [6, 10]],
  'de blues': [[0, 0], [2, 3], [3, 5], [4, 6], [4, 7], [6, 10]],
  'de tonos enteros': [[0, 0], [1, 2], [2, 4], [3, 6], [4, 8], [6, 10]],
  'disminuida': [[0, 0], [1, 2], [2, 3], [3, 5], [4, 6], [5, 8], [5, 9], [6, 11]]
};
var scale = function scale(t) {
  var k = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'mayor';
  return SC[k].map(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 2),
      a = _ref5[0],
      b = _ref5[1];
    return up(t, a, b);
  });
};
var MODES = ['mayor (jónico)', 'dórico', 'frigio', 'lidio', 'mixolidio', 'menor (eólico)', 'locrio'];
var KM = ['C', 'G', 'D', 'A', 'E', 'B', 'F', 'Bb', 'Eb', 'Ab', 'Db'],
  KM5 = ['C', 'G', 'D', 'F', 'Bb'],
  Km = ['A', 'E', 'B', 'F#', 'C#', 'D', 'G', 'C', 'F', 'Bb'];
/* posición en el círculo de quintas: + sostenidos, − bemoles */
var fifths = function fifths(t, minor) {
  return 'FCGDAEB'.indexOf(USA[N(t).s]) - 1 + 7 * N(t).a - (minor ? 3 : 0);
};
var altTxt = function altTxt(f) {
  return f === 0 ? 'Ninguna' : Math.abs(f) + (f > 0 ? ' sostenido' : ' bemol') + (Math.abs(f) > 1 ? f > 0 ? 's' : 'es' : '');
};
var ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
/* acorde diatónico sobre un grado (0–6) */
function deg(t, d) {
  var k = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'mayor';
  var sev = arguments.length > 3 ? arguments[3] : undefined;
  var sc = scale(t, k),
    at = function at(i) {
      return octv(sc[i % 7], Math.floor(i / 7));
    },
    ns = [0, 2, 4, 6].slice(0, sev ? 4 : 3).map(function (i) {
      return at(d + i);
    }),
    iv = ns.slice(1).map(function (n) {
      return midi(n) - midi(ns[0]);
    }).join();
  var q = Object.keys(QL).find(function (q) {
    return QL[q][2].map(function (x) {
      return x[1];
    }).join() === iv;
  });
  var small = q && 'm dim m7 m7b5 dim7'.split(' ').includes(q),
    r = (small ? ROM[d].toLowerCase() : ROM[d]) + (q === 'dim' ? '°' : q === 'aug' ? '+' : q === 'm7b5' ? 'ø7' : q === 'dim7' ? '°7' : sev ? q === 'maj7' ? 'maj7' : '7' : '');
  return {
    ns: ns,
    q: q,
    root: ns[0],
    rom: r
  };
}
var progStr = function progStr(t, ds) {
  return ds.map(function (d) {
    return cStr(deg(t, d).ns.map(function (n) {
      return midi(n) > 76 ? octv(n, -1) : n;
    }));
  }).join(' ');
};

/* ---------- 2) sonido ---------- */
var AC = null,
  OUT = null,
  muted = false;
try {
  muted = localStorage.getItem('tut-mudo') === '1';
} catch (e) {}
function audioOn() {
  try {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      OUT = AC.createDynamicsCompressor();
      OUT.connect(AC.destination);
    }
    if (AC.state === 'suspended') AC.resume().catch(function () {});
  } catch (e) {}
  return AC;
}
var voices = [];
function tone(m) {
  var at = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var dur = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : .6;
  var vol = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : .2;
  var type = arguments.length > 4 ? arguments[4] : undefined;
  if (muted || !audioOn()) return;
  var t = AC.currentTime + at,
    g = AC.createGain(),
    f = 440 * Math.pow(2, (m - 69) / 12);
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + .012);
  if (type) {
    g.gain.setValueAtTime(vol, t + Math.max(.02, dur - .05));
    g.gain.linearRampToValueAtTime(.0001, t + dur);
  } else {
    g.gain.exponentialRampToValueAtTime(vol * .4, t + .3);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur + .35);
  }
  g.connect(OUT);
  (type ? [[1, type, 1]] : [[1, 'triangle', 1], [2, 'sine', .32], [3, 'sine', .12], [4, 'sine', .05]]).forEach(function (_ref6) {
    var _ref7 = _slicedToArray(_ref6, 3),
      k = _ref7[0],
      ty = _ref7[1],
      v = _ref7[2];
    var o = AC.createOscillator(),
      gg = AC.createGain();
    o.type = ty;
    o.frequency.value = f * k;
    gg.gain.value = v;
    o.connect(gg);
    gg.connect(g);
    o.start(t);
    o.stop(t + dur + .4);
    voices.push(o);
  });
  if (voices.length > 400) voices = voices.slice(-200);
}
function click(at, strong) {
  if (muted || !audioOn()) return;
  var t = AC.currentTime + at,
    o = AC.createOscillator(),
    g = AC.createGain();
  o.type = 'square';
  o.frequency.value = strong ? 1600 : 1100;
  g.gain.setValueAtTime(.07, t);
  g.gain.exponentialRampToValueAtTime(.0001, t + .05);
  o.connect(g);
  g.connect(OUT);
  o.start(t);
  o.stop(t + .06);
  voices.push(o);
}
var FX = {
  ok: function ok() {
    tone(76, 0, .12, .12);
    tone(83, .1, .25, .12);
  },
  bad: function bad() {
    tone(50, 0, .3, .14);
    tone(49, .08, .3, .1);
  },
  move: function move() {
    return tone(84, 0, .04, .04);
  },
  win: function win() {
    return [60, 64, 67, 72, 76, 79, 84].forEach(function (m, i) {
      return tone(m, i * .11, .5, .14);
    });
  }
};
/* "C4 E4 G4" seguidas · "C4+E4+G4" juntas · "C4:2" dura 2 pulsos · "_" silencio.  También { s, bpm, w (timbre), v (volumen) } */
function seqEv(x) {
  var o = typeof x === 'string' ? {
      s: x
    } : x,
    b = 60 / (o.bpm || 110);
  var t = 0;
  return o.s.trim().split(/\s+/).map(function (tk, i) {
    var _tk$split = tk.split(':'),
      _tk$split2 = _slicedToArray(_tk$split, 2),
      ns = _tk$split2[0],
      d = _tk$split2[1],
      L = (d ? +d : 1) * b,
      e = {
        t: t,
        d: L,
        i: i,
        m: ns === '_' ? [] : ns.split('+').map(midi),
        w: o.w,
        v: o.fade ? o.fade[i] : o.v
      };
    t += L;
    return e;
  });
}
/* reproduce eventos e ilumina lo que suena: elementos con data-i y teclas con data-m */
var playId = 0,
  timers = [];
function stopAll() {
  playId++;
  timers.forEach(clearTimeout);
  timers = [];
  voices.forEach(function (o) {
    try {
      o.stop();
    } catch (e) {}
  });
  voices = [];
  document.querySelectorAll('.on').forEach(function (e) {
    return e.classList.remove('on');
  });
}
function play(ev, root, done) {
  stopAll();
  audioOn();
  var id = playId,
    L0 = .06;
  var end = 0;
  var later = function later(s, f) {
    return timers.push(setTimeout(function () {
      if (id === playId) f();
    }, s * 1000));
  };
  ev.forEach(function (e) {
    if (e.click) click(L0 + e.t, e.click === 2);
    (e.m || []).forEach(function (m) {
      return tone(m, L0 + e.t, e.d * .95, e.v || (e.m.length > 2 ? .13 : .19), e.w);
    });
    end = Math.max(end, e.t + e.d);
    if (!root) return;
    var els = [].concat(_toConsumableArray(e.i != null ? root.querySelectorAll("[data-i=\"".concat(e.i, "\"]")) : []), _toConsumableArray((e.m || []).flatMap(function (m) {
      return _toConsumableArray(root.querySelectorAll("[data-m=\"".concat(m, "\"]")));
    })));
    later(L0 + e.t, function () {
      return els.forEach(function (x) {
        return x.classList.add('on');
      });
    });
    later(L0 + e.t + e.d * .92, function () {
      return els.forEach(function (x) {
        return x.classList.remove('on');
      });
    });
  });
  if (done) later(end + .1, done);
  return end;
}

/* ---------- 3) dibujos (SVG) ---------- */
var INK = '#1d2b4f',
  svg = function svg(w, h, s) {
    var c = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return "<svg class=\"dib ".concat(c, "\" viewBox=\"0 0 ").concat(w, " ").concat(h, "\" style=\"--r:").concat(w / h, "\" role=\"img\" aria-hidden=\"true\">").concat(s, "</svg>");
  };
var ln = function ln(x1, y1, x2, y2) {
  var w = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1.3;
  var c = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : INK;
  return "<line x1=\"".concat(x1, "\" y1=\"").concat(y1, "\" x2=\"").concat(x2, "\" y2=\"").concat(y2, "\" stroke=\"").concat(c, "\" stroke-width=\"").concat(w, "\" stroke-linecap=\"round\"/>");
};
var tx = function tx(s, x, y) {
  var z = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 12;
  var c = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : INK;
  var x2 = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : '';
  return "<text x=\"".concat(x, "\" y=\"").concat(y, "\" font-size=\"").concat(z, "\" fill=\"").concat(c, "\" text-anchor=\"middle\" ").concat(x2, ">").concat(s, "</text>");
};
var CLEF = {
  g: function g(x, y) {
    return "<path d=\"M".concat(x + 1.5, " ").concat(y + 16, "Q").concat(x - 5, " ").concat(y + 19, " ").concat(x - 3.5, " ").concat(y + 12.5, "L").concat(x + 2, " ").concat(y - 49, "Q").concat(x + 9, " ").concat(y - 56, " ").concat(x + 5.5, " ").concat(y - 43, "Q").concat(x - 11, " ").concat(y - 27, " ").concat(x - 10.5, " ").concat(y - 10, "Q").concat(x - 9.5, " ").concat(y + 7, " ").concat(x + 2, " ").concat(y + 5.5, "Q").concat(x + 13, " ").concat(y + 2, " ").concat(x + 11, " ").concat(y - 15.5, "Q").concat(x + 8, " ").concat(y - 24, " ").concat(x - .5, " ").concat(y - 20, "Q").concat(x - 5.5, " ").concat(y - 14, " ").concat(x - .5, " ").concat(y - 8.5, "\" fill=\"none\" stroke=\"").concat(INK, "\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>");
  },
  f: function f(x, y) {
    var f = y - 30;
    return "<circle cx=\"".concat(x - 5.5, "\" cy=\"").concat(f, "\" r=\"3.2\" fill=\"").concat(INK, "\"/><path d=\"M").concat(x - 7, " ").concat(f - 1, "Q").concat(x - 5, " ").concat(f - 11, " ").concat(x + 4, " ").concat(f - 10, "Q").concat(x + 14, " ").concat(f - 7, " ").concat(x + 11, " ").concat(f + 6, "Q").concat(x + 7, " ").concat(f + 20, " ").concat(x - 9, " ").concat(f + 27, "\" fill=\"none\" stroke=\"").concat(INK, "\" stroke-width=\"2.7\" stroke-linecap=\"round\"/><circle cx=\"").concat(x + 17.5, "\" cy=\"").concat(f - 5, "\" r=\"1.8\" fill=\"").concat(INK, "\"/><circle cx=\"").concat(x + 17.5, "\" cy=\"").concat(f + 5, "\" r=\"1.8\" fill=\"").concat(INK, "\"/>");
  }
};
var accS = function accS(a, x, y) {
  return a > 0 ? Array.from({
    length: a
  }, function (_, k) {
    var X = x - k * 8;
    return "<path d=\"M".concat(X - 1.8, " ").concat(y - 8, "V").concat(y + 9, "M").concat(X + 1.8, " ").concat(y - 9, "V").concat(y + 8, "\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M").concat(X - 4.3, " ").concat(y - 2.2, "L").concat(X + 4.3, " ").concat(y - 4.4, "M").concat(X - 4.3, " ").concat(y + 4.4, "L").concat(X + 4.3, " ").concat(y + 2.2, "\" stroke=\"currentColor\" stroke-width=\"2.4\"/>");
  }).join('') : a < 0 ? Array.from({
    length: -a
  }, function (_, k) {
    var X = x - k * 7;
    return "<path d=\"M".concat(X - 2.5, " ").concat(y - 14, "V").concat(y + 5, "Q").concat(X + 6, " ").concat(y - 1, " ").concat(X + 2.8, " ").concat(y - 4.6, "Q").concat(X, " ").concat(y - 6, " ").concat(X - 2.5, " ").concat(y - 1.5, "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/>");
  }).join('') : '';
};
/* pentagrama: { k:'staff', clef:'g'|'f', key:±n, time:'4/4', n:[nota | [notas]], lab:true|[textos] } */
function staff(v) {
  var clef = v.clef || 'g',
    base = clef === 'g' ? 30 : 18,
    ns = (v.n || []).map(function (c) {
      return (Array.isArray(c) ? c : [c]).map(N);
    }),
    y0 = 82;
  var s = '',
    x = 50;
  var key = v.key || 0,
    ord = key > 0 ? [38, 35, 39, 36, 33, 37, 34] : [34, 37, 33, 36, 32, 35, 31];
  for (var i = 0; i < Math.abs(key); i++, x += 10) s += "<g class=\"ap\" style=\"--d:".concat(i, "\" color=\"").concat(v.hk ? '#d1451f' : INK, "\">").concat(accS(Math.sign(key), x, y0 - (ord[i] - (clef === 'f' ? 14 : 0) - base) * 5), "</g>");
  if (v.time) {
    var _v$time$split = v.time.split('/'),
      _v$time$split2 = _slicedToArray(_v$time$split, 2),
      a = _v$time$split2[0],
      b = _v$time$split2[1];
    s += tx(a, x + 8, y0 - 22, 23) + tx(b, x + 8, y0 - 1, 23);
    x += 24;
  }
  var cw = v.cw || (ns.length > 8 ? 36 : ns.length > 4 ? 42 : 54);
  x += 8;
  ns.forEach(function (c, i) {
    var cx = x + cw * (i + .5);
    var g = '',
      shift = false,
      pa = 0;
    c.forEach(function (n, j) {
      var d = dia(n) - base,
        y = y0 - d * 5;
      shift = j > 0 && dia(n) - dia(c[j - 1]) === 1 && !shift;
      var nx = cx + (shift ? 11.5 : 0);
      for (var L = -2; L >= d; L -= 2) g += ln(cx - 11, y0 - L * 5, cx + 11, y0 - L * 5);
      for (var _L = 10; _L <= d; _L += 2) g += ln(cx - 11, y0 - _L * 5, cx + 11, y0 - _L * 5);
      g += "<ellipse cx=\"".concat(nx, "\" cy=\"").concat(y, "\" rx=\"6.6\" ry=\"4.7\" transform=\"rotate(-20 ").concat(nx, " ").concat(y, ")\" fill=\"currentColor\"/>");
      if (n.a) {
        g += accS(n.a, cx - 14 - pa % 2 * 10, y);
        pa++;
      }
    });
    s += "<g class=\"nt ap\" data-i=\"".concat(i, "\" style=\"--d:").concat(i, "\">").concat(g, "</g>");
    var lb = v.lab === true ? c.length === 1 ? lat(c[0]) : '' : v.lab && v.lab[i];
    if (lb) s += tx(lb, cx, 126, 12.5, '#1c6b45', "class=\"ap lb\" style=\"--d:".concat(i, "\""));
  });
  var w = Math.max(150, x + cw * ns.length + 14);
  var l = '';
  for (var _i = 0; _i < 5; _i++) l += ln(8, y0 - _i * 10, w - 8, y0 - _i * 10, 1.1);
  return {
    h: svg(w, 134, l + CLEF[clef](26, y0) + s),
    ev: ns.reduce(function (e, c, i) {
      var p = e.length ? e[e.length - 1].t + e[e.length - 1].d : 0;
      e.push({
        t: p,
        d: c.length > 1 ? 1.1 : .48,
        i: i,
        m: c.map(midi)
      });
      return e;
    }, [])
  };
}
/* ritmo: figuras w h q e s, punto «.», silencio «r» delante, tresillo «t» detrás, ligadura «~» detrás, barra «|» */
var FD = {
  w: 4,
  h: 2,
  q: 1,
  e: .5,
  s: .25
};
var FN = {
  w: 'redonda',
  h: 'blanca',
  q: 'negra',
  e: 'corchea',
  s: 'semicorchea'
};
function parseR(str) {
  var p = 0;
  return str.trim().split(/\s+/).map(function (k) {
    if (k === '|') return {
      bar: 1,
      p: p
    };
    var r = k[0] === 'r',
      c = k[r ? 1 : 0],
      dot = k.includes('.'),
      t = k.includes('t'),
      o = {
        r: r,
        c: c,
        dot: dot,
        t: t,
        tie: k.includes('~'),
        p: p,
        d: FD[c] * (dot ? 1.5 : 1) * (t ? 2 / 3 : 1)
      };
    p += o.d;
    return o;
  });
}
var REST = {
  w: function w(x, y) {
    return "<rect x=\"".concat(x - 7, "\" y=\"").concat(y - 10, "\" width=\"14\" height=\"5.5\" fill=\"currentColor\"/>").concat(ln(x - 11, y - 10, x + 11, y - 10));
  },
  h: function h(x, y) {
    return "<rect x=\"".concat(x - 7, "\" y=\"").concat(y - 5.5, "\" width=\"14\" height=\"5.5\" fill=\"currentColor\"/>").concat(ln(x - 11, y, x + 11, y));
  },
  q: function q(x, y) {
    return "<path d=\"M".concat(x - 3, " ").concat(y - 17, "L").concat(x + 4, " ").concat(y - 8, "Q").concat(x - 3, " ").concat(y - 3, " ").concat(x + 5, " ").concat(y + 6, "Q").concat(x - 6, " ").concat(y + 3, " ").concat(x + 1, " ").concat(y + 13, "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>");
  },
  e: function e(x, y) {
    return "<circle cx=\"".concat(x - 3, "\" cy=\"").concat(y - 8, "\" r=\"3\" fill=\"currentColor\"/><path d=\"M").concat(x - 3, " ").concat(y - 6, "Q").concat(x + 3, " ").concat(y - 5, " ").concat(x + 6, " ").concat(y - 10, "L").concat(x, " ").concat(y + 10, "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/>");
  }
};
REST.s = function (x, y) {
  return REST.e(x, y) + "<circle cx=\"".concat(x - 5, "\" cy=\"").concat(y, "\" r=\"3\" fill=\"currentColor\"/><path d=\"M").concat(x - 5, " ").concat(y + 2, "Q").concat(x, " ").concat(y + 2, " ").concat(x + 3, " ").concat(y - 1, "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/>");
};
function rit(v) {
  var it = parseR(v.f),
    comp = v.time && /^(6|9|12)\/8$/.test(v.time),
    beat = comp ? 1.5 : 1,
    y = 74,
    top = 34;
  var x = 16,
    s = '';
  if (v.time) {
    var _v$time$split3 = v.time.split('/'),
      _v$time$split4 = _slicedToArray(_v$time$split3, 2),
      a = _v$time$split4[0],
      _b = _v$time$split4[1];
    s += tx(a, 26, y - 2, 25) + tx(_b, 26, y + 21, 25);
    x = 50;
  }
  it.forEach(function (o) {
    if (o.bar) {
      o.x = x + 4;
      x += 14;
    } else {
      o.x = x + 14;
      x += 22 + 26 * Math.sqrt(o.d) + (o.dot ? 5 : 0);
    }
  });
  var w = x + 14;
  var k = 0;
  it.forEach(function (o, i) {
    // grupos unidos con barra dentro del mismo pulso
    if (o.bar || o.r || 'es'.indexOf(o.c) < 0 || o.g) return;
    var g = [o],
      b = Math.floor(o.p / beat + 1e-6);
    for (var j = i + 1; j < it.length && !it[j].bar && !it[j].r && 'es'.includes(it[j].c) && Math.floor(it[j].p / beat + 1e-6) === b; j++) g.push(it[j]);
    g.forEach(function (z) {
      return z.g = g;
    });
  });
  it.forEach(function (o, i) {
    if (o.bar) {
      s += ln(o.x, y - 20, o.x, y + 20, 1.6);
      return;
    }
    var g = '';
    var X = o.x,
      sx = X + 6;
    if (o.r) g = REST[o.c](X, y);else {
      g = "<ellipse cx=\"".concat(X, "\" cy=\"").concat(y, "\" rx=\"7\" ry=\"5\" transform=\"rotate(-20 ").concat(X, " ").concat(y, ")\" ").concat(o.c === 'w' || o.c === 'h' ? 'fill="#fffdf4" stroke="currentColor" stroke-width="2.2"' : 'fill="currentColor"', "/>");
      if (o.c !== 'w') g += "<path d=\"M".concat(sx, " ").concat(y - 2, "V").concat(top, "\" stroke=\"currentColor\" stroke-width=\"1.8\"/>");
      if (o.g && o.g.length > 1) {
        var n = o.g.indexOf(o),
          nx = o.g[n + 1],
          pv = o.g[n - 1];
        if (nx) g += "<path d=\"M".concat(sx - .9, " ").concat(top + 2, "H").concat(nx.x + 6.9, "\" stroke=\"currentColor\" stroke-width=\"5\"/>");
        if (o.c === 's') {
          if (nx && nx.c === 's') g += "<path d=\"M".concat(sx, " ").concat(top + 10, "H").concat(nx.x + 6, "\" stroke=\"currentColor\" stroke-width=\"4.4\"/>");else if (!pv || pv.c !== 's') g += "<path d=\"M".concat(sx, " ").concat(top + 10, "h").concat(nx ? 9 : -9, "\" stroke=\"currentColor\" stroke-width=\"4.4\"/>");
        }
        if (o.t && n === 0) s += tx('3', (X + o.g[o.g.length - 1].x) / 2 + 6, top - 6, 14);
      } else if ('es'.includes(o.c)) for (var f = 0; f < (o.c === 's' ? 2 : 1); f++) g += "<path d=\"M".concat(sx, " ").concat(top + f * 9, "Q").concat(sx + 11, " ").concat(top + 9 + f * 9, " ").concat(sx + 7, " ").concat(top + 20 + f * 9, "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>");
      if (o.tie) {
        var _nx = it.slice(i + 1).find(function (z) {
          return !z.bar;
        });
        if (_nx) g += "<path d=\"M".concat(X + 2, " ").concat(y + 10, "Q").concat((X + _nx.x) / 2, " ").concat(y + 22, " ").concat(_nx.x - 2, " ").concat(y + 10, "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>");
      }
    }
    if (o.dot) g += "<circle cx=\"".concat(X + 12, "\" cy=\"").concat(y - 3, "\" r=\"2.2\" fill=\"currentColor\"/>");
    s += "<g class=\"nt ap\" data-i=\"".concat(k, "\" style=\"--d:").concat(k, "\">").concat(g, "</g>");
    if (v.lab && v.lab[k]) s += tx(v.lab[k], X, 116, 12, '#1c6b45', 'class="lb"');
    o.k = k++;
  });
  var b = 60 / (v.bpm || 84),
    ev = [],
    tot = it.reduce(function (a, o) {
      return a + (o.d || 0);
    }, 0),
    num = v.time ? +v.time.split('/')[0] : 4,
    bar = comp ? num / 2 : v.time && v.time.endsWith('/8') ? num / 2 : num;
  if (!v.quiet) for (var p = 0; p < tot - .01; p += beat) ev.push({
    t: p * b,
    d: .05,
    click: Math.abs(p % bar) < .01 ? 2 : 1
  });
  var held = null;
  it.filter(function (o) {
    return !o.bar;
  }).forEach(function (o) {
    var e = {
      t: o.p * b,
      d: o.d * b,
      i: o.k,
      m: o.r || held ? [] : [67]
    };
    if (held) {
      held.d += e.d;
    }
    if (!o.r && !held) held = null;
    ev.push(e);
    if (o.tie) {
      if (!held) held = {
        d: e.d,
        e: e
      };
    } else {
      if (held) held.e.ring = held.d;
      held = null;
    }
  });
  ev.forEach(function (e) {
    if (e.ring) {
      ev.push({
        t: e.t,
        d: e.ring,
        m: e.m
      });
      e.m = [];
    }
  });
  return {
    h: svg(w, v.lab ? 124 : 104, ln(6, y, w - 6, y, 1) + s),
    ev: ev
  };
}
var onsets = function onsets(f) {
  var tie = false;
  return parseR(f).filter(function (o) {
    if (o.bar) return false;
    var ok = !o.r && !tie;
    tie = !!o.tie;
    return ok;
  }).map(function (o) {
    return o.p;
  });
};
var lenR = function lenR(f) {
  return parseR(f).reduce(function (a, o) {
    return a + (o.d || 0);
  }, 0);
};
/* teclado: { k:'keys', n:[notas marcadas], from, to, lab:'lat'|'usa'|'all'|false } */
function keys(v) {
  var marks = (v.n || []).flat().map(N),
    a = midi(v.from || 'C4'),
    z = midi(v.to || (marks.some(function (n) {
      return midi(n) > 76;
    }) ? 'B5' : 'E5'));
  var i = 0,
    wh = '',
    bl = '';
  var W = 30;
  var _loop = function _loop(m) {
    var p = m % 12,
      b = [1, 3, 6, 8, 10].includes(p),
      mk = marks.find(function (n) {
        return midi(n) === m;
      }),
      c = "class=\"tc ".concat(b ? 'ne' : 'bl').concat(mk && !v.hide ? ' mk' : '', "\" data-m=\"").concat(m, "\"");
    if (b) {
      var x = i * W - 9;
      bl += "<g ".concat(c, "><rect x=\"").concat(x, "\" y=\"0\" width=\"18\" height=\"72\" rx=\"3\"/>").concat(mk && v.lab !== false ? tx(v.lab === 'usa' ? usa(mk) : lat(mk), x + 9, 64, 9, INK, 'class="kl"') : '', "</g>");
    } else {
      var _x = i * W,
        s = SEMI.indexOf(p),
        lb = mk && v.lab !== false ? v.lab === 'usa' ? usa(mk) : lat(mk) : v.lab === 'all' ? LAT[s] : '';
      wh += "<g ".concat(c, "><rect x=\"").concat(_x + .7, "\" y=\"0\" width=\"").concat(W - 1.4, "\" height=\"116\" rx=\"4\"/>").concat(lb ? tx(lb, _x + W / 2, 106, 12, INK, 'class="kl"') : '', "</g>");
      i++;
    }
  };
  for (var m = a; m <= z; m++) {
    _loop(m);
  }
  var ch = v.together;
  return {
    h: svg(i * W, 118, wh + bl, 'kb'),
    ev: ch ? [{
      t: 0,
      d: 1.4,
      m: marks.map(midi)
    }] : marks.map(function (n, j) {
      return {
        t: j * .48,
        d: .48,
        m: [midi(n)]
      };
    })
  };
}
/* escalera de tonos y semitonos */
function steps(v) {
  var ns = v.n.map(N),
    W = 46;
  var s = '';
  ns.forEach(function (n, i) {
    var x = 26 + i * W,
      y = 116 - i * (86 / (ns.length - 1));
    if (i) {
      var st = midi(n) - midi(ns[i - 1]),
        px = x - W,
        py = 116 - (i - 1) * (86 / (ns.length - 1)),
        c = st === 1 ? '#d1451f' : '#2a62c9';
      s += "<path class=\"ap\" style=\"--d:".concat(i, "\" d=\"M").concat(px, " ").concat(py - 17, "Q").concat((x + px) / 2 - 6, " ").concat(y - 34, " ").concat(x - 6, " ").concat(y - 16, "\" fill=\"none\" stroke=\"").concat(c, "\" stroke-width=\"2.2\"/>") + tx(st === 1 ? 'S' : st === 2 ? 'T' : st === 3 ? 'T½' : st, (x + px) / 2 - 7, y - 30, 13, c, "class=\"ap\" style=\"--d:".concat(i, "\""));
    }
    s += "<g class=\"es ap\" data-i=\"".concat(i, "\" style=\"--d:").concat(i, "\"><rect x=\"").concat(x - 17, "\" y=\"").concat(y - 14, "\" width=\"34\" height=\"28\" rx=\"9\"/>").concat(tx(lat(n), x, y + 5, 13.5), "</g>");
  });
  return {
    h: svg(52 + (ns.length - 1) * W, 136, s),
    ev: ns.map(function (n, i) {
      return {
        t: i * .42,
        d: .42,
        i: i,
        m: [midi(n)]
      };
    })
  };
}
/* círculo de quintas: { k:'circ', hi:['C','G'] } */
function circ(v) {
  var M = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'],
    mn = ['A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'Bb', 'F', 'C', 'G', 'D'],
    hi = v.hi || [];
  var s = "<circle cx=\"110\" cy=\"110\" r=\"106\" fill=\"#e9eefb\"/><circle cx=\"110\" cy=\"110\" r=\"66\" fill=\"#fffdf4\"/>";
  M.forEach(function (k, i) {
    var a = (i * 30 - 90) * Math.PI / 180,
      on = hi.includes(k),
      X = 110 + 86 * Math.cos(a),
      Y = 110 + 86 * Math.sin(a);
    s += "<g class=\"cq ap".concat(on ? ' mk' : '', "\" data-i=\"").concat(on ? hi.indexOf(k) : 'x', "\" style=\"--d:").concat(i, "\"><circle cx=\"").concat(X, "\" cy=\"").concat(Y, "\" r=\"17\"/>").concat(tx(lat(k), X, Y + 5, 13), "</g>") + tx(lat(mn[i]) + 'm', 110 + 50 * Math.cos(a), 114 + 50 * Math.sin(a), 9.5, '#5b4a8a');
  });
  return {
    h: svg(220, 220, s + tx(v.t || 'Quintas', 110, 114, 12), 'cu'),
    ev: hi.map(function (k, i) {
      return {
        t: i * .7,
        d: .7,
        i: i,
        m: chord(k).map(midi)
      };
    })
  };
}
/* tarjetas con sonido: { k:'cards', it:[[título, detalle, sonido?]] }; se pueden tocar */
function cards(v) {
  var t = 0;
  var ev = [];
  var h = v.it.map(function (c, i) {
    if (c[2]) {
      var e = seqEv(c[2]),
        L = e.reduce(function (a, z) {
          return Math.max(a, z.t + z.d);
        }, 0);
      e.forEach(function (z) {
        return ev.push(_objectSpread(_objectSpread({}, z), {}, {
          t: z.t + t,
          i: null
        }));
      });
      ev.push({
        t: t,
        d: L,
        i: i,
        m: []
      });
      t += L + .35;
    }
    return "<".concat(c[2] ? "button class=\"cd nv ap\" data-a=\"card\" data-v=\"".concat(i, "\"") : 'div class="cd ap"', " data-i=\"").concat(i, "\" style=\"--d:").concat(i * 2, "\"><b>").concat(c[0], "</b><span>").concat(c[1], "</span></").concat(c[2] ? 'button' : 'div', ">");
  }).join('');
  return {
    h: "<div class=\"cds\" style=\"--n:".concat(v.cols || Math.min(4, v.it.length), "\">").concat(h, "</div>"),
    ev: ev
  };
}
/* ondas animadas: { k:'wave', it:[[nombre, frecuencia dibujada, amplitud, sonido]] } */
function wave(v) {
  var r = cards({
    it: v.it.map(function (x) {
      return [x[0], '', x[3]];
    })
  });
  var i = 0;
  r.h = r.h.replace(/<span><\/span>/g, function () {
    var _v$it$i = _slicedToArray(v.it[i++], 5),
      f = _v$it$i[1],
      a = _v$it$i[2],
      sh = _v$it$i[4];
    var d = '';
    for (var x = 0; x <= 240; x += 3) {
      var p = x / 120 * f * Math.PI * 2,
        y = sh === 'sq' ? Math.sign(Math.sin(p)) : sh === 'saw' ? p / Math.PI % 2 - 1 : Math.sin(p);
      d += (x ? 'L' : 'M') + x + ' ' + (30 - y * a * 24).toFixed(1);
    }
    return "<svg class=\"ola\" viewBox=\"0 0 120 60\" aria-hidden=\"true\"><path d=\"".concat(d, "\"/></svg>");
  });
  return r;
}
var VIS = {
  staff: staff,
  rit: rit,
  keys: keys,
  steps: steps,
  circ: circ,
  cards: cards,
  wave: wave
};
/* un dibujo o varios: devuelve { h (html), ev (eventos de sonido) } */
function draw(v) {
  if (!v) return {
    h: '',
    ev: []
  };
  if (Array.isArray(v)) {
    var d = v.map(draw);
    return {
      h: d.map(function (x) {
        return x.h;
      }).join(''),
      ev: d[0].ev
    };
  }
  var r = VIS[v.k](v);
  if (v.seq) {
    var e = seqEv(v.seq);
    r.ev = e;
  }
  return r;
}

/* ---------- 4) preguntas teóricas ----------
   Cada generador devuelve una función que crea { q, o:[correcta, …], v?, s?, why? } o null para reintentar. */
var mk = function mk(q, c, pool) {
  var x = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  var o = [c];
  var _iterator = _createForOfIteratorHelper(x.order ? pool : mix(pool)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var w = _step.value;
      if (o.length > 3) break;
      if (w && !o.includes(w)) o.push(w);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return o.length < (x.min || 4) ? null : _objectSpread({
    q: q,
    o: o
  }, x);
};
var rn = function rn() {
  var a = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 28;
  var b = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 34;
  var al = arguments.length > 2 ? arguments[2] : undefined;
  for (;;) {
    var n = fromDia(ri(a, b), al && Math.random() < al ? pick([1, -1]) : 0);
    if (nice(n)) return n;
  }
};
var nat = function nat(n) {
  return _objectSpread(_objectSpread({}, n), {}, {
    a: 0
  });
};
var others = function others(n) {
  var out = [];
  for (var s = 0; s < 7; s++) for (var _i2 = 0, _arr = n.a ? [n.a, 0, -n.a] : [0]; _i2 < _arr.length; _i2++) {
    var a = _arr[_i2];
    var z = {
      s: s,
      a: a,
      o: 4
    };
    if (nice(z) && pc(z) !== pc(n)) out.push(z);
  }
  return out;
};
var near = function near(n, f) {
  var l = others(n).filter(function (z) {
    var d = Math.abs(z.s - n.s);
    return Math.min(d, 7 - d) <= 2;
  });
  return l.map(f);
};
var QG = {
  /* banco escrito: [pregunta, correcta, incorrectas…] */
  F: function F() {
    for (var _len = arguments.length, rows = new Array(_len), _key = 0; _key < _len; _key++) {
      rows[_key] = arguments[_key];
    }
    var f = function f() {
      var _pick = pick(rows),
        _pick2 = _toArray(_pick),
        q = _pick2[0],
        o = _arrayLikeToArray(_pick2).slice(1);
      return {
        q: q,
        o: o
      };
    };
    f.w = Math.max(1, Math.min(3, rows.length / 3));
    return f;
  },
  read: function read(clef, lo, hi, al) {
    return function () {
      var n = rn(dia(lo), dia(hi), al);
      return mk("\xBFQu\xE9 nota es? (clave de ".concat(clef === 'g' ? 'sol' : 'fa', ")"), lat(n), near(n, lat), {
        v: {
          k: 'staff',
          clef: clef,
          n: [n]
        },
        vr: {
          k: 'staff',
          clef: clef,
          n: [n],
          lab: true
        }
      });
    };
  },
  read3: function read3(clef, lo, hi) {
    return function () {
      var ns = [0, 1, 2].map(function () {
          return fromDia(ri(dia(lo), dia(hi)));
        }),
        sh = function sh(k) {
          return ns.map(function (n, i) {
            return fromDia(dia(n) + k[i]);
          });
        };
      return mk("Lee estas tres notas (clave de ".concat(clef === 'g' ? 'sol' : 'fa', ")"), names(ns), [[1, 1, 1], [-1, -1, -1], [0, 1, 0], [0, 0, -1], [1, 0, 0], [2, 2, 2]].map(function (k) {
        return names(sh(k));
      }), {
        v: {
          k: 'staff',
          clef: clef,
          n: ns
        },
        vr: {
          k: 'staff',
          clef: clef,
          n: ns,
          lab: true
        }
      });
    };
  },
  cif3: function cif3() {
    return function () {
      var ns = [0, 1, 2].map(function () {
          return rn(28, 34);
        }),
        t = ri(0, 1),
        f = t ? function (n) {
          return n.map(usa).join(' ');
        } : function (n) {
          return n.map(lat).join(' ');
        },
        g = t ? function (n) {
          return n.map(lat).join(' ');
        } : function (n) {
          return n.map(usa).join(' ');
        };
      return mk("\xBFC\xF3mo se escribe ".concat(g(ns), " ").concat(t ? 'en cifrado americano' : 'con nombres de notas', "?"), f(ns), [[1, 1, 1], [6, 6, 6], [0, 1, 0], [0, 0, 6], [1, 0, 0], [2, 2, 2]].map(function (k) {
        return f(ns.map(function (n, i) {
          return fromDia(dia(n) + k[i]);
        }));
      }));
    };
  },
  key: function key(al) {
    return function () {
      var n = rn(28, 37, al);
      return mk(n.a ? "La tecla marcada es un ".concat(n.a > 0 ? 'sostenido' : 'bemol', ". \xBFCu\xE1l?") : '¿Qué nota es la tecla marcada?', lat(n), n.a ? others(n).filter(function (z) {
        return z.a === n.a;
      }).map(lat) : near(n, lat), {
        v: {
          k: 'keys',
          n: [n],
          lab: false
        },
        vr: {
          k: 'keys',
          n: [n]
        }
      });
    };
  },
  orden: function orden() {
    return function () {
      var s = ri(0, 6),
        k = pick([1, 2, -1, -2]),
        r = (s + k + 7) % 7;
      return mk(Math.abs(k) === 1 ? "\xBFQu\xE9 nota viene justo ".concat(k > 0 ? 'después' : 'antes', " de ").concat(LAT[s], "?") : "Desde ".concat(LAT[s], ", ").concat(k > 0 ? 'sube' : 'baja', " dos notas. \xBFA cu\xE1l llegas?"), LAT[r], LAT.filter(function (x, i) {
        return i !== r && i !== s;
      }));
    };
  },
  cif: function cif(al) {
    return function () {
      var n = rn(28, 34, al),
        z = near(n, function (x) {
          return x;
        }),
        t = ri(0, 1);
      return t ? mk("\xBFC\xF3mo se escribe ".concat(lat(n), " en cifrado americano?"), usa(n), z.map(usa)) : mk("\xBFQu\xE9 nota es la letra ".concat(usa(n), "?"), lat(n), z.map(lat));
    };
  },
  pitch: function pitch() {
    return function () {
      var a = ri(55, 72),
        d = pick([3, 4, 5, 7, 9, 12]) * pick([1, -1]),
        m = function m(x) {
          var z = SEMI.indexOf(x % 12);
          return z >= 0 ? USA[z] + (Math.floor(x / 12) - 1) : null;
        },
        A = m(a),
        B = m(a + d);
      if (!A || !B) return null;
      return {
        q: 'Escucha dos sonidos. ¿Cómo es el segundo?',
        o: d > 0 ? ['Más agudo', 'Más grave'] : ['Más grave', 'Más agudo'],
        s: "".concat(A, ":1.5 ").concat(B, ":1.5")
      };
    };
  },
  loud: function loud() {
    return function () {
      var n = pick(['C4', 'E4', 'G4', 'A4', 'D4']),
        f = ri(0, 1),
        l = ri(0, 1);
      return f ? {
        q: 'Escucha tres sonidos iguales. ¿Qué cambia entre ellos?',
        o: ['La intensidad', 'La altura', 'El timbre'],
        vol: l,
        s: {
          s: "".concat(n, ":1.2 ").concat(n, ":1.2 ").concat(n, ":1.2"),
          fade: l ? [.05, .13, .3] : [.3, .13, .05]
        }
      } : {
        q: 'Escucha dos sonidos. ¿Cuál dura más?',
        o: l ? ['El primero', 'El segundo'] : ['El segundo', 'El primero'],
        s: l ? "".concat(n, ":3 ").concat(n, ":.6") : "".concat(n, ":.6 ").concat(n, ":3")
      };
    };
  },
  figD: function figD(cs, dot) {
    return function () {
      var c = pick(cs),
        d = dot && c !== 's' && Math.random() < .6,
        r = !d && Math.random() < .3,
        T = FD[c] * (d ? 1.5 : 1),
        nm = function nm(x) {
          return x === .5 ? 'Medio tiempo' : x === .25 ? 'Un cuarto de tiempo' : x === .75 ? 'Tres cuartos de tiempo' : x === 1.5 ? 'Un tiempo y medio' : x === 1 ? '1 tiempo' : x + ' tiempos';
        };
      return mk(r ? "\xBFCu\xE1nto dura el silencio de ".concat(FN[c], "?") : "Si la negra vale 1, \xBFcu\xE1nto dura una ".concat(FN[c]).concat(d ? ' con puntillo' : '', "?"), nm(T), [4, 2, 1, .5, 3, 6, 1.5, .25, .75].filter(function (x) {
        return x !== T && (dot || x !== .75);
      }).map(nm), {
        v: {
          k: 'rit',
          f: (r ? 'r' : '') + c + (d ? '.' : ''),
          quiet: 1
        }
      });
    };
  },
  figE: function figE(cs) {
    return function () {
      var i = ri(0, cs.length - 2),
        j = ri(i + 1, cs.length - 1),
        n = FD[cs[i]] / FD[cs[j]],
        pl = function pl(x) {
          return FN[x] + 's';
        };
      return mk("\xBFCu\xE1ntas ".concat(pl(cs[j]), " caben en una ").concat(FN[cs[i]], "?"), String(n), ['2', '3', '4', '6', '8', '16', '1'].filter(function (x) {
        return +x !== n;
      }));
    };
  },
  figN: function figN(cs) {
    return function () {
      var c = pick(cs),
        r = ri(0, 1);
      return mk("\xBFC\xF3mo se llama ".concat(r ? 'este silencio' : 'esta figura', "?"), (r ? 'Silencio de ' : '') + FN[c], Object.keys(FN).filter(function (x) {
        return x !== c;
      }).map(function (x) {
        return (r ? 'Silencio de ' : '') + FN[x];
      }), {
        v: {
          k: 'rit',
          f: (r ? 'r' : '') + c,
          quiet: 1
        }
      });
    };
  },
  sum: function sum(cells) {
    return function () {
      var f = Array.from({
          length: ri(2, 3)
        }, function () {
          return pick(cells);
        }).join(' '),
        T = lenR(f),
        fm = function fm(x) {
          return String(x).replace('.5', '½').replace(/^0/, '');
        };
      if (T % .5) return null;
      return mk('¿Cuántos tiempos suman estas figuras?', fm(T), [T + 1, T - 1, T + .5, T - .5, T + 2].filter(function (x) {
        return x > 0;
      }).map(fm), {
        v: {
          k: 'rit',
          f: f
        }
      });
    };
  },
  falta: function falta(times, cells) {
    return function () {
      var time = pick(times),
        _time$split$map = time.split('/').map(Number),
        _time$split$map2 = _slicedToArray(_time$split$map, 2),
        a = _time$split$map2[0],
        b = _time$split$map2[1],
        B = b === 8 ? a / 2 : a,
        opt = b === 8 ? ['q.', 'q', 'e', 'h'] : ['h', 'q', 'e', 'h.'],
        ans = pick(opt);
      var f = '',
        T = 0;
      var need = B - lenR(ans);
      if (need <= 0) return null;
      for (var i = 0; i < 40 && T < need; i++) {
        var c = pick(cells);
        if (T + lenR(c) <= need + 1e-6) {
          f += c + ' ';
          T += lenR(c);
        }
      }
      if (Math.abs(T - need) > 1e-6) return null;
      var nm = function nm(x) {
        return "Una ".concat(FN[x[0]]).concat(x[1] ? ' con puntillo' : '');
      };
      return mk("\xBFQu\xE9 figura falta para completar el comp\xE1s de ".concat(time, "?"), nm(ans), opt.map(nm).concat('Una redonda'), {
        v: {
          k: 'rit',
          time: time,
          f: f
        }
      });
    };
  },
  cual: function cual(times, cells) {
    return function () {
      var time = pick(times),
        _time$split$map3 = time.split('/').map(Number),
        _time$split$map4 = _slicedToArray(_time$split$map3, 2),
        a = _time$split$map4[0],
        b = _time$split$map4[1],
        B = b === 8 ? a / 2 : a;
      var f = '',
        T = 0;
      for (var i = 0; i < 60 && T < B; i++) {
        var c = pick(cells);
        if (T + lenR(c) <= B + 1e-6) {
          f += c + ' ';
          T += lenR(c);
        }
      }
      if (Math.abs(T - B) > 1e-6) return null;
      return mk('¿En qué compás cabe exactamente este ritmo?', time, times.concat(['2/4', '3/4', '4/4', '5/4']).filter(function (t) {
        var _t$split$map = t.split('/').map(Number),
          _t$split$map2 = _slicedToArray(_t$split$map, 2),
          x = _t$split$map2[0],
          y = _t$split$map2[1];
        return (y === 8 ? x / 2 : x) !== B;
      }), {
        v: {
          k: 'rit',
          f: f
        }
      });
    };
  },
  semi: function semi() {
    return function () {
      var a = rn(28, 34, .4),
        k = pick([1, 1, 2, 2]),
        b = up(a, 1, k);
      if (!nice(b)) return null;
      return {
        q: "\xBFQu\xE9 distancia hay entre ".concat(lat(a), " y ").concat(lat(b), "?"),
        o: k === 1 ? ['Un semitono', 'Un tono', 'Tono y medio'] : ['Un tono', 'Un semitono', 'Tono y medio'],
        v: {
          k: 'keys',
          n: [a, b]
        }
      };
    };
  },
  enh: function enh() {
    return function () {
      var n = pick(['C#', 'D#', 'F#', 'G#', 'A#']),
        z = up(n, 1, 0),
        t = ri(0, 1),
        x = t ? N(n) : z,
        y = t ? z : N(n);
      return mk("\xBFQu\xE9 otro nombre tiene ".concat(lat(x), "? (misma tecla)"), lat(y), others(y).filter(function (q) {
        return q.a === y.a && pc(q) !== pc(x);
      }).map(lat), {
        vr: {
          k: 'keys',
          n: [x],
          lab: false
        }
      });
    };
  },
  ivN: function ivN() {
    return function () {
      var a = rn(28, 33),
        k = ri(1, 7),
        b = fromDia(dia(a) + k),
        O = ['', '2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª'];
      return mk("\xBFQu\xE9 intervalo hay de ".concat(lat(a), " a ").concat(lat(b), ", contando ambas notas?"), O[k], O.filter(function (x, i) {
        return i && i !== k && Math.abs(i - k) <= 3;
      }), {
        v: {
          k: 'staff',
          n: [a, b],
          lab: true
        }
      });
    };
  },
  ivQ: function ivQ(list) {
    return function () {
      var c = pick(list),
        a = rn(28, 33, .35),
        b = _callSpread(up, void 0, [a].concat(_toConsumableArray(IV[c])));
      if (!nice(b)) return null;
      return mk("\xBFQu\xE9 intervalo forman ".concat(lat(a), " y ").concat(lat(b), "?"), c, list.filter(function (x) {
        return IV[x][1] !== IV[c][1] && Math.abs(IV[x][0] - IV[c][0]) <= 2;
      }), {
        v: {
          k: 'staff',
          n: [a, b],
          lab: true
        }
      });
    };
  },
  ivUp: function ivUp(list) {
    return function () {
      var c = pick(list),
        a = rn(28, 33, .3),
        b = _callSpread(up, void 0, [a].concat(_toConsumableArray(IV[c])));
      if (!nice(b)) return null;
      return mk("\xBFQu\xE9 nota est\xE1 una ".concat(c, " m\xE1s arriba de ").concat(lat(a), "?"), lat(b), [1, -1].map(function (k) {
        return _objectSpread(_objectSpread({}, b), {}, {
          a: b.a + k
        });
      }).filter(nice).map(lat).concat(near(b, lat)), {
        vr: {
          k: 'staff',
          n: [a, b],
          lab: true
        }
      });
    };
  },
  ivS: function ivS(list) {
    return function () {
      var c = pick(list),
        n = IV[c][1];
      return mk("\xBFCu\xE1ntos semitonos tiene una ".concat(c, "?"), String(n), [n + 1, n - 1, n + 2, n - 2, n + 3].filter(function (x) {
        return x > 0;
      }).map(String));
    };
  },
  ivInv: function ivInv() {
    return function () {
      var c = pick(IV_BAS.concat(['4ª aumentada', '5ª disminuida', '7ª disminuida', '2ª aumentada']).filter(function (x) {
          return x !== '8ª justa';
        })),
        _IV$c = _slicedToArray(IV[c], 2),
        s = _IV$c[0],
        k = _IV$c[1],
        inv = Object.keys(IV).find(function (x) {
          return IV[x][0] === 7 - s && IV[x][1] === 12 - k;
        });
      return mk("Si inviertes una ".concat(c, ", \xBFqu\xE9 intervalo obtienes?"), inv, Object.keys(IV).filter(function (x) {
        return IV[x][0] < 7 && Math.abs(IV[x][0] - IV[inv][0]) <= 1;
      }));
    };
  },
  ivEar: function ivEar(list) {
    return function () {
      var c = pick(list),
        a = rn(28, 32),
        b = _callSpread(up, void 0, [a].concat(_toConsumableArray(IV[c]))),
        h = pick([0, 1]);
      return mk('Escucha. ¿Qué intervalo suena?', c, list, {
        min: 2,
        s: h ? "".concat(cStr([a]), ":1.3 ").concat(cStr([b]), ":1.3 ").concat(cStr([a, b]), ":2") : "".concat(cStr([a]), ":1.3 ").concat(cStr([b]), ":2"),
        vr: {
          k: 'staff',
          n: [a, b],
          lab: true
        }
      });
    };
  },
  ivSim: function ivSim() {
    return function () {
      var c = pick(IV_COM),
        _IV$c2 = _slicedToArray(IV[c], 2),
        s = _IV$c2[0],
        k = _IV$c2[1],
        sm = Object.keys(IV).find(function (x) {
          return IV[x][0] === s - 7 && IV[x][1] === k - 12;
        });
      return sm && mk("\xBFA qu\xE9 intervalo simple equivale una ".concat(c, "?"), sm, IV_BAS.filter(function (x) {
        return Math.abs(IV[x][0] - s + 7) <= 2;
      }));
    };
  },
  scMiss: function scMiss(types, ks) {
    return function () {
      var t = pick(types),
        r = pick(ks),
        sc = scale(r, t);
      if (!sc.every(nice)) return null;
      var m = ri(1, sc.length - 1),
        n = sc[m];
      return mk("".concat(lat(r), " ").concat(t, ": ").concat(sc.map(function (x, i) {
        return i === m ? '¿?' : lat(x);
      }).join(' '), ". \xBFQu\xE9 nota falta?"), lat(n), [1, -1].map(function (k) {
        return _objectSpread(_objectSpread({}, n), {}, {
          a: n.a + k
        });
      }).filter(function (z) {
        return nice(z) && !sc.some(function (x) {
          return pc(x) === pc(z);
        });
      }).map(lat).concat(near(n, function (x) {
        return x;
      }).filter(function (z) {
        return !sc.some(function (x) {
          return pc(x) === pc(z);
        });
      }).map(lat), others(_objectSpread(_objectSpread({}, n), {}, {
        a: 1
      })).filter(function (z) {
        return !sc.some(function (x) {
          return pc(x) === pc(z);
        });
      }).map(lat)), {
        order: 1,
        vr: {
          k: 'staff',
          n: sc,
          lab: true
        }
      });
    };
  },
  scId: function scId(types, ks) {
    return function () {
      var t = pick(types),
        r = pick(ks),
        sc = scale(r, t);
      if (!sc.every(nice)) return null;
      return mk('¿Qué escala es?', "".concat(lat(r), " ").concat(t), types.map(function (x) {
        return "".concat(lat(r), " ").concat(x);
      }), {
        min: 2,
        v: {
          k: 'staff',
          n: sc,
          lab: true
        }
      });
    };
  },
  scEar: function scEar(types) {
    return function () {
      var t = pick(types),
        r = pick(['C', 'D', 'F', 'G', 'A', 'E']),
        sc = scale(r, t).concat(octv(r, 1));
      return mk('Escucha. ¿Qué escala suena?', t[0].toUpperCase() + t.slice(1), types.map(function (x) {
        return x[0].toUpperCase() + x.slice(1);
      }), {
        min: 2,
        s: {
          s: sc.map(function (n) {
            return cStr([n]);
          }).join(' '),
          bpm: 150
        },
        vr: {
          k: 'staff',
          n: sc,
          lab: true
        }
      });
    };
  },
  ks: function ks(mi) {
    return function () {
      var m = mi === 2 ? ri(0, 1) : mi,
        L = m ? Km : KM,
        r = pick(L),
        f = fifths(r, m),
        nm = function nm(x) {
          return "".concat(lat(x), " ").concat(m ? 'menor' : 'mayor');
        },
        z = L.filter(function (x) {
          return x !== r;
        });
      return ri(0, 1) ? mk("\xBFQu\xE9 tonalidad ".concat(m ? 'menor' : 'mayor', " tiene esta armadura?"), nm(r), z.map(nm), {
        v: {
          k: 'staff',
          key: f,
          n: []
        }
      }) : mk("\xBFQu\xE9 alteraciones tiene ".concat(nm(r), "?"), altTxt(f), [f + 1, f - 1, -f || 2, f + 2].map(altTxt), {
        vr: {
          k: 'staff',
          key: f,
          n: scale(r, m ? 'menor natural' : 'mayor').map(nat)
        }
      });
    };
  },
  rel: function rel() {
    return function () {
      var M = pick(KM.slice(0, 10)),
        m = down(M, 2, 3),
        t = ri(0, 1);
      return t ? mk("\xBFCu\xE1l es la relativa menor de ".concat(lat(M), " mayor?"), lat(m) + ' menor', Km.map(function (x) {
        return lat(x) + ' menor';
      }).concat(lat(M) + ' menor')) : mk("\xBFCu\xE1l es la relativa mayor de ".concat(lat(m), " menor?"), lat(M) + ' mayor', KM.map(function (x) {
        return lat(x) + ' mayor';
      }));
    };
  },
  grN: function grN(ks) {
    return function () {
      var r = pick(ks),
        d = ri(1, 6),
        G = ['tónica', 'supertónica', 'mediante', 'subdominante', 'dominante', 'superdominante', 'sensible'],
        sc = scale(r);
      return ri(0, 1) ? mk("En ".concat(lat(r), " mayor, \xBFqu\xE9 nota es la ").concat(G[d], " (grado ").concat(ROM[d], ")?"), lat(sc[d]), sc.filter(function (x, i) {
        return i !== d;
      }).map(lat)) : mk("En ".concat(lat(r), " mayor, \xBFqu\xE9 grado es ").concat(lat(sc[d]), "?"), "".concat(ROM[d], " (").concat(G[d], ")"), G.map(function (g, i) {
        return "".concat(ROM[i], " (").concat(g, ")");
      }));
    };
  },
  chN: function chN(qs) {
    var al = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : .3;
    return function () {
      var q = pick(qs),
        r = rn(28, 34, al),
        c = chord(r, q);
      if (!c.every(nice)) return null;
      var w = qs.concat(QL[q][2].length === 2 ? ['M', 'm', 'dim', 'aug', 'sus4'] : ['7', 'maj7', 'm7', 'm7b5']).filter(function (x) {
        return x !== q && QL[x][2].length === QL[q][2].length;
      }).map(function (x) {
        return chord(r, x);
      }).filter(function (z) {
        return z.every(nice);
      }).map(names);
      return mk("\xBFQu\xE9 notas forman ".concat(lat(r), " ").concat(QL[q][0]).concat(QL[q][1] ? " (".concat(cSym(r, q), ")") : '', "?"), names(c), w, {
        min: 3,
        vr: {
          k: 'staff',
          n: [c]
        }
      });
    };
  },
  chId: function chId(qs) {
    var al = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : .3;
    return function () {
      var q = pick(qs),
        r = rn(28, 33, al),
        c = chord(r, q);
      if (!c.every(nice)) return null;
      return mk("\xBFQu\xE9 acorde es ".concat(names(c), "?"), cName(r, q), qs.map(function (x) {
        return cName(r, x);
      }).concat(qs.length < 4 ? [cName(c[1], 'M'), cName(c[2], 'm'), cName(c[1], 'm')] : []), {
        v: {
          k: 'staff',
          n: [c]
        }
      });
    };
  },
  chSy: function chSy(qs) {
    return function () {
      var q = pick(qs),
        r = rn(28, 34, .3);
      return ri(0, 1) ? mk("\xBFQu\xE9 acorde indica el cifrado ".concat(cSym(r, q), "?"), cName(r, q), qs.map(function (x) {
        return cName(r, x);
      }).concat(cName(up(r, 1, 2), q), cName(up(r, 4, 7), q))) : mk("\xBFC\xF3mo se cifra ".concat(cName(r, q), "?"), cSym(r, q), qs.map(function (x) {
        return cSym(r, x);
      }).concat(cSym(up(r, 1, 2), q), cSym(up(r, 4, 7), q)));
    };
  },
  chEar: function chEar(qs) {
    return function () {
      var q = pick(qs),
        r = rn(28, 32),
        c = chord(r, q),
        cap = function cap(s) {
          return s[0].toUpperCase() + s.slice(1);
        };
      return mk('Escucha. ¿Qué tipo de acorde suena?', cap(QL[q][0]), qs.map(function (x) {
        return cap(QL[x][0]);
      }), {
        min: 2,
        s: "".concat(cStr(c), ":2.4 ").concat(c.map(function (n) {
          return cStr([n]);
        }).join(':.6 '), ":.6 ").concat(cStr(c), ":2.4"),
        vr: {
          k: 'staff',
          n: [c],
          lab: [cName(r, q)]
        }
      });
    };
  },
  chInv: function chInv(qs) {
    return function () {
      var q = pick(qs),
        r = rn(28, 33, .2),
        n = QL[q][2].length,
        k = ri(0, n),
        c = chord(r, q, k);
      if (!c.every(nice)) return null;
      var I = ['Estado fundamental', '1ª inversión', '2ª inversión', '3ª inversión'];
      return ri(0, 1) ? mk("".concat(cName(r, q), " con ").concat(lat(c[0]), " en el bajo. \xBFEn qu\xE9 posici\xF3n est\xE1?"), I[k], I, {
        v: {
          k: 'staff',
          n: [c]
        }
      }) : mk("".concat(cName(r, q), " en ").concat(I[k].toLowerCase(), ": \xBFqu\xE9 nota va en el bajo?"), lat(c[0]), c.slice(1).map(lat).concat(near(c[0], lat)), {
        order: 1,
        vr: {
          k: 'staff',
          n: [c]
        }
      });
    };
  },
  gr: function gr(ks) {
    var k = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'mayor';
    var sev = arguments.length > 2 ? arguments[2] : undefined;
    return function () {
      var r = pick(ks),
        d = ri(0, 6),
        all = [0, 1, 2, 3, 4, 5, 6].map(function (x) {
          return deg(r, x, k, sev);
        }),
        c = all[d],
        nm = function nm(x) {
          return sev ? cSym(x.root, x.q) : cName(x.root, x.q);
        };
      if (!all.every(function (x) {
        return x.q && x.ns.every(nice);
      })) return null;
      var mo = k === 'mayor' ? 'mayor' : 'menor';
      return ri(0, 1) ? mk("En ".concat(lat(r), " ").concat(mo, ", \xBFqu\xE9 acorde es el grado ").concat(c.rom, "?"), nm(c), all.map(nm)) : mk("En ".concat(lat(r), " ").concat(mo, ", \xBFqu\xE9 grado es ").concat(nm(c), "?"), c.rom, all.map(function (x) {
        return x.rom;
      }));
    };
  },
  fun: function fun(ks) {
    return function () {
      var r = pick(ks),
        d = pick([0, 1, 3, 4, 5, 6]),
        F = ['Tónica', 'Subdominante', 'Tónica', 'Subdominante', 'Dominante', 'Tónica', 'Dominante'],
        c = deg(r, d);
      return mk("En ".concat(lat(r), " mayor, \xBFqu\xE9 funci\xF3n cumple ").concat(cName(c.root, c.q), "?"), F[d], F, {
        min: 3
      });
    };
  },
  prog: function prog(ks, ps) {
    return function () {
      var r = pick(ks),
        p = pick(ps),
        nm = function nm(z) {
          return z.map(function (d) {
            var c = deg(r, (d + 7) % 7);
            return cSym(c.root, c.q);
          }).join(' – ');
        },
        sg = p.map(function (d) {
          return deg(r, d).rom;
        }).join(' – ');
      return mk("\xBFQu\xE9 acordes son ".concat(sg, " en ").concat(lat(r), " mayor?"), nm(p), [1, 2, 3, 4, 6].map(function (k) {
        return nm(p.map(function (d) {
          return d + k;
        }));
      }), {
        vr: {
          k: 'staff',
          n: p.map(function (d) {
            return deg(r, d).ns;
          })
        }
      });
    };
  },
  cad: function cad(ks) {
    return function () {
      var C = {
          'Auténtica (V–I)': [4, 0],
          'Plagal (IV–I)': [3, 0],
          'Rota (V–vi)': [4, 5],
          'Semicadencia (termina en V)': [0, 4]
        },
        k = pick(Object.keys(C)),
        r = pick(ks),
        c = C[k].map(function (d) {
          return deg(r, d);
        });
      return mk("En ".concat(lat(r), " mayor, una frase termina ").concat(c.map(function (x) {
        return cSym(x.root, x.q);
      }).join(' → '), ". \xBFQu\xE9 cadencia es?"), k, Object.keys(C), {
        s: progStr(r, C[k]).split(' ').join(':2 ') + ':2'
      });
    };
  },
  trans: function trans() {
    return function () {
      var a = pick(KM5),
        b = pick(KM.slice(0, 9)),
        ds = pick([[0, 2, 4], [4, 2, 0], [0, 1, 2], [0, 3, 4], [2, 1, 0], [4, 5, 4]]);
      if (a === b) return null;
      var A = scale(a),
        B = scale(b),
        w = KM.filter(function (x) {
          return x !== b;
        }).map(function (x) {
          return names(ds.map(function (d) {
            return scale(x)[d];
          }));
        });
      return mk("Transporta ".concat(names(ds.map(function (d) {
        return A[d];
      })), " de ").concat(lat(a), " mayor a ").concat(lat(b), " mayor."), names(ds.map(function (d) {
        return B[d];
      })), w);
    };
  },
  modo: function modo() {
    return function () {
      var M = pick(KM.slice(0, 9)),
        d = ri(1, 6),
        r = scale(M)[d];
      if (!nice(r)) return null;
      return ri(0, 1) ? mk("".concat(lat(r), " ").concat(MODES[d], " tiene las mismas notas que\u2026"), lat(M) + ' mayor', KM.map(function (x) {
        return lat(x) + ' mayor';
      })) : mk("\xBFQu\xE9 modo aparece al tocar la escala de ".concat(lat(M), " mayor desde ").concat(lat(r), "?"), "".concat(lat(r), " ").concat(MODES[d]), MODES.map(function (x) {
        return "".concat(lat(r), " ").concat(x);
      }));
    };
  },
  v7de: function v7de() {
    return function () {
      var t = pick(KM.slice(0, 9)),
        d = ri(1, 5),
        c = deg(t, d),
        v = up(c.root, 4, 7);
      if (!nice(v)) return null;
      var nm = function nm(x) {
        return usa(x) + '7';
      };
      return ri(0, 1) ? mk("En ".concat(lat(t), " mayor, \xBFcu\xE1l es la dominante secundaria V7/").concat(c.rom, "?"), nm(v), [1, 2, 3, 4, 5, 6].map(function (i) {
        return up(v, i, [0, 2, 4, 5, 7, 9, 10][i]);
      }).filter(nice).map(nm)) : mk("En ".concat(lat(t), " mayor, \xBFa qu\xE9 acorde quiere resolver ").concat(nm(v), "?"), cSym(c.root, c.q), [0, 1, 2, 3, 4, 5].map(function (x) {
        return deg(t, x);
      }).map(function (x) {
        return cSym(x.root, x.q);
      }));
    };
  },
  trit: function trit() {
    return function () {
      var t = pick(['C', 'G', 'D', 'F', 'Bb', 'A', 'Eb']),
        v = up(t, 4, 7),
        s = up(t, 1, 1),
        n = function n(x) {
          return usa(x) + '7';
        };
      if (!nice(s)) return null;
      return ri(0, 1) ? mk("\xBFCu\xE1l es el sustituto tritonal de ".concat(n(v), ", la dominante de ").concat(lat(t), "?"), n(s), [up(t, 1, 2), up(t, 3, 5), up(t, 5, 8), up(t, 2, 3), up(t, 2, 4)].filter(nice).map(n)) : mk("En ".concat(lat(t), ", \xBFqu\xE9 acorde reemplaza a V7 en ii \u2013 ? \u2013 I con bajo crom\xE1tico?"), n(s), [n(v), n(t), n(up(t, 2, 4)), n(up(t, 3, 5))]);
    };
  },
  bor: function bor() {
    return function () {
      var t = pick(['C', 'G', 'D', 'F', 'Bb', 'A', 'E']),
        L = [['iv', up(t, 3, 5), 'm'], ['♭VI', up(t, 5, 8), 'M'], ['♭VII', up(t, 6, 10), 'M'], ['♭III', up(t, 2, 3), 'M'], ['♭II (napolitano)', up(t, 1, 1), 'M']],
        c = pick(L);
      if (!nice(c[1])) return null;
      var di = [0, 1, 2, 3, 4, 5].map(function (d) {
        return deg(t, d);
      }).map(function (x) {
        return cSym(x.root, x.q);
      });
      return ri(0, 1) ? mk("En ".concat(lat(t), " mayor, \xBFqu\xE9 acorde es ").concat(c[0], "?"), cSym(c[1], c[2]), L.map(function (x) {
        return cSym(x[1], x[2]);
      }).concat(cSym(c[1], c[2] === 'M' ? 'm' : 'M'))) : mk("En ".concat(lat(t), " mayor, \xBFcu\xE1l de estos acordes es prestado o crom\xE1tico?"), cSym(c[1], c[2]), di);
    };
  },
  a6: function a6() {
    return function () {
      var t = pick(['C', 'G', 'D', 'A', 'E', 'F']),
        b = up(t, 5, 8),
        T = octv(t, 1),
        f = up(t, 3, 6),
        base = [b, T, octv(f, 1)],
        K = {
          Italiana: base,
          Francesa: [b, T, octv(up(t, 1, 2), 1), octv(f, 1)],
          Alemana: [b, T, octv(up(t, 2, 3), 1), octv(f, 1)]
        },
        k = pick(Object.keys(K));
      if (!K[k].every(nice)) return null;
      return mk("En ".concat(lat(t), ", \xBFqu\xE9 sexta aumentada es ").concat(names(K[k]), "?"), k, Object.keys(K).concat('Napolitana'), {
        v: {
          k: 'staff',
          n: [K[k]]
        }
      });
    };
  },
  piv: function piv() {
    return function () {
      var i = ri(0, 7),
        a = ['Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'Eb'][i],
        b = up(a, 4, 7);
      if (!nice(b)) return null;
      var A = [0, 1, 2, 3, 4, 5].map(function (d) {
          return deg(a, d);
        }),
        B = [0, 1, 2, 3, 4, 5].map(function (d) {
          return deg(b, d);
        }),
        nm = function nm(x) {
          return cSym(x.root, x.q);
        },
        Bn = B.map(nm),
        An = A.map(nm),
        c = pick(A.filter(function (x) {
          return Bn.includes(nm(x));
        }));
      return mk("\xBFQu\xE9 acorde sirve de pivote (pertenece a ambas) entre ".concat(lat(a), " mayor y ").concat(lat(b), " mayor?"), nm(c), An.filter(function (x) {
        return !Bn.includes(x);
      }).concat(Bn.filter(function (x) {
        return !An.includes(x);
      })));
    };
  },
  dosV: function dosV() {
    return function () {
      var t = pick(KM.slice(0, 10)),
        m = ri(0, 1),
        S = function S(k) {
          return m ? "".concat(usa(up(k, 1, 2)), "m7\u266D5 \u2013 ").concat(usa(up(k, 4, 7)), "7\u266D9 \u2013 ").concat(usa(k), "m") : "".concat(usa(up(k, 1, 2)), "m7 \u2013 ").concat(usa(up(k, 4, 7)), "7 \u2013 ").concat(usa(k), "maj7");
        };
      return mk("\xBFCu\xE1l es el ".concat(m ? 'iiø – V – i' : 'ii – V – I', " de ").concat(lat(t), " ").concat(m ? 'menor' : 'mayor', "?"), S(t), [up(t, 1, 2), up(t, 3, 5), up(t, 4, 7), down(t, 1, 2)].filter(nice).map(S));
    };
  },
  altNota: function altNota() {
    return function () {
      var r = pick(['C', 'G', 'D', 'A', 'E', 'F', 'Bb']),
        T = {
          '♭9': [1, 1],
          '♯9': [1, 3],
          '9': [1, 2],
          '♯11': [3, 6],
          '13': [5, 9],
          '♭13': [5, 8]
        },
        k = pick(Object.keys(T)),
        n = _callSpread(up, void 0, [r].concat(_toConsumableArray(T[k])));
      if (!nice(n)) return null;
      return mk("En ".concat(usa(r), "7, \xBFqu\xE9 nota es la ").concat(k, "?"), lat(n), Object.keys(T).map(function (x) {
        return _callSpread(up, void 0, [r].concat(_toConsumableArray(T[x])));
      }).filter(function (z) {
        return nice(z) && pc(z) !== pc(n);
      }).map(lat).concat(near(n, lat)), {
        order: 0
      });
    };
  },
  quart: function quart() {
    return function () {
      var r = rn(28, 32),
        c = [r, up(r, 3, 5), up(r, 6, 10)];
      if (!c.every(nice)) return null;
      return mk("\xBFQu\xE9 acorde por cuartas justas se arma desde ".concat(lat(r), "?"), names(c), [[[2, 4], [4, 7]], [[3, 6], [6, 11]], [[4, 7], [8, 14]], [[2, 3], [4, 7]]].map(function (x) {
        return names([r].concat(_toConsumableArray(x.map(function (i) {
          return up.apply(void 0, [r].concat(_toConsumableArray(i)));
        }))));
      }), {
        vr: {
          k: 'staff',
          n: [c]
        }
      });
    };
  },
  mov: function mov() {
    return function () {
      var A = rn(28, 30),
        B = up(A, 4, 7),
        K = pick(['Directo', 'Contrario', 'Oblicuo', 'Paralelo']),
        a = dia(A),
        b = dia(B),
        u = pick([1, -1]),
        z = {
          Directo: [a + u, b + u * 2],
          Contrario: [a - u, b + u],
          Oblicuo: [a, b + u * ri(1, 2)],
          Paralelo: [a + u, b + u]
        }[K];
      return {
        q: 'La voz de abajo y la de arriba se mueven así. ¿Qué movimiento es?',
        o: [K].concat(_toConsumableArray(mix(['Directo', 'Contrario', 'Oblicuo', 'Paralelo'].filter(function (x) {
          return x !== K;
        })))),
        v: {
          k: 'staff',
          n: [[fromDia(a), fromDia(b)], z.map(function (d) {
            return fromDia(d);
          })],
          cw: 60
        },
        why: 'Paralelo: ambas suben o bajan lo mismo. Directo: misma dirección, distinta distancia. Contrario: direcciones opuestas. Oblicuo: una queda quieta.'
      };
    };
  }
};

/* ---------- 5) ejercicios prácticos ----------
   { p:1, q, t:'seq'|'chords'|'rit', … }  seq: midis en orden · chords: lista de { m:[midis], bass } · rit: { f, time, bpm } */
var mids = function mids(ns) {
  return ns.map(midi);
};
var lowR = function lowR(al) {
  for (;;) {
    var n = rn(28, 34, al);
    if (midi(n) <= 71) return n;
  }
};
var PG = {
  nota: function nota(al, md) {
    return function () {
      var n = rn(28, 34, al),
        t = md || pick(['n', 'c']);
      return {
        p: 1,
        q: t === 'c' ? "Toca ".concat(usa(n), " (cifrado americano)") : "Toca ".concat(lat(n)),
        t: 'seq',
        m: [midi(n)]
      };
    };
  },
  lee: function lee(clef, lo, hi) {
    var k = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 1;
    var al = arguments.length > 4 ? arguments[4] : undefined;
    return function () {
      var ns = [];
      var d = ri(dia(lo), dia(hi));
      for (var i = 0; i < k; i++) {
        ns.push(fromDia(d));
        d = Math.max(dia(lo), Math.min(dia(hi), d + pick([-2, -1, 1, 2, 1, -1])));
      }
      if (al && Math.random() < al) {
        var _i3 = ri(0, k - 1),
          z = _objectSpread(_objectSpread({}, ns[_i3]), {}, {
            a: pick([1, -1])
          });
        if (nice(z)) ns[_i3] = z;
      }
      return {
        p: 1,
        q: k > 1 ? 'Lee y toca estas notas en orden' : 'Lee y toca esta nota',
        t: 'seq',
        m: mids(ns),
        v: {
          k: 'staff',
          clef: clef,
          n: ns
        },
        vr: {
          k: 'staff',
          clef: clef,
          n: ns,
          lab: true
        }
      };
    };
  },
  oido: function oido(list) {
    return function () {
      var a = N('C4'),
        c = pick(list),
        b = _callSpread(up, void 0, [a].concat(_toConsumableArray(IV[c])));
      return {
        p: 1,
        q: 'Suena Do y después otra nota. Toca la segunda',
        t: 'seq',
        m: [midi(b)],
        s: "C4:1.4 ".concat(cStr([b]), ":2"),
        ear: 1
      };
    };
  },
  iv: function iv(list) {
    return function () {
      var c = pick(list),
        a = lowR(.25),
        b = _callSpread(up, void 0, [a].concat(_toConsumableArray(IV[c])));
      if (!nice(b)) return null;
      return {
        p: 1,
        q: "Toca ".concat(lat(a), " y luego una ").concat(c, " ascendente"),
        t: 'seq',
        m: mids([a, b]),
        vr: {
          k: 'staff',
          n: [a, b],
          lab: true
        }
      };
    };
  },
  esc: function esc(types, ks) {
    return function () {
      var t = pick(types),
        r = pick(ks),
        sc = scale(r, t).concat(octv(r, 1)),
        dn = Math.random() < .25;
      if (!sc.every(function (z) {
        return Math.abs(z.a) < 2;
      })) return null;
      var l = dn ? sc.slice().reverse() : sc;
      return {
        p: 1,
        q: "Toca la escala ".concat(/^(de |penta|dismi)/.test(t) ? t + ' de' : t + ' de', " ").concat(lat(r), " ").concat(dn ? 'bajando' : 'subiendo', ", con la octava"),
        t: 'seq',
        m: mids(l),
        vr: {
          k: 'staff',
          n: l,
          lab: true
        }
      };
    };
  },
  ac: function ac(qs) {
    var al = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : .25;
    var inv = arguments.length > 2 ? arguments[2] : undefined;
    return function () {
      var q = pick(qs),
        r = lowR(al),
        k = inv ? ri(0, QL[q][2].length) : 0,
        c = chord(r, q, k);
      if (!c.every(function (z) {
        return Math.abs(z.a) < 2;
      })) return null;
      var sy = ri(0, 1);
      return {
        p: 1,
        q: "Toca ".concat(sy ? cSym(r, q) : cName(r, q)).concat(inv ? k ? " en ".concat(k, "\xAA inversi\xF3n (").concat(lat(c[0]), " en el bajo)") : ' en estado fundamental' : ''),
        t: 'chords',
        c: [{
          m: mids(c),
          bass: !!inv
        }],
        vr: {
          k: 'staff',
          n: [c]
        }
      };
    };
  },
  gr: function gr(ks, ps) {
    var k = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'mayor';
    return function () {
      var r = pick(ks),
        p = pick(ps),
        cs = p.map(function (d) {
          return deg(r, d, k);
        });
      return {
        p: 1,
        q: "En ".concat(lat(r), " ").concat(k === 'mayor' ? 'mayor' : 'menor', ", toca ").concat(cs.map(function (c) {
          return c.rom;
        }).join(' – ')),
        t: 'chords',
        c: cs.map(function (c) {
          return {
            m: mids(c.ns)
          };
        }),
        vr: {
          k: 'staff',
          n: cs.map(function (c) {
            return c.ns;
          }),
          lab: cs.map(function (c) {
            return cSym(c.root, c.q);
          })
        }
      };
    };
  },
  lista: function lista(f) {
    return function () {
      var x = f();
      if (!x || !x.c.every(function (z) {
        return z.every(function (n) {
          return Math.abs(n.a) < 2;
        });
      })) return null;
      return {
        p: 1,
        q: x.q,
        t: 'chords',
        c: x.c.map(function (c) {
          return {
            m: mids(c)
          };
        }),
        vr: {
          k: 'staff',
          n: x.c,
          lab: x.lab
        }
      };
    };
  },
  rit: function rit(times, cells) {
    var bars = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
    var bpm = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 76;
    return function () {
      var time = pick(times),
        _time$split$map5 = time.split('/').map(Number),
        _time$split$map6 = _slicedToArray(_time$split$map5, 2),
        a = _time$split$map6[0],
        b = _time$split$map6[1],
        B = b === 8 ? a / 2 : a,
        un = b === 8 && a % 3 === 0 ? 1.5 : 1;
      var out = [];
      for (var k = 0; k < bars; k++) {
        var _f = [],
          T = 0;
        for (var i = 0; i < 80 && T < B; i++) {
          var c = pick(cells),
            L = lenR(c);
          if (T + L <= B + 1e-6 && (L >= un || L === un || un === 1)) {
            _f.push(c);
            T += L;
          }
        }
        if (Math.abs(T - B) > 1e-6) return null;
        out.push(_f.join(' '));
      }
      var f = out.join(' | ');
      if (onsets(f).length < 3) return null;
      return {
        p: 1,
        q: "Toca este ritmo en ".concat(time, " con cualquier tecla"),
        t: 'rit',
        f: f,
        time: time,
        bpm: bpm,
        v: {
          k: 'rit',
          f: f,
          time: time,
          bpm: bpm
        }
      };
    };
  }
};
var hash = function hash(s) {
  var h = 5381;
  for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
var qid = function qid(x) {
  return hash(x.q + '|' + (x.o ? x.o[0] : JSON.stringify([x.m, x.c, x.f])) + '|' + JSON.stringify(x.v || '') + JSON.stringify(x.s || ''));
};
/* arma n preguntas distintas entre sí, evitando las ya vistas (seen: lista de ids, las más recientes al final) */
function build(gens, n) {
  var seen = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var bag = gens.flatMap(function (g) {
      return Array.from({
        length: Math.round(g.w || 2)
      }, function () {
        return g;
      });
    }),
    out = [],
    ids = new Set(),
    old = new Set(seen);
  var order = mix(bag),
    stale = 0;
  for (var i = 0; out.length < n && i < 6000; i++) {
    if (!order.length) order = mix(bag);
    var x = order.pop()();
    if (!x) continue;
    x.id = qid(x);
    if (ids.has(x.id) || old.has(x.id) && stale < 1500) {
      stale++;
      continue;
    }
    ids.add(x.id);
    if (x.o) {
      x.ok = x.o[0];
      x.o = x.o.length === 2 ? x.o.slice().sort() : mix(x.o);
    }
    out.push(x);
  }
  return mix(out);
}
if (typeof module !== 'undefined') module.exports = {
  build: build,
  QG: QG,
  PG: PG
};