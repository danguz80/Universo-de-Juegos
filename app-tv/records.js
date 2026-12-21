function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* Mejores puntajes del Universo de Juegos.
   Se guardan en la base de datos del artefacto (si está disponible) y,
   además, en este navegador como respaldo. */
(function () {
  var LS = 'universo-records-v1',
    TOP = 10,
    KEEP = 15;
  var local = {};
  try {
    local = JSON.parse(localStorage.getItem(LS) || '{}') || {};
  } catch (e) {
    local = {};
  }
  var remote = {};
  var dbp = null;
  var R = {
    status: 'cargando'
  };
  function getDb() {
    if (!dbp) {
      var c = window.claude;
      dbp = c && typeof c.use === 'function' ? Promise.race([Promise.resolve().then(function () {
        return c.use('db');
      }).catch(function () {
        return null;
      }), new Promise(function (r) {
        return setTimeout(function () {
          return r(null);
        }, 12000);
      })]) : Promise.resolve(null);
    }
    return dbp;
  }
  var clean = function clean(e) {
    return {
      name: String(e.name || 'Jugador').slice(0, 14),
      score: Math.max(0, Math.round(+e.score || 0)),
      ch: (+e.ch || 0) | 0,
      det: String(e.det || '').slice(0, 40),
      t: +e.t || 0
    };
  };
  var top = function top(a) {
    return a.slice().sort(function (x, y) {
      return y.score - x.score || x.t - y.t;
    }).slice(0, TOP);
  };
  function saveLocal() {
    try {
      localStorage.setItem(LS, JSON.stringify(local));
    } catch (e) {}
  }
  R.list = function (g) {
    return remote[g] || top(local[g] || []);
  };
  R.load = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(g) {
      var db, s, all, _iterator, _step, d, _t, _t2, _t3;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.n = 1;
            return getDb();
          case 1:
            db = _context.v;
            if (db) {
              _context.n = 2;
              break;
            }
            R.status = 'local';
            return _context.a(2);
          case 2:
            _context.p = 2;
            _context.n = 3;
            return db.collection('rec_' + g).orderBy('score', 'desc').limit(KEEP + 10).get();
          case 3:
            s = _context.v;
            all = s.docs.filter(function (d) {
              return d.exists;
            }).map(function (d) {
              return clean(d.data());
            });
            remote[g] = top(all);
            R.status = 'db';
            if (!(!s.metadata.fromCache && s.docs.length > KEEP)) {
              _context.n = 13;
              break;
            }
            _iterator = _createForOfIteratorHelper(s.docs.slice(KEEP));
            _context.p = 4;
            _iterator.s();
          case 5:
            if ((_step = _iterator.n()).done) {
              _context.n = 10;
              break;
            }
            d = _step.value;
            _context.p = 6;
            _context.n = 7;
            return db.collection('rec_' + g).doc(d.id).delete();
          case 7:
            _context.n = 9;
            break;
          case 8:
            _context.p = 8;
            _t = _context.v;
          case 9:
            _context.n = 5;
            break;
          case 10:
            _context.n = 12;
            break;
          case 11:
            _context.p = 11;
            _t2 = _context.v;
            _iterator.e(_t2);
          case 12:
            _context.p = 12;
            _iterator.f();
            return _context.f(12);
          case 13:
            _context.n = 15;
            break;
          case 14:
            _context.p = 14;
            _t3 = _context.v;
            if (!remote[g]) R.status = 'local';
          case 15:
            return _context.a(2);
        }
      }, _callee, null, [[6, 8], [4, 11, 12, 13], [2, 14]]);
    }));
    return function (_x) {
      return _ref.apply(this, arguments);
    };
  }();
  /* Agrega un puntaje. Devuelve el puesto (0 = primero) si entra al top, o -1. */
  R.add = function (g, entry) {
    var e = clean(entry);
    if (!e.t) e.t = Date.now();
    if (e.score <= 0) return -1;
    var cur = R.list(g),
      rank = cur.filter(function (x) {
        return x.score >= e.score;
      }).length;
    local[g] = top([].concat(_toConsumableArray(local[g] || []), [e]));
    saveLocal();
    if (remote[g]) remote[g] = top([].concat(_toConsumableArray(remote[g]), [e]));
    getDb().then(/*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(db) {
        var _t4;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (db) {
                _context2.n = 1;
                break;
              }
              return _context2.a(2);
            case 1:
              _context2.p = 1;
              _context2.n = 2;
              return db.collection('rec_' + g).add(e);
            case 2:
              _context2.n = 3;
              return R.load(g);
            case 3:
              _context2.n = 5;
              break;
            case 4:
              _context2.p = 4;
              _t4 = _context2.v;
            case 5:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 4]]);
      }));
      return function (_x2) {
        return _ref2.apply(this, arguments);
      };
    }());
    return rank < TOP ? rank : -1;
  };
  window.RECORDS = R;
})();