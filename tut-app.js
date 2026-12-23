function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
   TUTORIALES · aplicación
   Perfiles y avance, diagnóstico, mapa, lecciones, pruebas,
   exámenes, piano (pantalla, teclado del computador y MIDI)
   y navegación con flechas, control remoto o gamepad.
   ========================================================= */
(function () {
  var PASA = .75,
    N_LEC = 15,
    EX_T = 22,
    EX_P = 8,
    DIAG = 6;
  var $ = function $(s) {
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : document;
      return r.querySelector(s);
    },
    $$ = function $$(s) {
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : document;
      return _toConsumableArray(r.querySelectorAll(s));
    };
  var app = $('#app'),
    ven = $('#ven'),
    SOLO = !!window.TUT_SOLO;
  var esc = function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  };
  var need = function need(n) {
      return Math.ceil(n * PASA - 1e-9);
    },
    pct = function pct(a, b) {
      return Math.round(a / b * 100);
    };

  /* ---------- personajes (los mismos del Universo de Juegos) ---------- */
  var CH = [['Zorro', '#ff8a3d', '#ffe8d1'], ['Rana', '#3fbf5f', '#dcf7cc'], ['Gata', '#9b6bff', '#ece2ff'], ['Oso', '#4fb3ee', '#e3f5ff']];
  function av(i) {
    var cl = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var _ref = CH[i] || CH[0],
      _ref2 = _slicedToArray(_ref, 3),
      c = _ref2[1],
      b = _ref2[2],
      S = 'stroke="rgba(0,0,0,.4)" stroke-width="2.5" stroke-linejoin="round"';
    var e = '',
      o = '';
    for (var _i = 0, _arr = [-1, 1]; _i < _arr.length; _i++) {
      var s = _arr[_i];
      if (i === 0 || i === 2) e += "<path d=\"M".concat(s * 19, " -46L").concat(s * 17, " -68L").concat(s * 3, " -55Z\" fill=\"").concat(c, "\" ").concat(S, "/><path d=\"M").concat(s * 15, " -52L").concat(s * 15, " -62L").concat(s * 8, " -55Z\" fill=\"").concat(i ? '#ffb3d1' : '#3b2a22', "\"/>");
      if (i === 3) e += "<circle cx=\"".concat(s * 14, "\" cy=\"-55\" r=\"8\" fill=\"").concat(c, "\" ").concat(S, "/><circle cx=\"").concat(s * 14, "\" cy=\"-55\" r=\"4\" fill=\"").concat(b, "\"/>");
      var y = i === 1 ? -57 : -40;
      if (i === 1) o += "<circle cx=\"".concat(s * 9, "\" cy=\"-57\" r=\"9\" fill=\"").concat(c, "\" ").concat(S, "/>");
      o += "<ellipse cx=\"".concat(s * 8.5 + 2, "\" cy=\"").concat(y, "\" rx=\"6\" ry=\"6.6\" fill=\"#fff\"/><circle cx=\"").concat(s * 8.5 + 4, "\" cy=\"").concat(y, "\" r=\"3.2\" fill=\"#1d1d2b\"/><ellipse cx=\"").concat(s * 13 + 2, "\" cy=\"-31\" rx=\"4\" ry=\"2.5\" fill=\"#ff6b8b\" opacity=\".5\"/>");
    }
    return "<svg class=\"".concat(cl, "\" viewBox=\"-28 -72 56 74\" aria-hidden=\"true\"><ellipse cx=\"-10\" cy=\"-4\" rx=\"9\" ry=\"5\" fill=\"").concat(c, "\" ").concat(S, "/><ellipse cx=\"10\" cy=\"-4\" rx=\"9\" ry=\"5\" fill=\"").concat(c, "\" ").concat(S, "/>").concat(e, "<rect x=\"-20\" y=\"-58\" width=\"40\" height=\"54\" rx=\"17\" fill=\"").concat(c, "\" ").concat(S, "/><ellipse cy=\"-22\" rx=\"13\" ry=\"14\" fill=\"").concat(b, "\"/>").concat(o, "<path d=\"M-1 -31Q2.5 -26 6 -31\" fill=\"none\" ").concat(S, "/></svg>");
  }

  /* ---------- avance: se guarda en este navegador y en la base de datos del artefacto ---------- */
  var LSK = 'tut-musica-v1';
  var ST = {
      p: {},
      cur: null
    },
    nube = 'cargando',
    dbp = null;
  try {
    ST = Object.assign(ST, JSON.parse(localStorage.getItem(LSK) || '{}'));
  } catch (e) {}
  var P = function P() {
      return ST.p[ST.cur];
    },
    vivos = function vivos() {
      return Object.values(ST.p).filter(function (p) {
        return !p.del;
      });
    };
  var mejor = function mejor() {
    var a = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var b = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var r = _objectSpread({}, a);
    for (var k in b) if (!r[k] || b[k].s > r[k].s) r[k] = b[k];
    return r;
  };
  function unir(a, b) {
    if (!a) return b;
    if (!b) return a;
    if ((a.ep || 0) !== (b.ep || 0)) return (a.ep || 0) > (b.ep || 0) ? a : b;
    var _ref3 = (a.upd || 0) >= (b.upd || 0) ? [a, b] : [b, a],
      _ref4 = _slicedToArray(_ref3, 2),
      n = _ref4[0],
      v = _ref4[1],
      seen = _objectSpread(_objectSpread({}, v.seen || {}), n.seen || {});
    return _objectSpread(_objectSpread({}, n), {}, {
      del: !!(a.del || b.del),
      start: a.start == null ? b.start : b.start == null ? a.start : Math.max(a.start, b.start),
      done: mejor(a.done, b.done),
      ex: mejor(a.ex, b.ex),
      seen: seen
    });
  }
  var locales = function locales() {
    try {
      localStorage.setItem(LSK, JSON.stringify(ST));
    } catch (e) {}
  };
  var base = function base() {
    return dbp || (dbp = window.claude && typeof claude.use === 'function' ? Promise.race([Promise.resolve().then(function () {
      return claude.use('db');
    }).catch(function () {
      return null;
    }), new Promise(function (r) {
      return setTimeout(function () {
        return r(null);
      }, 12000);
    })]) : Promise.resolve(null));
  };
  var limpio = function limpio(p) {
    return JSON.parse(JSON.stringify(p));
  };
  var cola = Promise.resolve();
  function guardar() {
    var p = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : P();
    if (!p) return;
    p.upd = Date.now();
    locales();
    cola = cola.then(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var db, d, s, m, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.n = 1;
            return base();
          case 1:
            db = _context.v;
            if (db) {
              _context.n = 2;
              break;
            }
            return _context.a(2);
          case 2:
            _context.p = 2;
            d = db.doc('tut_musica/' + p.id);
            _context.n = 3;
            return d.get();
          case 3:
            s = _context.v;
            m = unir(ST.p[p.id], s.exists ? limpio(s.data()) : null);
            ST.p[p.id] = m;
            _context.n = 4;
            return d.set(limpio(m));
          case 4:
            nube = 'nube';
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            nube = 'local';
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[2, 5]]);
    })));
  }
  _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var db, s, vistos, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.n = 1;
          return base();
        case 1:
          db = _context2.v;
          if (db) {
            _context2.n = 2;
            break;
          }
          nube = 'local';
          pieNube();
          return _context2.a(2);
        case 2:
          _context2.p = 2;
          _context2.n = 3;
          return db.collection('tut_musica').get();
        case 3:
          s = _context2.v;
          vistos = {};
          s.docs.forEach(function (d) {
            if (!d.exists) return;
            var r = limpio(d.data());
            if (!r || !r.id) return;
            vistos[r.id] = JSON.stringify(r.done) + JSON.stringify(r.ex) + r.start;
            ST.p[r.id] = unir(ST.p[r.id], r);
          });
          nube = 'nube';
          locales();
          Object.values(ST.p).forEach(function (p) {
            if (vistos[p.id] !== JSON.stringify(p.done) + JSON.stringify(p.ex) + p.start) guardar(p);
          });
          if (vista === 'perfiles') perfiles();else if (vista === 'mapa') _mapa(nivelVisto);
          _context2.n = 5;
          break;
        case 4:
          _context2.p = 4;
          _t2 = _context2.v;
          nube = 'local';
        case 5:
          pieNube();
        case 6:
          return _context2.a(2);
      }
    }, _callee2, null, [[2, 4]]);
  }))();
  var txtNube = function txtNube() {
    return nube === 'nube' ? 'Tu avance se guarda en tu cuenta: puedes seguir en otro aparato.' : nube === 'local' ? 'Tu avance se guarda solo en este navegador.' : 'Buscando tu avance…';
  };
  function pieNube() {
    var e = $('#nube');
    if (e) e.textContent = txtNube();
  }

  /* reglas de avance */
  var nivelOk = function nivelOk(L) {
    return L.i < P().start || L.u.every(function (U) {
      return P().ex[U.id];
    });
  };
  var nivelAb = function nivelAb(L) {
    return L.i <= P().start || nivelOk(TEORIA[L.i - 1]);
  };
  var uniAb = function uniAb(U) {
    return nivelAb(TEORIA[U.lv]) && (U.lv < P().start || U.i === 0 || !!P().ex[TEORIA[U.lv].u[U.i - 1].id] || !!P().ex[U.id]);
  };
  var lecAb = function lecAb(l) {
    return !!P().done[l.id] || uniAb(l.un) && (l.un.lv < P().start || !!P().ex[l.un.id] || l.i === 0 || !!P().done[l.un.l[l.i - 1].id]);
  };
  var exaAb = function exaAb(U) {
    return uniAb(U) && (U.lv < P().start || !!P().ex[U.id] || U.l.every(function (l) {
      return P().done[l.id];
    }));
  };
  /* lo siguiente por hacer */
  function sigue() {
    var _iterator = _createForOfIteratorHelper(TEORIA),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var L = _step.value;
        if (L.i < P().start || nivelOk(L)) continue;
        var _iterator2 = _createForOfIteratorHelper(L.u),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var U = _step2.value;
            if (P().ex[U.id]) continue;
            var l = U.l.find(function (l) {
              return !P().done[l.id];
            });
            return l ? {
              l: l,
              U: U,
              L: L
            } : {
              U: U,
              L: L,
              ex: 1
            };
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return null;
  }

  /* ---------- pantallas ---------- */
  var vista = '',
    nivelVisto = 0,
    volver = null,
    prac = null;
  var IC = {
    son: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>',
    no: '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    si: '<path d="M16 8q3 4 0 8M18.5 5.500q5 6.5 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    pia: '<path d="M3 5h18v14H3z M9 5v14M15 5v14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 5h4v8H7zM13 5h4v8h-4z" fill="currentColor"/>',
    atr: '<path d="M14 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    voz: '<path d="M4 5h16v11H10l-5 4v-4H4z" fill="currentColor"/>'
  };
  var ico = function ico(k) {
    return "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">".concat(k.split('+').map(function (x) {
      return IC[x];
    }).join(''), "</svg>");
  };
  var _voz = false;
  try {
    _voz = localStorage.getItem('tut-voz') === '1';
  } catch (e) {}
  function calla() {
    try {
      speechSynthesis.cancel();
    } catch (e) {}
  }
  function lee(t, fin) {
    if (!_voz || !('speechSynthesis' in window)) return fin();
    var ya = false;
    var f = function f() {
      if (!ya) {
        ya = true;
        fin();
      }
    };
    try {
      calla();
      var u = new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g, '').replace(/♯/g, ' sostenido').replace(/♭/g, ' bemol').replace(/[–→]/g, ', '));
      u.lang = 'es-CL';
      var vs = speechSynthesis.getVoices(),
        v = vs.find(function (v) {
          return /es[-_](CL|419|MX|US)/i.test(v.lang);
        }) || vs.find(function (v) {
          return /^es/i.test(v.lang);
        });
      if (v) u.voice = v;
      u.onend = f;
      u.onerror = f;
      speechSynthesis.speak(u);
      setTimeout(function () {
        if (!speechSynthesis.speaking) f();
      }, 1500);
    } catch (e) {
      f();
    }
  }
  function pone(v, html, foco, atras) {
    stopAll();
    calla();
    if (prac) {
      prac.fin();
      prac = null;
    }
    $$('.cf').forEach(function (c) {
      return c.remove();
    });
    vista = v;
    volver = atras || null;
    app.innerHTML = html;
    scrollTo(0, 0);
    var f = foco && $(foco, app);
    if (f) f.focus({
      preventScroll: true
    });
  }
  var cab = function cab(t) {
    var x = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return "<header class=\"top\"><button class=\"ch nv\" data-a=\"atras\">".concat(ico('atr'), " ").concat(x.at || 'Volver', "</button><h1>").concat(t, "</h1>").concat(x.mid || '').concat(x.pia === 0 ? '' : "<button class=\"ch nv".concat(midiN().length ? ' si' : '', "\" data-a=\"midi\" id=\"cm\" aria-label=\"Conectar piano MIDI\">").concat(ico('pia'), " <em>").concat(midiN().length ? 'Piano conectado' : 'Conectar piano', "</em></button>"), "<button class=\"ch nv\" data-a=\"mudo\" aria-label=\"Sonido\">").concat(ico(muted ? 'son+no' : 'son+si'), "</button></header>");
  };
  function inicio() {
    pone('inicio', cab('Tutoriales', {
      at: SOLO ? 'Tutoriales' : 'Universo de Juegos',
      pia: 0
    }) + "<div class=\"tm\"><button class=\"tj nv\" data-a=\"teoria\" id=\"f0\"><b>Teor\xEDa musical</b><span>5 niveles, de aprendiz a experto. Lecciones cortas con animaciones y sonido, y pr\xE1ctica en el piano.</span>".concat(keys({
      n: ['C4', 'E4', 'G4'],
      lab: false
    }).h, "</button><div class=\"tj no\"><b>M\xE1s temas</b><span>Aqu\xED aparecer\xE1n los pr\xF3ximos tutoriales.</span></div></div>"), '#f0', function () {
      if (!SOLO) location.href = 'index.html';
    });
  }
  function perfiles() {
    var v = vivos();
    pone('perfiles', cab('¿Quién va a estudiar?', {
      pia: 0
    }) + "<div class=\"cen\">".concat(v.length ? "<div class=\"pf\">".concat(v.map(function (p) {
      return "<button class=\"pe nv\" data-a=\"soy\" data-v=\"".concat(esc(p.id), "\">").concat(av(p.c)).concat(esc(p.n), "<small>").concat(p.start == null ? 'Sin diagnóstico' : TEORIA[nivelDe(p)].n, "</small></button>");
    }).join(''), "</div>") : '<p>Crea un perfil para guardar tu avance. Cada persona de la familia puede tener el suyo.</p>', "\n  <h2>").concat(v.length ? 'Agregar a alguien' : 'Elige tu personaje', "</h2><div class=\"pf\">").concat(CH.map(function (c, i) {
      return "<button class=\"pe nv\" style=\"width:7.500rem\" data-a=\"nuevo\" data-v=\"".concat(i, "\">").concat(av(i)).concat(c[0], "</button>");
    }).join(''), "</div>\n  <div class=\"fila\">").concat(v.length ? '<button class="ch nv" data-a="borrarv">Borrar un perfil</button>' : '', "<button class=\"ch nv\" data-a=\"codigo\">Llevar mi avance a otro lugar</button></div><p class=\"pie\" id=\"nube\">").concat(txtNube(), "</p></div>"), '.pe', inicio);
  }
  var nivelDe = function nivelDe(p) {
    var c = ST.cur;
    ST.cur = p.id;
    var s = sigue();
    ST.cur = c;
    return s ? s.L.i : 4;
  };
  function _nuevo(i) {
    ventana("<h2>\xBFC\xF3mo te llamas?</h2><input id=\"nm\" class=\"nv\" maxlength=\"14\" autocomplete=\"off\" value=\"\" placeholder=\"".concat(CH[i][0], "\"><div class=\"fila\"><button class=\"bt nv\" data-a=\"crear\" data-v=\"").concat(i, "\">Crear perfil</button><button class=\"bt g nv\" data-a=\"cierra\">Cancelar</button></div>"), '#nm');
  }
  function _crear(i) {
    var id = 'p' + Date.now().toString(36) + ri(100, 999),
      n = ($('#nm').value.trim() || CH[i][0]).slice(0, 14);
    ST.p[id] = {
      id: id,
      n: n,
      c: i,
      start: null,
      done: {},
      ex: {},
      seen: {},
      ep: 0
    };
    ST.cur = id;
    guardar();
    cierra();
    diagIntro();
  }
  function diagIntro() {
    var re = P().start != null;
    pone('diag', cab('Prueba de diagnóstico', {
      pia: 0
    }) + "<div class=\"cen\">".concat(av(P().c, 'cara'), "<h2>").concat(re ? 'Repite tu diagnóstico' : "Hola, ".concat(esc(P().n), ". Veamos cu\xE1nto sabes"), "</h2><p>Son hasta <b>24 preguntas</b>, de f\xE1cil a dif\xEDcil, en 4 bloques de ").concat(DIAG, ". Tu puntaje decide en qu\xE9 nivel empiezas. Avanzas de bloque con ").concat(need(DIAG), " correctas de ").concat(DIAG, ", y la prueba termina en el bloque que no alcances.</p><p>").concat(re ? 'Tu avance se conserva, y tu nivel solo puede subir.' : 'Si no sabes una respuesta, elige «No lo sé»: así el resultado será más justo.', "</p><div class=\"fila\"><button class=\"bt nv\" data-a=\"diag\" id=\"f0\">Empezar la prueba</button>").concat(re ? '' : '<button class="bt g nv" data-a="cero">Partir desde cero</button>', "</div></div>"), '#f0', re ? function () {
      return _mapa();
    } : perfiles);
    $('.cara').style.height = '8rem';
  }
  function _mapa(lv) {
    var s = sigue();
    if (lv == null) lv = s ? s.L.i : 4;
    nivelVisto = lv;
    var L = TEORIA[lv],
      p = P();
    document.documentElement.style.setProperty('--lv', L.c);
    var lec = function lec(l, k) {
      var d = p.done[l.id],
        ab = lecAb(l),
        ya = s && s.l === l;
      return "<button class=\"le nv".concat(d ? ' ok' : '').concat(ya ? ' ya' : '', "\" data-a=\"lec\" data-v=\"").concat(l.id, "\" ").concat(ab ? '' : 'disabled', " ").concat(ya ? 'id="f0"' : '', "><i>").concat(d ? '✓' : k + 1, "</i><span>").concat(l.n, "</span><small>").concat(d ? d.s + ' %' : ab ? l.p ? 'Piano' : 'Teoría' : 'Bloqueada', "</small></button>");
    };
    pone('mapa', cab("Teor\xEDa musical \xB7 ".concat(esc(p.n)), {
      at: 'Perfiles',
      mid: '<button class="ch nv" data-a="rediag">Diagnóstico</button>'
    }) + "<div class=\"map\"><nav class=\"lvs\">".concat(TEORIA.map(function (x) {
      var n = x.u.reduce(function (a, U) {
        return a + U.l.filter(function (l) {
          return p.done[l.id];
        }).length + (p.ex[U.id] ? 1 : 0);
      }, 0);
      return "<button class=\"lv nv".concat(x.i === lv ? ' sel' : '').concat(nivelAb(x) ? '' : ' cer', "\" style=\"--c:").concat(x.c, "\" data-a=\"nivel\" data-v=\"").concat(x.i, "\">").concat(x.n, "<small>").concat(x.i < p.start && n < 15 ? 'Superado en diagnóstico' : nivelOk(x) ? 'Completado' : nivelAb(x) ? pct(n, 15) + ' %' : 'Bloqueado', "</small></button>");
    }).join(''), "</nav>\n  <p style=\"text-align:center;font-weight:600\">").concat(nivelAb(L) ? L.d : "Se abre al completar el nivel ".concat(TEORIA[lv - 1].n, ". ").concat(L.d), "</p>\n  <div class=\"uns\">").concat(L.u.map(function (U) {
      var e = p.ex[U.id],
        ab = exaAb(U),
        ya = s && s.ex && s.U === U;
      return "<section class=\"un".concat(uniAb(U) ? '' : ' cer', "\"><h3>Unidad ").concat(U.i + 1, ": ").concat(U.n, "</h3><div class=\"ls\">").concat(U.l.map(lec).join(''), "</div><button class=\"le ex nv").concat(e ? ' ok' : '', "\" data-a=\"exa\" data-v=\"").concat(U.id, "\" ").concat(ab ? '' : 'disabled', " ").concat(ya ? 'id="f0"' : '', "><i>").concat(e ? '✓' : '★', "</i><span>Examen de la unidad</span><small>").concat(e ? e.s + ' %' : ab ? '30 preguntas' : 'Bloqueado', "</small></button></section>");
    }).join(''), "</div>\n  <p class=\"pie\" id=\"nube\">").concat(txtNube(), "</p></div>"), $('#f0') ? '#f0' : '.lv.sel', perfiles);
    var f = $('#f0');
    if (f) f.focus({
      preventScroll: true
    });
  }
  var buscaL = function buscaL(id) {
      var _id$split$map = id.split('.').map(Number),
        _id$split$map2 = _slicedToArray(_id$split$map, 3),
        a = _id$split$map2[0],
        b = _id$split$map2[1],
        c = _id$split$map2[2];
      return TEORIA[a].u[b].l[c];
    },
    buscaU = function buscaU(id) {
      var _id$split$map3 = id.split('.').map(Number),
        _id$split$map4 = _slicedToArray(_id$split$map3, 2),
        a = _id$split$map4[0],
        b = _id$split$map4[1];
      return TEORIA[a].u[b];
    };

  /* ---------- lección: láminas ---------- */
  var LEC = null,
    lam = 0,
    dib = null;
  function lamina(l, i) {
    LEC = l;
    lam = i;
    var s = l.s[i],
      U = l.un,
      ult = i === l.s.length - 1;
    dib = draw(s[2]);
    document.documentElement.style.setProperty('--lv', TEORIA[U.lv].c);
    pone('lec', cab(l.n, {
      at: 'Mapa',
      mid: "<button class=\"ch nv".concat(_voz ? ' si' : '', "\" data-a=\"voz\" aria-label=\"Leer en voz alta\">").concat(ico('voz'), " <em>").concat(_voz ? 'Leyendo' : 'Leer en voz alta', "</em></button>")
    }) + "<div class=\"lec\"><div class=\"bar\">".concat(l.s.map(function (_, k) {
      return "<i class=\"".concat(k <= i ? 'v' : '', "\"></i>");
    }).join(''), "</div><div class=\"lam").concat(s[3] ? ' ej' : '', "\"><div class=\"dice\">").concat(av(P().c), "<div class=\"pp\"><h2>").concat(s[0], "</h2><p>").concat(s[1], "</p></div></div>").concat(s[3] ? '<div class="qz" id="pz"></div>' : "<div class=\"dv".concat(Array.isArray(s[2]) ? ' dos' : '', "\" id=\"dv\">").concat(dib.h, "</div>"), "</div>\n  <div class=\"fila\">").concat(i ? '<button class="bt g nv" data-a="lant">Anterior</button>' : '').concat(s[3] ? '<button class="bt g nv" data-a="otro">Otro ejercicio</button>' : dib.ev.length ? '<button class="bt b nv" data-a="oir">Escuchar</button>' : '', "<button class=\"bt nv\" data-a=\"").concat(ult ? 'prueba' : 'lsig', "\" id=\"f0\">").concat(ult ? "Empezar la prueba (".concat(N_LEC, " ").concat(l.p ? 'ejercicios' : 'preguntas', ")") : 'Siguiente', "</button></div></div>"), '#f0', function () {
      return _mapa(U.lv);
    });
    if (s[3]) probar();
    var k = playId;
    lee(s[0] + '. ' + s[1], function () {
      if (vista === 'lec' && k === playId && !s[3]) play(dib.ev, $('#dv'));
    });
  }
  function probar() {
    var x = build([LEC.s[lam][3]], 1)[0];
    if (prac) prac.fin();
    prac = new Practica($('#pz'), x, null);
  }

  /* ---------- pruebas, exámenes y diagnóstico ---------- */
  var R = null;
  function _prueba(l) {
    var k = l.id;
    R = {
      t: 'lec',
      l: l,
      U: l.un,
      k: k,
      qs: build(l.g, N_LEC, P().seen[k]),
      i: 0,
      r: []
    };
    pregunta();
  }
  function examen(U) {
    var k = 'E' + U.id,
      seen = P().seen[k] || [],
      T = U.l.filter(function (l) {
        return !l.p;
      }).flatMap(function (l) {
        return l.g;
      }),
      Q = U.l.filter(function (l) {
        return l.p;
      }).flatMap(function (l) {
        return l.g;
      });
    R = {
      t: 'ex',
      U: U,
      k: k,
      qs: [].concat(_toConsumableArray(build(T, EX_T, seen)), _toConsumableArray(build(Q, EX_P, seen))),
      i: 0,
      r: []
    };
    pone('exi', cab("Examen \xB7 ".concat(U.n), {
      at: 'Mapa'
    }) + "<div class=\"cen\"><h2>30 preguntas en dos partes</h2><p><b>Parte te\xF3rica:</b> ".concat(EX_T, " preguntas de las tres lecciones de teor\xEDa.<br><b>Parte pr\xE1ctica:</b> ").concat(EX_P, " ejercicios en el piano.</p><p>Necesitas ").concat(need(30), " correctas (75 %). Si no lo logras, puedes intentarlo de nuevo con preguntas distintas.</p><button class=\"bt nv\" data-a=\"preg\" id=\"f0\">Empezar el examen</button></div>"), '#f0', function () {
      return _mapa(U.lv);
    });
  }
  function diagnostico() {
    R = {
      t: 'diag',
      qs: [],
      i: 0,
      r: [],
      bl: 0,
      k: 'D'
    };
    bloque();
    pregunta();
  }
  /* un bloque del diagnóstico: una pregunta de cada una de 6 lecciones distintas del nivel */
  function bloque() {
    var ls = mix(TEORIA[R.bl].u.flatMap(function (U) {
      return U.l.filter(function (l) {
        return !l.p;
      });
    })).slice(0, DIAG);
    ls.forEach(function (l) {
      var _R$qs;
      return _callSpread((_R$qs = R.qs).push, _R$qs, _toConsumableArray(build(l.g, 1, P().seen.D || [])));
    });
  }
  function anota(ok, det) {
    var x = R.qs[R.i];
    R.r.push({
      ok: ok,
      x: x,
      det: det
    });
    var s = P().seen,
      k = R.k,
      max = R.t === 'ex' ? 240 : 90;
    s[k] = [].concat(_toConsumableArray((s[k] || []).filter(function (z) {
      return z !== x.id;
    })), [x.id]).slice(-max);
    locales();
  }
  function pregunta() {
    var x = R.qs[R.i],
      n = R.t === 'diag' ? DIAG * 4 : R.qs.length,
      tit = R.t === 'diag' ? "Diagn\xF3stico \xB7 bloque ".concat(R.bl + 1) : R.t === 'ex' ? "Examen \xB7 ".concat(R.U.n) : R.l.n;
    pone('preg', cab(tit, {
      at: 'Salir'
    }) + "<div class=\"qz\"><div class=\"bar\" style=\"width:100%\">".concat(Array.from({
      length: n
    }, function (_, k) {
      return "<i class=\"".concat(R.r[k] ? R.r[k].ok ? 'ok' : 'no' : k === R.i ? 'v' : '', "\"></i>");
    }).join(''), "</div><span class=\"tipo\">").concat(x.p ? 'Práctica' : 'Teoría', " \xB7 ").concat(R.i + 1, " de ").concat(n, "</span>").concat(x.p ? '<div id="pz" class="qz" style="width:100%"></div>' : "<h2>".concat(x.q, "</h2><div class=\"dv\" id=\"dv\" ").concat(x.v ? '' : 'hidden', ">").concat(draw(x.v).h, "</div>").concat(x.s ? '<button class="bt b nv" data-a="son" id="so">Escuchar otra vez</button>' : '', "<div class=\"ops\">").concat(x.o.map(function (o, i) {
      return "<button class=\"op nv\" data-a=\"resp\" data-v=\"".concat(i, "\">").concat(o, "</button>");
    }).join(''), "</div>").concat(R.t === 'diag' ? '<button class="ch nv" data-a="nose">No lo sé</button>' : ''), "<div class=\"fb\" id=\"fb\" role=\"status\"></div></div>"), '.op', salir);
    if (x.p) prac = new Practica($('#pz'), x, function (ok, det) {
      anota(ok, det);
      tras(ok, det || '');
    });else if (x.s) play(seqEv(x.s));else if (x.v && x.v.k === 'rit' && !x.v.quiet) play(rit(x.v).ev, $('#dv'));
  }
  function responde(i) {
    var x = R.qs[R.i];
    if (R.r[R.i]) return;
    var ok = i >= 0 && x.o[i] === x.ok;
    stopAll();
    $$('.op').forEach(function (b, k) {
      b.disabled = true;
      if (x.o[k] === x.ok) b.classList.add('ok');else if (k === i) b.classList.add('no');
    });
    var ns = $('[data-a=nose]');
    if (ns) ns.remove();
    anota(ok);
    if (x.vr) {
      var d = $('#dv'),
        r = draw(x.vr);
      d.hidden = false;
      d.innerHTML = r.h;
      if (!ok) setTimeout(function () {
        return R && vista === 'preg' && play(r.ev, d);
      }, 700);
    }
    tras(ok, ok ? '' : "La respuesta es <b>".concat(x.ok, "</b>.") + (x.why ? ' ' + x.why : ''));
  }
  function tras(ok, t) {
    ok ? FX.ok() : FX.bad();
    var b = $('.bar').children[R.i];
    b.className = ok ? 'ok' : 'no';
    $('#fb').innerHTML = "<span>".concat(ok ? pick(['¡Muy bien!', '¡Correcto!', '¡Eso es!', '¡Excelente!']) : 'Casi.', " ").concat(t, "</span><button class=\"bt nv\" data-a=\"psig\" id=\"ps\">").concat(finaliza() ? 'Ver resultado' : 'Siguiente', "</button>");
    $('#ps').focus({
      preventScroll: true
    });
    $('#fb').scrollIntoView({
      block: 'nearest',
      behavior: 'smooth'
    });
  }
  var buenas = function buenas() {
    var a = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
    var b = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1e9;
    return R.r.slice(a, b).filter(function (r) {
      return r.ok;
    }).length;
  };
  var finaliza = function finaliza() {
    return R.t !== 'diag' ? R.i + 1 >= R.qs.length : (R.i + 1) % DIAG === 0 && (buenas(R.bl * DIAG) < need(DIAG) || R.bl === 3);
  };
  function siguiente() {
    if (!R.r[R.i]) return;
    if (finaliza()) return resultado();
    R.i++;
    if (R.t === 'diag' && R.i % DIAG === 0) {
      R.bl++;
      bloque();
    }
    if (R.t === 'ex' && R.i === EX_T) return pone('exi', cab("Examen \xB7 ".concat(R.U.n), {
      at: 'Salir'
    }) + "<div class=\"cen\"><h2>Ahora, la parte pr\xE1ctica</h2><p>".concat(EX_P, " ejercicios en el piano. Puedes usar tu controlador MIDI, el teclado del computador o el piano de la pantalla.</p><button class=\"bt nv\" data-a=\"preg\" id=\"f0\">Continuar</button></div>"), '#f0', salir);
    pregunta();
  }
  function salir() {
    ventana('<h2>¿Salir de la prueba?</h2><p>Perderás las respuestas de este intento.</p><div class="fila"><button class="bt nv" data-a="cierra" id="v0">Seguir aquí</button><button class="bt g nv" data-a="sale">Salir</button></div>', '#v0');
  }
  var errores = function errores() {
    var e = R.r.filter(function (r) {
      return !r.ok;
    });
    return e.length ? "<div class=\"err\" tabindex=\"0\">".concat(e.map(function (r) {
      return "<div>".concat(r.x.q, "<br><b>").concat(r.x.p ? r.det || 'Repasa este ejercicio' : r.x.ok, "</b></div>");
    }).join(''), "</div>") : '';
  };
  function resultado() {
    var p = P(),
      n = R.r.length,
      b = buenas(),
      ok = b >= need(n),
      s = pct(b, n);
    if (R.t === 'diag') {
      var niv = buenas(R.bl * DIAG) >= need(DIAG) ? 4 : R.bl,
        sube = p.start == null || niv > p.start;
      if (sube) p.start = niv;
      p.diag = {
        b: b,
        n: DIAG * 4,
        t: Date.now()
      };
      guardar();
      setTimeout(function () {
        FX.win();
        if (niv) confeti();
      }, 30);
      return pone('res', cab('Resultado del diagnóstico', {
        pia: 0
      }) + "<div class=\"cen pp\"><p>Puntaje</p><div class=\"nota\">".concat(b, " de ").concat(DIAG * 4, "</div><h2>").concat(sube ? "Empiezas en el nivel ".concat(TEORIA[niv].n) : "Sigues en el nivel ".concat(TEORIA[p.start].n), "</h2><p>").concat(TEORIA[p.start].d, ".").concat(p.start ? ' Los niveles anteriores quedan abiertos por si quieres repasar.' : '', "</p>").concat(errores(), "<button class=\"bt nv\" data-a=\"mapa\" id=\"f0\">Ver mis unidades</button></div>"), '#f0', function () {
        return _mapa();
      });
    }
    var t, m, bts;
    var L = TEORIA[R.U.lv];
    if (R.t === 'lec') {
      var l = R.l,
        nx = l.un.l[l.i + 1];
      if (ok) {
        if (!p.done[l.id] || p.done[l.id].s < s) p.done[l.id] = {
          s: s,
          t: Date.now()
        };
      }
      t = ok ? '¡Lección aprobada!' : 'Todavía no';
      m = ok ? nx ? "Se abri\xF3 la lecci\xF3n \xAB".concat(nx.n, "\xBB.") : 'Terminaste las lecciones de la unidad. Ahora puedes rendir el examen.' : "Necesitas ".concat(need(n), " correctas para aprobar. Vuelve a ver la lecci\xF3n y haz la prueba otra vez, con preguntas distintas.");
      bts = ok ? nx ? "<button class=\"bt nv\" data-a=\"lec\" data-v=\"".concat(nx.id, "\" id=\"f0\">Ir a la siguiente lecci\xF3n</button>") : "<button class=\"bt nv\" data-a=\"exa\" data-v=\"".concat(l.un.id, "\" id=\"f0\">Ir al examen</button>") : "<button class=\"bt nv\" data-a=\"lec\" data-v=\"".concat(l.id, "\" id=\"f0\">Volver al inicio de la lecci\xF3n</button>");
    } else {
      var U = R.U,
        _antes = nivelOk(L);
      if (ok) {
        if (!p.ex[U.id] || p.ex[U.id].s < s) p.ex[U.id] = {
          s: s,
          t: Date.now()
        };
      }
      var fin = ok && !_antes && nivelOk(L),
        nu = L.u[U.i + 1],
        nl = TEORIA[L.i + 1];
      t = fin ? "\xA1Completaste el nivel ".concat(L.n, "!") : ok ? '¡Unidad aprobada!' : 'Todavía no';
      m = "Teor\xEDa: ".concat(buenas(0, EX_T), " de ").concat(EX_T, ". Pr\xE1ctica: ").concat(buenas(EX_T), " de ").concat(EX_P, ". ") + (fin ? nl ? "Pasas al nivel ".concat(nl.n, ": ").concat(nl.d.toLowerCase(), ".") : 'Terminaste todo el curso de teoría musical. ¡Felicitaciones!' : ok ? nu ? "Se abri\xF3 la unidad \xAB".concat(nu.n, "\xBB.") : 'Aprobaste la última unidad del nivel.' : "Necesitas ".concat(need(n), " correctas. Tienes una nueva oportunidad, con preguntas distintas."));
      bts = fin ? "<button class=\"bt nv\" data-a=\"nivel\" data-v=\"".concat(nl ? nl.i : 4, "\" id=\"f0\">").concat(nl ? 'Ir a ' + nl.n : 'Ver mi avance', "</button>") : ok ? "<button class=\"bt nv\" data-a=\"".concat(nu ? 'lec' : 'mapa', "\" data-v=\"").concat(nu ? nu.l[0].id : '', "\" id=\"f0\">").concat(nu ? 'Empezar la siguiente unidad' : 'Ver el mapa', "</button>") : "<button class=\"bt nv\" data-a=\"exa\" data-v=\"".concat(U.id, "\" id=\"f0\">Intentar de nuevo</button>");
    }
    guardar();
    pone('res', cab(R.t === 'ex' ? "Examen \xB7 ".concat(R.U.n) : R.l.n, {
      at: 'Mapa'
    }) + "<div class=\"cen pp\"><h2>".concat(t, "</h2><div class=\"nota\" style=\"color:").concat(ok ? 'var(--ok)' : 'var(--no)', "\">").concat(s, " %</div><div class=\"med\" style=\"--c:").concat(ok ? 'var(--ok)' : 'var(--no)', "\"><i style=\"width:").concat(s, "%\"></i></div><p>").concat(b, " de ").concat(n, " correctas. ").concat(m, "</p>").concat(errores(), "<div class=\"fila\">").concat(bts, "<button class=\"bt g nv\" data-a=\"mapa\">Ver el mapa</button></div></div>"), '#f0', function () {
      return _mapa(R.U.lv);
    });
    if (ok) {
      FX.win();
      confeti();
    } else FX.bad();
  }
  function confeti() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var _loop = function _loop() {
      var c = document.createElement('i');
      c.className = 'cf';
      c.style.cssText = "left:".concat(Math.random() * 100, "vw;background:").concat(pick(['#ff4d6d', '#ffc928', '#2ec27e', '#3a86ff', '#ff8c1a', '#b56bff']), ";animation-duration:").concat(2 + Math.random() * 2.5, "s;animation-delay:").concat(Math.random(), "s");
      document.body.append(c);
      setTimeout(function () {
        return c.remove();
      }, 6000);
    };
    for (var i = 0; i < 70; i++) {
      _loop();
    }
  }

  /* ---------- ejercicio práctico ---------- */
  var NEG = [1, 3, 6, 8, 10],
    K0 = 60,
    K1 = 83;
  var nomM = function nomM(m) {
    var p = m % 12,
      i = SEMI.indexOf(p);
    return i >= 0 ? LAT[i] : LAT[SEMI.indexOf(p - 1)] + '♯';
  };
  var Practica = /*#__PURE__*/function () {
    "use strict";

    function Practica(el, x, res) {
      var _this = this;
      _classCallCheck(this, Practica);
      this.el = el;
      el.classList.toggle('rt', x.t === 'rit');
      this.x = x;
      this.res = res;
      this.vivo = true;
      this.cur = 64;
      this.reset();
      var n = x.t === 'seq' ? x.m.length : x.t === 'chords' ? x.c.length : 0;
      el.innerHTML = "<h2>".concat(x.q, "</h2>").concat(x.v ? "<div class=\"dv\" id=\"pv\">".concat(draw(x.v).h, "</div>") : '<div class="dv" id="pv" hidden></div>').concat(x.t === 'rit' ? "<div class=\"pul\" id=\"pul\"><button class=\"bt b nv\" data-a=\"pini\" id=\"pi\">Empezar</button></div>" : "<div class=\"pts\" id=\"pts\">".concat(Array.from({
        length: n
      }, function (_, i) {
        return "<i>".concat(n > 1 ? i + 1 : '?', "</i>");
      }).join(''), "</div>")).concat(x.ear ? '<button class="bt b nv" data-a="son">Escuchar otra vez</button>' : '', "<div class=\"pn\" id=\"pn\" tabindex=\"0\" role=\"application\" aria-label=\"Piano. Flechas para elegir la tecla, OK para tocar\">").concat(keys({
        from: 'C4',
        to: 'B5',
        n: [],
        lab: 'all'
      }).h, "</div><div class=\"fb\" id=\"pf\" role=\"status\">").concat(res ? '<button class="ch nv" data-a="psalto">No lo sé</button>' : '', "</div>");
      $('.pn svg', el).setAttribute('preserveAspectRatio', 'none');
      var pn = $('#pn', el);
      this.pn = pn;
      pn.addEventListener('pointerdown', function (e) {
        var t = e.target.closest('.tc');
        if (t) {
          audioOn();
          _this.on(+t.dataset.m, 'toque');
        }
      });
      pn.addEventListener('focus', function () {
        return _this.marca();
      });
      pn.addEventListener('blur', function () {
        return $$('.cur', pn).forEach(function (k) {
          return k.classList.remove('cur');
        });
      });
      if (res) (x.t === 'rit' ? $('#pi', el) : pn).focus({
        preventScroll: true
      });
      if (x.ear) play(seqEv(x.s));
    }
    return _createClass(Practica, [{
      key: "reset",
      value: function reset() {
        this.i = 0;
        this.off0 = null;
        this.fis = new Set();
        this.lat = new Set();
        this.nue = new Set();
        this.gol = [];
        this.corre = false;
        this.listo = false;
      }
    }, {
      key: "fin",
      value: function fin() {
        this.vivo = false;
        clearTimeout(this.tm);
        clearTimeout(this.tr);
        (this.tp || []).forEach(clearTimeout);
      }
    }, {
      key: "marca",
      value: function marca() {
        $$('.cur', this.pn).forEach(function (k) {
          return k.classList.remove('cur');
        });
        var k = $("[data-m=\"".concat(this.cur, "\"]"), this.pn);
        if (k) {
          k.classList.add('cur');
          var b = k.getBoundingClientRect(),
            p = this.pn.getBoundingClientRect();
          if (b.left < p.left || b.right > p.right) this.pn.scrollLeft += b.left - p.left - p.width / 2;
        }
      }
    }, {
      key: "mueve",
      value: function mueve(d) {
        var n = this.cur + d;
        if (n < K0 || n > K1) return;
        this.cur = n;
        this.marca();
      }
      /* tecla física → tecla dibujada (cualquier octava cae dentro del dibujo) */
    }, {
      key: "dibujo",
      value: function dibujo(m) {
        while (m < K0) m += 12;
        while (m > K1) m -= 12;
        return $("[data-m=\"".concat(m, "\"]"), this.pn);
      }
    }, {
      key: "luz",
      value: function luz(m, c) {
        var ms = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 260;
        var k = this.dibujo(m);
        if (!k) return;
        k.classList.add(c);
        if (ms) setTimeout(function () {
          return k.classList.remove(c);
        }, ms);
      }
    }, {
      key: "on",
      value: function on(m, src) {
        var _this2 = this;
        if (!this.vivo) return;
        tone(m, 0, .8, .2);
        if (this.x.t === 'rit') {
          this.luz(m, 'on');
          if (this.corre) this.gol.push(performance.now());
          return;
        }
        if (this.listo) {
          this.luz(m, 'on');
          return;
        }
        if (this.x.t === 'seq') return this.seq(m);
        if (src === 'midi' || src === 'tecla') this.fis.add(m);else if (this.lat.has(m)) {
          this.lat.delete(m);
          this.nue.delete(m);
          var _k = this.dibujo(m);
          if (_k) _k.classList.remove('on');
          return;
        } else this.lat.add(m);
        this.nue.add(m);
        var k = this.dibujo(m);
        if (k) k.classList.add('on');
        clearTimeout(this.tm);
        this.tm = setTimeout(function () {
          return _this2.acorde();
        }, 170);
      }
    }, {
      key: "off",
      value: function off(m) {
        this.fis.delete(m);
        if (this.x.t === 'chords' && !this.lat.has(m)) {
          var k = this.dibujo(m);
          if (k) k.classList.remove('on');
        }
      }
    }, {
      key: "seq",
      value: function seq(m) {
        var T = this.x.m,
          i = this.i;
        var ok;
        if (i === 0) {
          ok = (m - T[0]) % 12 === 0;
          this.off0 = m - T[0];
        } else ok = m - this.off0 === T[i];
        var d = $('#pts', this.el).children[i];
        d.textContent = nomM(m);
        d.className = ok ? 'v' : 'x';
        this.luz(m, ok ? 'bien' : 'mal', 500);
        if (!ok) return this.acaba(false, "Tocaste ".concat(nomM(m)).concat(T.length > 1 ? " en la nota ".concat(i + 1) : '', "."));
        if (++this.i === T.length) this.acaba(true);
      }
    }, {
      key: "acorde",
      value: function acorde() {
        if (!this.vivo || this.listo) return;
        var c = this.x.c[this.i],
          q = function q(s) {
            return new Set(_toConsumableArray(s).map(function (m) {
              return m % 12;
            }));
          },
          T = q(c.m),
          all = new Set([].concat(_toConsumableArray(this.fis), _toConsumableArray(this.lat))),
          A = q(all),
          igual = A.size === T.size && _toConsumableArray(T).every(function (z) {
            return A.has(z);
          });
        if (!igual && q(this.nue).size < T.size) return;
        var bajo = !c.bass || Math.min.apply(Math, _toConsumableArray(all)) % 12 === c.m[0] % 12,
          d = $('#pts', this.el).children[this.i];
        if (igual && bajo) {
          d.className = 'v';
          d.textContent = '✓';
          this.lat.clear();
          this.nue.clear();
          $$('.tc.on', this.pn).forEach(function (k) {
            k.classList.remove('on');
            k.classList.add('bien');
            setTimeout(function () {
              return k.classList.remove('bien');
            }, 380);
          });
          if (++this.i === this.x.c.length) this.acaba(true);
          return;
        }
        d.className = 'x';
        d.textContent = '✗';
        this.acaba(false, igual ? 'Las notas son correctas, pero el bajo no.' : "Tocaste ".concat(_toConsumableArray(all).sort(function (a, b) {
          return a - b;
        }).map(nomM).join(' – '), "."));
      }
    }, {
      key: "empieza",
      value: function empieza() {
        var _this3 = this;
        if (this.corre) return;
        var x = this.x,
          _x$time$split$map = x.time.split('/').map(Number),
          _x$time$split$map2 = _slicedToArray(_x$time$split$map, 2),
          a = _x$time$split$map2[0],
          b8 = _x$time$split$map2[1],
          comp = b8 === 8 && a % 3 === 0,
          un = comp ? 1.5 : 1,
          np = comp ? a / 3 : b8 === 8 ? a / 2 : a,
          cta = np === 2 ? 4 : np,
          b = 60 / x.bpm * un,
          tot = lenR(x.f) / un;
        this.gol = [];
        this.corre = true;
        this.listo = false;
        $('#pf', this.el).innerHTML = '<span>Escucha la cuenta y luego toca.</span>';
        this.pn.focus({
          preventScroll: true
        });
        $('#pul', this.el).innerHTML = '<span id="pc"></span>' + Array.from({
          length: Math.ceil(np)
        }, function () {
          return '<i></i>';
        }).join('');
        var ev = [];
        for (var k = 0; k < cta + Math.ceil(tot - .01); k++) ev.push({
          t: k * b,
          d: .05,
          click: (k < cta ? k : k - cta) % np === 0 ? 2 : 1
        });
        if (!this.res) rit({
          f: x.f,
          time: x.time,
          bpm: x.bpm,
          quiet: 1
        }).ev.forEach(function (e) {
          return ev.push(_objectSpread(_objectSpread({}, e), {}, {
            m: [],
            t: e.t + cta * b
          }));
        });
        play(ev, $('#pv', this.el));
        var lt = AC ? AC.outputLatency || AC.baseLatency || 0 : 0;
        this.t0 = performance.now() + (.06 + lt + cta * b) * 1000;
        this.tp = ev.filter(function (e) {
          return e.click;
        }).map(function (e, k) {
          return setTimeout(function () {
            if (!_this3.vivo) return;
            var l = $$('#pul i', _this3.el);
            l.forEach(function (z) {
              return z.classList.remove('on');
            });
            var j = (k < cta ? k : k - cta) % l.length;
            l[j].classList.add('on');
            $('#pc', _this3.el).textContent = k < cta ? k + 1 : '¡Toca!';
          }, (.06 + lt + e.t) * 1000);
        });
        this.tr = setTimeout(function () {
          return _this3.juzga();
        }, (.06 + lt + cta * b + tot * b + .28) * 1000);
      }
    }, {
      key: "juzga",
      value: function juzga() {
        var _this4 = this;
        this.corre = false;
        var b = 60 / this.x.bpm,
          T = onsets(this.x.f).map(function (p) {
            return p * b;
          }),
          G = this.gol.map(function (t) {
            return (t - _this4.t0) / 1000;
          }).filter(function (t) {
            return t > -.35;
          });
        var m = '',
          ok = false;
        if (G.length !== T.length) m = "Hab\xEDa que tocar ".concat(T.length, " veces y tocaste ").concat(G.length, ".");else {
          var d = G.map(function (g, i) {
              return g - T[i];
            }),
            md = Math.max(-.12, Math.min(.12, d.reduce(function (a, z) {
              return a + z;
            }, 0) / d.length)),
            gap = _callSpread(Math.min, Math, _toConsumableArray(T.slice(1).map(function (t, i) {
              return t - T[i];
            }))),
            tol = Math.min(.17, gap * .45),
            pe = d.map(function (z) {
              return z - md;
            }),
            i = pe.findIndex(function (z) {
              return Math.abs(z) > tol;
            });
          ok = i < 0;
          if (!ok) m = "El golpe ".concat(i + 1, " lleg\xF3 ").concat(pe[i] > 0 ? 'tarde' : 'antes de tiempo', ".");
        }
        $('#pul', this.el).innerHTML = this.res ? '' : '<button class="bt b nv" data-a="pini">Intentar otra vez</button>';
        this.acaba(ok, m);
      }
    }, {
      key: "acaba",
      value: function acaba(ok) {
        var _this5 = this;
        var m = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
        if (this.listo) return;
        this.listo = true;
        clearTimeout(this.tm);
        var x = this.x,
          sol = function sol() {
            if (!x.vr) {
              if (x.t === 'rit') return;
              if (x.t === 'seq') _this5.luz(x.m[0], 'bien', 1600);
              return;
            }
            var v = $('#pv', _this5.el),
              r = draw(x.vr);
            v.hidden = false;
            v.innerHTML = r.h;
            if (!ok) _this5.tr = setTimeout(function () {
              return _this5.vivo && play(r.ev, v);
            }, 900);
          };
        if (!ok || x.vr) sol();
        if (!ok && x.t === 'rit') this.tr = setTimeout(function () {
          return _this5.vivo && play(rit(x.v).ev, $('#pv', _this5.el));
        }, 900);
        var nm = !ok && x.t === 'seq' && x.m.length === 1 ? " Era ".concat(/\((ci)/.test(x.q) ? nomM(x.m[0]) : x.vr && x.vr.n.length === 1 ? lat(x.vr.n[0]) : nomM(x.m[0]), ".") : '';
        if (this.res) {
          $('#pf', this.el).innerHTML = '';
          this.res(ok, m + nm);
        } else {
          ok ? FX.ok() : FX.bad();
          $('#pf', this.el).innerHTML = "<span>".concat(ok ? '¡Muy bien! Prueba otro ejercicio o sigue adelante.' : m + nm, "</span>").concat(ok || x.t === 'rit' ? '' : '<button class="ch nv" data-a="prep">Reintentar</button>');
        }
      }
    }]);
  }();
  /* ---------- piano MIDI ---------- */
  var MA = null,
    midiE = '',
    ultima = '';
  var midiN = function midiN() {
      return MA ? _toConsumableArray(MA.inputs.values()).filter(function (i) {
        return i.state !== 'disconnected';
      }) : [];
    },
    bloqueo = function bloqueo() {
      var f = document.permissionsPolicy || document.featurePolicy;
      try {
        return !!f && !f.allowsFeature('midi');
      } catch (e) {
        return false;
      }
    };
  function msgMidi(e) {
    var _e$data = _slicedToArray(e.data, 3),
      s = _e$data[0],
      n = _e$data[1],
      v = _e$data[2],
      k = s & 0xf0;
    if (k === 0x90 && v > 0) notaOn(n, 'midi');else if (k === 0x80 || k === 0x90 && !v) prac && prac.off(n);
  }
  function notaOn(n, src) {
    ultima = nomM(n);
    var u = $('#ult');
    if (u) u.textContent = "Recib\xED: ".concat(ultima);
    if (prac) prac.on(n, src);else if (src === 'midi') tone(n, 0, .8, .2);
  }
  function enchufa() {
    midiN().forEach(function (i) {
      return i.onmidimessage = msgMidi;
    });
    var c = $('#cm');
    if (c) {
      c.classList.toggle('si', !!midiN().length);
      $('em', c).textContent = midiN().length ? 'Piano conectado' : 'Conectar piano';
    }
    if ($('#vmidi')) venMidi();
  }
  function pideMidi() {
    return _pideMidi.apply(this, arguments);
  }
  function _pideMidi() {
    _pideMidi = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var _t4;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            midiE = '';
            if (navigator.requestMIDIAccess) {
              _context4.n = 1;
              break;
            }
            midiE = 'nosop';
            _context4.n = 5;
            break;
          case 1:
            if (!bloqueo()) {
              _context4.n = 2;
              break;
            }
            midiE = 'bloq';
            _context4.n = 5;
            break;
          case 2:
            _context4.p = 2;
            _context4.n = 3;
            return navigator.requestMIDIAccess({
              sysex: false
            });
          case 3:
            MA = _context4.v;
            MA.onstatechange = enchufa;
            enchufa();
            _context4.n = 5;
            break;
          case 4:
            _context4.p = 4;
            _t4 = _context4.v;
            midiE = 'neg';
          case 5:
            venMidi();
          case 6:
            return _context4.a(2);
        }
      }, _callee4, null, [[2, 4]]);
    }));
    return _pideMidi.apply(this, arguments);
  }
  function venMidi() {
    var L = midiN(),
      solo = SOLO ? '' : ' Usa la versión descargable de Tutoriales en Chrome o Edge: ahí el piano MIDI funciona, y con «Llevar mi avance» (en Perfiles) trasladas tu progreso.';
    var m = L.length ? "<p><b>Conectado:</b> ".concat(L.map(function (i) {
      return esc(i.name || 'Piano MIDI');
    }).join(', '), "</p><p>Toca una tecla para probar. <b id=\"ult\">").concat(ultima ? 'Recibí: ' + ultima : '', "</b></p>") : midiE === 'nosop' ? "<p>Este navegador no admite pianos MIDI. Abre Tutoriales en <b>Chrome</b> o <b>Edge</b>, en un computador.</p>" : midiE === 'bloq' ? "<p>Esta p\xE1gina web no tiene permiso para usar dispositivos MIDI.".concat(solo, "</p>") : midiE === 'neg' ? "<p>El navegador no dio permiso para usar MIDI. Revisa el permiso \xABDispositivos MIDI\xBB junto a la direcci\xF3n de la p\xE1gina.".concat(solo, "</p>") : MA ? '<p>No veo ningún piano. Enchúfalo por USB y enciéndelo: aparecerá aquí solo.</p>' : '<p>Conecta tu controlador por USB, enciéndelo y toca «Buscar piano». El navegador te pedirá permiso.</p>';
    ventana("<h2 id=\"vmidi\">Tu piano</h2>".concat(m, "<p>Tambi\xE9n puedes practicar con el piano de la pantalla, o con el teclado del computador: <b>A S D F G H J K</b> son las blancas desde Do, y <b>W E T Y U</b> las negras.</p><div class=\"fila\">").concat(L.length ? '' : '<button class="bt nv" data-a="mbus">Buscar piano</button>', "<button class=\"bt ").concat(L.length ? '' : 'g', " nv\" data-a=\"cierra\" id=\"v0\">Listo</button></div>"), L.length ? '#v0' : '[data-a=mbus]');
  }
  try {
    if (navigator.requestMIDIAccess && !bloqueo() && navigator.permissions) navigator.permissions.query({
      name: 'midi'
    }).then(function (r) {
      if (r.state === 'granted') navigator.requestMIDIAccess().then(function (a) {
        MA = a;
        MA.onstatechange = enchufa;
        enchufa();
      }).catch(function () {});
    }).catch(function () {});
  } catch (e) {}

  /* ---------- ventanas ---------- */
  var antes = null;
  function ventana(h, foco) {
    if (!ven.innerHTML) antes = document.activeElement;
    ven.innerHTML = "<div class=\"vt\" role=\"dialog\" aria-modal=\"true\"><div class=\"pp\">".concat(h, "</div></div>");
    var f = foco && $(foco, ven);
    if (f) f.focus();
  }
  function cierra() {
    ven.innerHTML = '';
    if (antes && antes.isConnected) antes.focus({
      preventScroll: true
    });
    antes = null;
  }
  var codifica = function codifica(o) {
      return btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    },
    decod = function decod(s) {
      return JSON.parse(decodeURIComponent(escape(atob(s.replace(/\s/g, '')))));
    };
  function codigo() {
    var c = codifica(vivos().map(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        seen: {}
      });
    }));
    ventana("<h2>Llevar mi avance</h2><p>Copia este c\xF3digo y p\xE9galo en Tutoriales en otro lugar. Re\xFAne todos los perfiles.</p><textarea id=\"cod\" class=\"nv\" rows=\"3\" readonly>".concat(c, "</textarea><div class=\"fila\"><button class=\"bt nv\" data-a=\"copia\">Copiar c\xF3digo</button></div><p>\xBFTraes un c\xF3digo? P\xE9galo aqu\xED:</p><textarea id=\"cin\" class=\"nv\" rows=\"3\"></textarea><p id=\"cm2\" role=\"status\"></p><div class=\"fila\"><button class=\"bt nv\" data-a=\"trae\">Agregar avance</button><button class=\"bt g nv\" data-a=\"cierra\">Cerrar</button></div>"));
  }
  function trae() {
    var m = $('#cm2');
    try {
      var l = decod($('#cin').value);
      if (!Array.isArray(l) || !l.length) throw 0;
      var n = 0;
      l.forEach(function (p) {
        if (!/^p[a-z0-9]{4,20}$/.test(p.id)) return;
        var nums = function nums(o) {
          return Object.fromEntries(Object.entries(o || {}).filter(function (_ref7) {
            var _ref8 = _slicedToArray(_ref7, 2),
              k = _ref8[0],
              v = _ref8[1];
            return /^\d\.\d(\.\d)?$/.test(k) && v && +v.s >= 0;
          }).map(function (_ref9) {
            var _ref0 = _slicedToArray(_ref9, 2),
              k = _ref0[0],
              v = _ref0[1];
            return [k, {
              s: +v.s,
              t: +v.t || 0
            }];
          }));
        };
        var q = {
          id: p.id,
          n: String(p.n || 'Jugador').slice(0, 14),
          c: (+p.c || 0) % 4,
          start: p.start == null ? null : Math.max(0, Math.min(4, +p.start | 0)),
          done: nums(p.done),
          ex: nums(p.ex),
          seen: {},
          ep: +p.ep || 0,
          upd: +p.upd || 0
        };
        ST.p[q.id] = unir(ST.p[q.id], q);
        guardar(ST.p[q.id]);
        n++;
      });
      if (!n) throw 0;
      cierra();
      perfiles();
    } catch (e) {
      m.textContent = 'Ese código no se puede leer. Cópialo completo e inténtalo otra vez.';
    }
  }

  /* ---------- acciones ---------- */
  var AC_T = {
    atras: function atras() {
      return volver && volver();
    },
    teoria: perfiles,
    soy: function soy(v) {
      ST.cur = v;
      locales();
      P().start == null ? diagIntro() : _mapa();
    },
    nuevo: function nuevo(v) {
      return _nuevo(+v);
    },
    crear: function crear(v) {
      return _crear(+v);
    },
    cierra: cierra,
    diag: diagnostico,
    rediag: diagIntro,
    cero: function cero() {
      P().start = 0;
      guardar();
      _mapa(0);
    },
    mapa: function mapa() {
      return _mapa(R && R.U && R.t === 'lec' ? R.U.lv : undefined);
    },
    nivel: function nivel(v) {
      return _mapa(+v);
    },
    lec: function lec(v) {
      return lamina(buscaL(v), 0);
    },
    exa: function exa(v) {
      return examen(buscaU(v));
    },
    lsig: function lsig() {
      return lamina(LEC, lam + 1);
    },
    lant: function lant() {
      return lamina(LEC, lam - 1);
    },
    prueba: function prueba() {
      return _prueba(LEC);
    },
    oir: function oir() {
      calla();
      play(dib.ev, $('#dv'));
    },
    otro: probar,
    card: function card(v, el) {
      var d = el.closest('.cds'),
        all = vista === 'lec' ? LEC.s[lam][2] : R.qs[R.i].v,
        s = (Array.isArray(all) ? all[0] : all).it[v];
      var snd = s[2] && typeof s[2] !== 'number' ? s[2] : s[3];
      var ev = seqEv(snd).map(function (e) {
          return _objectSpread(_objectSpread({}, e), {}, {
            i: null
          });
        }),
        L = ev.reduce(function (a, e) {
          return Math.max(a, e.t + e.d);
        }, 0);
      play([].concat(_toConsumableArray(ev), [{
        t: 0,
        d: L,
        i: v,
        m: []
      }]), d);
    },
    voz: function voz() {
      _voz = !_voz;
      try {
        localStorage.setItem('tut-voz', _voz ? '1' : '0');
      } catch (e) {}
      lamina(LEC, lam);
    },
    preg: pregunta,
    resp: function resp(v) {
      return responde(+v);
    },
    nose: function nose() {
      return responde(-1);
    },
    psig: siguiente,
    son: function son() {
      return play(seqEv(R && vista === 'preg' ? R.qs[R.i].s : prac.x.s));
    },
    sale: function sale() {
      cierra();
      R.t === 'diag' ? P().start == null ? diagIntro() : _mapa() : _mapa(R.U.lv);
    },
    pini: function pini() {
      audioOn();
      prac.empieza();
    },
    psalto: function psalto() {
      return prac.acaba(false, '');
    },
    prep: function prep() {
      var x = prac.x;
      prac.fin();
      prac = new Practica($('#pz'), x, null);
      prac.pn.focus({
        preventScroll: true
      });
    },
    midi: venMidi,
    mbus: pideMidi,
    mudo: function mudo(v, el) {
      muted = !muted;
      if (muted) stopAll();
      try {
        localStorage.setItem('tut-mudo', muted ? '1' : '0');
      } catch (e) {}
      var b = $('[data-a=mudo]');
      if (b) b.innerHTML = ico(muted ? 'son+no' : 'son+si');
    },
    codigo: codigo,
    trae: trae,
    copia: function () {
      var _copia = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(v, el) {
        var _t3;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              _context3.p = 0;
              _context3.n = 1;
              return navigator.clipboard.writeText($('#cod').value);
            case 1:
              el.textContent = 'Copiado';
              _context3.n = 3;
              break;
            case 2:
              _context3.p = 2;
              _t3 = _context3.v;
              $('#cod').select();
              el.textContent = 'Selecciona y copia';
            case 3:
              return _context3.a(2);
          }
        }, _callee3, null, [[0, 2]]);
      }));
      function copia(_x, _x2) {
        return _copia.apply(this, arguments);
      }
      return copia;
    }(),
    borrarv: function borrarv() {
      return ventana("<h2>\xBFQu\xE9 perfil quieres borrar?</h2><p>Se borrar\xE1 tambi\xE9n su avance.</p><div class=\"fila\">".concat(vivos().map(function (p) {
        return "<button class=\"bt b nv\" style=\"background:#e3e8f5\" data-a=\"borra\" data-v=\"".concat(esc(p.id), "\">").concat(esc(p.n), "</button>");
      }).join(''), "</div><div class=\"fila\"><button class=\"bt nv\" data-a=\"cierra\" id=\"v0\">Cancelar</button></div>"), '#v0');
    },
    borra: function borra(v) {
      return ventana("<h2>\xBFBorrar a ".concat(esc(ST.p[v].n), "?</h2><p>No se puede deshacer.</p><div class=\"fila\"><button class=\"bt nv\" data-a=\"cierra\" id=\"v0\">Cancelar</button><button class=\"bt g nv\" data-a=\"borrasi\" data-v=\"").concat(esc(v), "\">Borrar</button></div>"), '#v0');
    },
    borrasi: function borrasi(v) {
      ST.p[v].del = true;
      guardar(ST.p[v]);
      if (ST.cur === v) ST.cur = null;
      cierra();
      perfiles();
    }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]');
    if (!b || b.disabled) return;
    audioOn();
    var f = AC_T[b.dataset.a];
    if (f) f(b.dataset.v, b);
  });

  /* ---------- navegación con flechas ---------- */
  function mover(d) {
    var raiz = ven.innerHTML ? ven : app,
      a = document.activeElement;
    if (a && a.id === 'pn' && (d === 'left' || d === 'right')) {
      prac.mueve(d === 'left' ? -1 : 1);
      return;
    }
    var els = $$('.nv,.pn', raiz).filter(function (e) {
      return !e.disabled && e.offsetParent !== null;
    });
    if (!els.length) return;
    if (!els.includes(a)) {
      els[0].focus();
      return;
    }
    var r = a.getBoundingClientRect(),
      v = d === 'up' || d === 'down',
      s = d === 'down' || d === 'right' ? 1 : -1;
    var best = null,
      bd = 1e9;
    var _iterator3 = _createForOfIteratorHelper(els),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var e = _step3.value;
        if (e === a) continue;
        var q = e.getBoundingClientRect(),
          pr = v ? s > 0 ? q.top - r.bottom : r.top - q.bottom : s > 0 ? q.left - r.right : r.left - q.right;
        if (pr < -6) continue;
        var se = v ? Math.max(0, q.left - r.right, r.left - q.right) + Math.abs((q.left + q.right - r.left - r.right) / 2) * .2 : Math.max(0, q.top - r.bottom, r.top - q.bottom) * 3 + Math.abs((q.top + q.bottom - r.top - r.bottom) / 2) * .3,
          z = Math.max(0, pr) + se * 1.5;
        if (z < bd) {
          bd = z;
          best = e;
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    if (best) {
      best.focus({
        preventScroll: true
      });
      best.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      });
      FX.move();
    } else if (v) scrollBy(0, s * 200);
  }
  function okBtn(rep) {
    audioOn();
    var a = document.activeElement;
    if (prac && prac.corre) {
      if (!rep) prac.on(67, 'ok');
      return;
    }
    if (a && a.id === 'pn') {
      if (!rep) {
        if (prac.x.t === 'rit') prac.on(67, 'ok');else prac.on(prac.cur, 'ok');
      }
      return;
    }
    if (!rep) {
      if (a && a !== document.body && a.click) a.click();else mover('down');
    }
  }
  function atrasBtn() {
    if (ven.innerHTML) cierra();else if (volver) volver();
  }
  var TK = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
      Left: 'left',
      Right: 'right',
      Up: 'up',
      Down: 'down',
      GamepadDPadUp: 'up',
      GamepadDPadDown: 'down',
      GamepadDPadLeft: 'left',
      GamepadDPadRight: 'right',
      Enter: 'ok',
      ' ': 'ok',
      Select: 'ok',
      Accept: 'ok',
      GamepadA: 'ok',
      Escape: 'back',
      GoBack: 'back',
      BrowserBack: 'back',
      GamepadB: 'back'
    },
    TN = {
      37: 'left',
      39: 'right',
      38: 'up',
      40: 'down',
      13: 'ok',
      27: 'back',
      461: 'back',
      10009: 'back',
      19: 'up',
      20: 'down',
      21: 'left',
      22: 'right',
      23: 'ok',
      66: 'ok',
      96: 'ok',
      97: 'back',
      99: 'ok',
      100: 'ok'
    };
  var PIA = {
    KeyA: 60,
    KeyW: 61,
    KeyS: 62,
    KeyE: 63,
    KeyD: 64,
    KeyF: 65,
    KeyT: 66,
    KeyG: 67,
    KeyY: 68,
    KeyH: 69,
    KeyU: 70,
    KeyJ: 71,
    KeyK: 72,
    KeyO: 73,
    KeyL: 74,
    KeyP: 75,
    Semicolon: 76
  };
  addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target.tagName,
      esc_ = /^(INPUT|TEXTAREA)$/.test(t) && !e.target.readOnly;
    if (prac && !ven.innerHTML && PIA[e.code] != null) {
      e.preventDefault();
      if (!e.repeat) {
        audioOn();
        notaOn(PIA[e.code], 'tecla');
      }
      return;
    }
    var k = TK[e.key] || (esc_ ? null : TN[e.keyCode]);
    if (esc_ && !(k === 'up' || k === 'down' || k === 'back' || e.key === 'Enter' && t === 'INPUT')) return;
    if (esc_ && e.key === 'Enter') {
      e.preventDefault();
      var c = $('[data-a=crear]', ven);
      if (c) c.click();
      return;
    }
    if (!k) {
      if (e.key === 'm' || e.key === 'M') AC_T.mudo();else if (e.key === 'f' || e.key === 'F') {
        try {
          document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(function () {});
        } catch (x) {}
      }
      return;
    }
    e.preventDefault();
    if (k === 'ok') okBtn(e.repeat);else if (k === 'back') atrasBtn();else mover(k);
  });
  addEventListener('keyup', function (e) {
    if (prac && PIA[e.code] != null) prac.off(PIA[e.code]);
  });
  /* gamepads: cruz o palanca para moverse, A para aceptar, B para volver */
  var gp = {},
    gt = 0;
  (function pads(ts) {
    var l = [];
    try {
      l = navigator.getGamepads ? navigator.getGamepads() : [];
    } catch (e) {}
    var s = {};
    var _loop2 = function _loop2() {
      var p = l[i];
      if (!p) return 1; // continue
      var b = function b(k) {
          return p.buttons[k] && p.buttons[k].pressed;
        },
        x = p.axes[0] || 0,
        y = p.axes[1] || 0;
      if (b(14) || x < -.6) s.left = 1;
      if (b(15) || x > .6) s.right = 1;
      if (b(12) || y < -.6) s.up = 1;
      if (b(13) || y > .6) s.down = 1;
      if (b(0) || b(2)) s.ok = 1;
      if (b(1) || b(8) || b(9)) s.back = 1;
    };
    for (var i = 0; i < l.length; i++) {
      if (_loop2()) continue;
    }
    for (var k in s) {
      if (!gp[k]) {
        gt = ts + 420;
        k === 'ok' ? okBtn() : k === 'back' ? atrasBtn() : mover(k);
      } else if (k !== 'ok' && k !== 'back' && ts > gt) {
        gt = ts + 130;
        mover(k);
      }
    }
    gp = s;
    requestAnimationFrame(pads);
  })(0);
  window.__TUT = {
    get R() {
      return R;
    },
    get prac() {
      return prac;
    },
    get ST() {
      return ST;
    },
    notaOn: notaOn,
    off: function off(n) {
      return prac && prac.off(n);
    }
  };
  inicio();
})();