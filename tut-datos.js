function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
/* =========================================================
   TUTORIALES · contenido de Teoría musical
   Nivel → unidades → lecciones.
   Lección teórica:  { n, s:[[título, texto, dibujo]], g:[generadores de preguntas] }
   Lección práctica: { n, p:1, s:[…, [título, texto, null, ejercicio para probar]], g:[generadores de ejercicios] }
   ========================================================= */
var S_ = function S_(n) {
    var x = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return _objectSpread({
      k: 'staff',
      n: n,
      lab: true
    }, x);
  },
  K_ = function K_(n) {
    var x = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return _objectSpread({
      k: 'keys',
      n: n
    }, x);
  },
  R_ = function R_(f, time) {
    var x = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    return _objectSpread({
      k: 'rit',
      f: f,
      time: time
    }, x);
  },
  T_ = function T_(r, t) {
    return {
      k: 'steps',
      n: scale(r, t).concat(octv(r, 1))
    };
  };
var C_ = function C_() {
    for (var _len = arguments.length, it = new Array(_len), _key = 0; _key < _len; _key++) {
      it[_key] = arguments[_key];
    }
    return {
      k: 'cards',
      it: it
    };
  },
  AC_ = function AC_(cs, lab) {
    var x = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    return _objectSpread({
      k: 'staff',
      n: cs,
      lab: lab
    }, x);
  },
  cs_ = function cs_(r, q, i) {
    return cStr(chord(r, q, i));
  };
var _QG = QG,
  F = _QG.F,
  q = _objectWithoutProperties(_QG, ["F"]),
  L6 = ['4/4', '3/4', '2/4'];
var TEORIA = [/* ==================== APRENDIZ ==================== */
{
  n: 'Aprendiz',
  c: '#0f8f86',
  d: 'Primeros pasos: sonido, notas, pulso y pentagrama',
  u: [{
    n: 'El sonido y las notas',
    l: [{
      n: 'Las cualidades del sonido',
      s: [['¿Qué es el sonido?', 'Cuando algo vibra, mueve el aire y tu oído lo percibe como <b>sonido</b>. La música es el arte de ordenar sonidos y silencios.', {
        k: 'wave',
        it: [['Una nota de piano', 3, .8, 'A4:3']]
      }], ['Altura: grave o agudo', 'Si la vibración es <b>lenta</b>, el sonido es grave. Si es <b>rápida</b>, es agudo. Toca cada tarjeta para compararlos.', {
        k: 'wave',
        it: [['Grave', 1.5, .8, 'C2:2.5'], ['Medio', 3.5, .8, 'C4:2.5'], ['Agudo', 8, .8, 'C6:2.5']]
      }], ['Intensidad: suave o fuerte', 'Una vibración más <b>amplia</b> suena más fuerte. En las partituras, <b>p</b> (piano) es suave y <b>f</b> (forte) es fuerte.', {
        k: 'wave',
        it: [['Suave (p)', 3, .25, {
          s: 'G4:2',
          v: .04
        }], ['Fuerte (f)', 3, 1, {
          s: 'G4:2',
          v: .34
        }]]
      }], ['Timbre y duración', 'El <b>timbre</b> es el «color» que distingue una flauta de un violín aunque toquen la misma nota. La <b>duración</b> es cuánto tiempo suena.', {
        k: 'wave',
        it: [['Timbre redondo', 3, .8, {
          s: 'A4:2',
          w: 'sine',
          v: .2
        }], ['Timbre hueco', 3, .8, {
          s: 'A4:2',
          w: 'square',
          v: .06
        }, 'sq'], ['Timbre brillante', 3, .8, {
          s: 'A4:2',
          w: 'sawtooth',
          v: .07
        }, 'saw']]
      }]],
      g: [q.pitch(), q.pitch(), q.loud(), F(['¿Cómo se llama la cualidad que distingue un sonido grave de uno agudo?', 'Altura', 'Timbre', 'Intensidad', 'Duración'], ['¿Qué cualidad te permite distinguir una guitarra de una trompeta?', 'Timbre', 'Altura', 'Intensidad', 'Duración'], ['¿Qué cualidad cambia al subir el volumen?', 'Intensidad', 'Altura', 'Timbre', 'Duración'], ['Una vibración muy rápida produce un sonido…', 'Agudo', 'Grave', 'Suave', 'Largo'], ['En una partitura, ¿qué indica la letra p?', 'Tocar suave', 'Tocar fuerte', 'Tocar rápido', 'Hacer una pausa'], ['¿Qué indica la letra f?', 'Tocar fuerte', 'Tocar suave', 'Terminar', 'Tocar lento'], ['¿Qué produce todo sonido?', 'Una vibración', 'Un silencio', 'Una luz', 'Un compás'], ['¿Qué sonido es más grave?', 'Un trueno', 'Un silbato', 'Un pajarito', 'Una campanilla'], ['¿Cuánto tiempo suena una nota es su…', 'Duración', 'Altura', 'Timbre', 'Intensidad'], ['Una vibración más amplia suena…', 'Más fuerte', 'Más aguda', 'Más corta', 'Más grave'], ['¿Qué instrumento suele sonar más agudo?', 'Flauta', 'Contrabajo', 'Tuba', 'Bajo eléctrico'], ['¿Con qué se construye la música?', 'Sonidos y silencios', 'Solo sonidos fuertes', 'Solo palabras', 'Solo ritmos'])]
    }, {
      n: 'Las siete notas y el teclado',
      s: [['Siete nombres', 'Las notas naturales son <b>Do, Re, Mi, Fa, Sol, La, Si</b>. Al llegar a Si, vuelve a empezar en Do, más agudo.', K_(['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'])], ['Encuentra el Do', 'Las teclas negras están en grupos de <b>2</b> y de <b>3</b>. El Do es la blanca que está justo a la izquierda del grupo de 2.', K_(['C4', 'C5'], {
        to: 'B5'
      })], ['Encuentra el Fa', 'El Fa está justo a la izquierda del grupo de <b>3</b> negras. Con Do y Fa como faros, ubicas todas las demás.', K_(['F4', 'F5'], {
        to: 'B5'
      })], ['La octava', 'De un Do al siguiente Do hay una <b>octava</b>. Suenan muy parecidos: la misma nota, pero más aguda.', K_(['C4', 'C5'], {
        seq: 'C4 C5 C4+C5:2'
      })]],
      g: [q.key(), q.key(), q.orden(), F(['¿Cuántas notas naturales hay?', '7', '5', '8', '12'], ['¿Dónde está el Do en el teclado?', 'A la izquierda del grupo de 2 negras', 'A la izquierda del grupo de 3 negras', 'Entre las 2 negras', 'A la derecha del grupo de 3 negras'], ['¿Dónde está el Fa en el teclado?', 'A la izquierda del grupo de 3 negras', 'A la izquierda del grupo de 2 negras', 'Entre las 2 negras', 'A la derecha de Sol'], ['¿Cómo se llama la distancia de un Do al siguiente Do?', 'Octava', 'Quinta', 'Pulso', 'Compás'], ['¿Cómo se agrupan las teclas negras?', 'De 2 y de 3', 'De 4 y de 5', 'De 1 en 1', 'De 3 y de 4'], ['Hacia la derecha del piano, los sonidos son más…', 'Agudos', 'Graves', 'Fuertes', 'Largos'])]
    }, {
      n: 'El pentagrama y la clave de sol',
      s: [['Cinco líneas', 'El <b>pentagrama</b> tiene 5 líneas y 4 espacios, que se cuentan de abajo hacia arriba. Mientras más arriba está la nota, más aguda suena.', S_(['E4', 'G4', 'B4', 'D5', 'F5'], {
        lab: ['1ª', '2ª', '3ª', '4ª', '5ª']
      })], ['La clave de sol', 'La <b>clave de sol</b> se enrolla en la 2ª línea y avisa: «aquí está el Sol». Desde ahí se cuentan las demás.', S_(['G4'])], ['Notas en las líneas', 'De abajo hacia arriba: <b>Mi, Sol, Si, Re, Fa</b>.', S_(['E4', 'G4', 'B4', 'D5', 'F5'])], ['Notas en los espacios', 'De abajo hacia arriba: <b>Fa, La, Do, Mi</b>.', S_(['F4', 'A4', 'C5', 'E5'])], ['Líneas adicionales', 'Cuando una nota no cabe, se agrega una <b>línea adicional</b>. El Do central va en la primera línea adicional de abajo.', [S_(['C4', 'D4', 'E4', 'G5', 'A5']), K_(['C4'])]]],
      g: [q.read('g', 'C4', 'A5'), q.read3('g', 'C4', 'G5'), F(['¿Cuántas líneas tiene el pentagrama?', '5', '4', '6', '7'], ['¿Cuántos espacios tiene el pentagrama?', '4', '5', '3', '6'], ['¿En qué línea se ubica la clave de sol?', '2ª línea', '1ª línea', '3ª línea', '4ª línea'], ['¿Cómo se cuentan las líneas?', 'De abajo hacia arriba', 'De arriba hacia abajo', 'De izquierda a derecha', 'Desde el centro'], ['En clave de sol, las notas de los espacios son…', 'Fa La Do Mi', 'Mi Sol Si Re', 'Do Mi Sol Si', 'Sol Si Re Fa'], ['En clave de sol, las notas de las líneas son…', 'Mi Sol Si Re Fa', 'Fa La Do Mi Sol', 'Do Re Mi Fa Sol', 'Sol La Si Do Re'], ['¿Para qué sirven las líneas adicionales?', 'Para notas fuera del pentagrama', 'Para separar compases', 'Para tocar más fuerte', 'Para repetir'])]
    }, {
      n: 'Práctica: tus primeras notas',
      p: 1,
      s: [['Manos al piano', 'Pon el pulgar derecho en <b>Do</b> y un dedo en cada tecla blanca: Do, Re, Mi, Fa, Sol. Mantén la mano redonda y relajada.', K_(['C4', 'D4', 'E4', 'F4', 'G4'])], ['Prueba', 'Toca la nota que se pide. Sirve en cualquier octava.', null, PG.nota(0, 'n')], ['Lee y toca', 'Ahora mira el pentagrama, reconoce la nota y búscala en el piano.', null, PG.lee('g', 'C4', 'C5')]],
      g: [PG.nota(0, 'n'), PG.lee('g', 'C4', 'F5'), PG.lee('g', 'C4', 'C5', 3), PG.lee('g', 'C4', 'C5', 2)]
    }]
  }, {
    n: 'Pulso, figuras y compás',
    l: [{
      n: 'El pulso y las figuras',
      s: [['El pulso', 'El <b>pulso</b> es el latido parejo de la música. Es lo que marcas con el pie. Su velocidad se llama <b>tempo</b>.', R_('q q q q q q q q', '4/4', {
        bpm: 80
      })], ['Redonda, blanca y negra', 'La <b>redonda</b> dura 4 pulsos, la <b>blanca</b> 2 y la <b>negra</b> 1. Escucha cómo suenan sobre el pulso.', R_('w | h h | q q q q', '4/4', {
        lab: ['4', '2', '2', '1', '1', '1', '1']
      })], ['La corchea', 'La <b>corchea</b> dura medio pulso: caben dos en una negra. Cuando van juntas se unen con una barra.', R_('q e e q e e', '4/4', {
        lab: ['1', '½', '½', '1', '½', '½']
      })], ['Cada una es la mitad', 'Redonda → blanca → negra → corchea: cada figura dura la <b>mitad</b> de la anterior.', C_(['Redonda', '4 tiempos', 'G4:4'], ['Blanca', '2 tiempos', 'G4:2'], ['Negra', '1 tiempo', 'G4:1'], ['Corchea', '½ tiempo', 'G4:.5'])]],
      g: [q.figD(['w', 'h', 'q', 'e']), q.figE(['w', 'h', 'q', 'e']), q.figN(['w', 'h', 'q', 'e']), q.sum(['h', 'q', 'e e', 'w']), q.sum(['h', 'q', 'e e']), F(['¿Cómo se llama el latido parejo de la música?', 'Pulso', 'Timbre', 'Acorde', 'Escala'], ['¿Qué es el tempo?', 'La velocidad del pulso', 'El volumen', 'La nota más aguda', 'El número de compases'], ['¿Qué aparato marca el pulso?', 'Metrónomo', 'Afinador', 'Atril', 'Batuta'], ['¿Qué figura dura la mitad de una blanca?', 'Negra', 'Redonda', 'Corchea', 'Semicorchea'])]
    }, {
      n: 'Los silencios',
      s: [['El silencio también cuenta', 'Cada figura tiene su <b>silencio</b>, que dura lo mismo pero no suena. El pulso sigue por dentro.', R_('q rq q rq', '4/4')], ['Silencios de redonda y de blanca', 'El de <b>redonda</b> cuelga de la línea; el de <b>blanca</b> se apoya sobre ella, como un sombrero.', R_('rw | rh h', '4/4', {
        lab: ['4', '2', '2']
      })], ['Silencios de negra y de corchea', 'El de <b>negra</b> parece un rayo y dura 1. El de <b>corchea</b> parece un 7 y dura medio pulso.', R_('q rq re e q', '4/4', {
        lab: ['1', '1', '½', '½', '1']
      })]],
      g: [q.figN(['w', 'h', 'q', 'e']), q.figD(['w', 'h', 'q', 'e']), q.sum(['q', 'rq', 'h', 're e', 'rh']), q.sum(['q', 'rq', 'e re', 'h']), F(['¿Qué es un silencio en música?', 'Un tiempo medido sin sonido', 'Una nota muy suave', 'El final de la obra', 'Un error'], ['¿Qué silencio parece un sombrero apoyado en la línea?', 'El de blanca', 'El de redonda', 'El de negra', 'El de corchea'], ['¿Qué silencio cuelga de la línea?', 'El de redonda', 'El de blanca', 'El de negra', 'El de corchea'], ['Durante un silencio, el pulso…', 'Sigue igual', 'Se detiene', 'Va más rápido', 'Va más lento'], ['¿Cuántos silencios de negra equivalen a uno de blanca?', '2', '1', '3', '4'])]
    }, {
      n: 'El compás',
      s: [['Agrupar los pulsos', 'El <b>compás</b> agrupa los pulsos. El primero de cada grupo se siente más fuerte. Se separan con <b>barras</b>.', R_('q q q q | q q q q', '4/4')], ['Los dos números', 'El de <b>arriba</b> dice cuántos tiempos hay. El de <b>abajo</b>, qué figura vale un tiempo: 4 es la negra.', R_('q q q | h q', '3/4')], ['2/4, 3/4 y 4/4', '2/4 se siente como <b>marcha</b>, 3/4 como <b>vals</b> y 4/4 es el más común en la música popular.', C_(['2/4', 'Marcha', 'C5 G4 C5 G4 C5 G4'], ['3/4', 'Vals', 'C4 E4+G4 E4+G4 C4 E4+G4 E4+G4'], ['4/4', 'Canción', 'C4 E4+G4 G4 E4+G4 C4 E4+G4 G4 E4+G4'])], ['Todo debe calzar', 'Las figuras y silencios de cada compás suman <b>exactamente</b> los tiempos que indica el número de arriba.', R_('h q q | q rq h | w', '4/4')]],
      g: [q.falta(L6, ['q', 'h', 'e e', 'rq']), q.cual(L6, ['q', 'h', 'e e', 'rq']), q.falta(L6, ['q', 'e e']), F(['¿Qué indica el número de arriba del compás?', 'Cuántos tiempos tiene', 'Qué figura vale un tiempo', 'La velocidad', 'El volumen'], ['En 4/4, ¿qué figura vale un tiempo?', 'La negra', 'La blanca', 'La corchea', 'La redonda'], ['¿En qué compás se escribe un vals?', '3/4', '4/4', '2/4', '5/4'], ['¿Qué separa un compás de otro?', 'La barra de compás', 'La clave', 'El silencio', 'La ligadura'], ['¿Qué tiempo se siente más fuerte?', 'El primero', 'El segundo', 'El último', 'Ninguno'], ['¿Qué significa la doble barra final?', 'Termina la obra', 'Se repite todo', 'Va más rápido', 'Cambia la clave'], ['¿Cuántas negras caben en un compás de 3/4?', '3', '4', '2', '6'])]
    }, {
      n: 'Práctica: toca el ritmo',
      p: 1,
      s: [['Cuenta y toca', 'Escucharás 4 golpes de preparación. Después toca una tecla <b>al inicio</b> de cada figura, siguiendo el pulso. En los silencios no se toca.', R_('q q h | q rq q q', '4/4', {
        bpm: 76
      })], ['Prueba', 'Usa cualquier tecla del piano, la barra espaciadora u OK.', null, PG.rit(['4/4'], ['q', 'h', 'q'])], ['Con corcheas', 'Dos corcheas caben en un pulso: cuenta «1 y 2 y 3 y 4 y».', null, PG.rit(['4/4'], ['q', 'e e', 'h'])]],
      g: [PG.rit(L6, ['q', 'h', 'e e']), PG.rit(['4/4', '3/4'], ['q', 'e e', 'rq', 'h']), PG.rit(['4/4', '3/4'], ['q', 'h', 'q'], 2)]
    }]
  }, {
    n: 'Cifrado, alteraciones y clave de fa',
    l: [{
      n: 'El cifrado americano',
      s: [['Notas con letras', 'En muchos cancioneros las notas se escriben con letras: <b>La = A, Si = B, Do = C, Re = D, Mi = E, Fa = F, Sol = G</b>.', S_(['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'], {
        lab: ['A', 'B', 'C', 'D', 'E', 'F', 'G']
      })], ['El truco', 'El abecedario empieza en <b>La = A</b>. Cuenta desde ahí: La, Si, Do, Re, Mi, Fa, Sol.', K_(['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'], {
        from: 'A4',
        to: 'A5',
        lab: 'usa'
      })], ['Úsalo en canciones', 'Cuando sobre la letra de una canción ves <b>C</b>, <b>G</b> o <b>F</b>, te piden acordes de Do, Sol y Fa.', C_(['C', 'Do', cs_('C4', 'M') + ':2'], ['F', 'Fa', cs_('C4', 'M').replace('E4+G4', 'F4+A4') + ':2'], ['G', 'Sol', 'B3+D4+G4:2'], ['C', 'Do', cs_('C4', 'M') + ':2'])]],
      g: [q.cif(), q.cif3(), F(['¿Qué nota corresponde a la letra A?', 'La', 'Do', 'Si', 'Mi'], ['¿Cómo se escribe Do Mi Sol en cifrado?', 'C E G', 'D F A', 'C D E', 'A C E'], ['¿Cómo se escribe Sol Si Re en cifrado?', 'G B D', 'F A C', 'E G B', 'G A D'], ['¿Cómo se escribe Fa La Do en cifrado?', 'F A C', 'E G B', 'F G A', 'G B D'], ['Las letras D F A corresponden a…', 'Re Fa La', 'Do Mi Sol', 'Re Mi Fa', 'Mi Sol Si'], ['Las letras E G B corresponden a…', 'Mi Sol Si', 'Re Fa La', 'Fa La Do', 'Mi Fa Sol'], ['¿Qué letra viene después de G?', 'A', 'H', 'B', 'F'], ['Las letras A B C corresponden a…', 'La Si Do', 'Do Re Mi', 'Sol La Si', 'Si Do Re'], ['¿Cuántas letras se usan para las notas naturales?', '7', '8', '12', '5'])]
    }, {
      n: 'Tonos, semitonos y alteraciones',
      s: [['El semitono', 'Es la distancia <b>más corta</b> del piano: de una tecla a la de al lado, sea blanca o negra.', K_(['E4', 'F4'])], ['El tono', 'Un <b>tono</b> son dos semitonos. Entre Do y Re hay una negra al medio: es un tono. Entre Mi–Fa y Si–Do no hay: son semitonos.', T_('C4', 'mayor')], ['Sostenido ♯ y bemol ♭', 'El <b>sostenido</b> sube un semitono. El <b>bemol</b> lo baja. El <b>becuadro</b> ♮ anula la alteración.', S_(['F4', 'F#4', 'B4', 'Bb4'])], ['Una tecla, dos nombres', 'Do♯ y Re♭ son la misma tecla. Se llaman notas <b>enarmónicas</b>.', [S_(['C#4', 'Db4']), K_(['C#4'], {
        lab: false
      })]]],
      g: [q.semi(), q.enh(), q.key(1), q.read('g', 'E4', 'F5', .9), F(['¿Qué hace un sostenido?', 'Sube un semitono', 'Baja un semitono', 'Sube un tono', 'Alarga la nota'], ['¿Qué hace un bemol?', 'Baja un semitono', 'Sube un semitono', 'Baja un tono', 'Repite la nota'], ['¿Qué hace un becuadro?', 'Anula la alteración', 'Sube un tono', 'Baja un tono', 'Alarga la nota'], ['¿Cuántos semitonos tiene un tono?', '2', '1', '3', '4'], ['¿Entre qué notas naturales hay un semitono?', 'Mi–Fa y Si–Do', 'Do–Re y Fa–Sol', 'Re–Mi y La–Si', 'Sol–La y Do–Re'], ['Dos nombres para la misma tecla son notas…', 'Enarmónicas', 'Relativas', 'Paralelas', 'Dominantes'], ['¿Cuántos semitonos hay en una octava?', '12', '7', '8', '10'])]
    }, {
      n: 'La clave de fa',
      s: [['Para los sonidos graves', 'La <b>clave de fa</b> se usa para la mano izquierda, el bajo y el chelo. Sus dos puntos rodean la 4ª línea: ahí está el <b>Fa</b>.', S_(['F3'], {
        clef: 'f'
      })], ['Líneas', 'De abajo hacia arriba: <b>Sol, Si, Re, Fa, La</b>.', S_(['G2', 'B2', 'D3', 'F3', 'A3'], {
        clef: 'f'
      })], ['Espacios', 'De abajo hacia arriba: <b>La, Do, Mi, Sol</b>.', S_(['A2', 'C3', 'E3', 'G3'], {
        clef: 'f'
      })], ['El Do central une las claves', 'En clave de fa va <b>arriba</b>, en una línea adicional. En clave de sol va <b>abajo</b>. Es la misma tecla.', [S_(['C4'], {
        clef: 'f'
      }), S_(['C4'])]]],
      g: [q.read('f', 'E2', 'C4'), q.read3('f', 'F2', 'B3'), F(['¿En qué línea se ubica la clave de fa?', '4ª línea', '2ª línea', '3ª línea', '1ª línea'], ['¿Qué instrumento usa clave de fa?', 'Contrabajo', 'Flauta', 'Violín', 'Trompeta'], ['En el piano, ¿qué mano suele leer clave de fa?', 'La izquierda', 'La derecha', 'Ninguna', 'Solo el pulgar'], ['En clave de fa, las notas de los espacios son…', 'La Do Mi Sol', 'Fa La Do Mi', 'Sol Si Re Fa', 'Do Mi Sol Si'], ['En clave de fa, las notas de las líneas son…', 'Sol Si Re Fa La', 'Mi Sol Si Re Fa', 'La Do Mi Sol Si', 'Fa La Do Mi Sol'])]
    }, {
      n: 'Práctica: alteraciones y dos claves',
      p: 1,
      s: [['Las teclas negras', 'Fa♯ está justo a la derecha de Fa. Si♭ está justo a la izquierda de Si.', K_(['F#4', 'Bb4'])], ['Prueba con alteraciones', 'Sostenido: a la derecha. Bemol: a la izquierda.', null, PG.nota(1, 'n')], ['Prueba en clave de fa', 'Recuerda: los dos puntos marcan el Fa.', null, PG.lee('f', 'G2', 'A3')]],
      g: [PG.nota(.8), PG.nota(.5, 'c'), PG.lee('f', 'E2', 'C4'), PG.lee('f', 'G2', 'C4', 2), PG.lee('g', 'C4', 'F5', 2, .7)]
    }]
  }]
}, /* ==================== NOVATO ==================== */
{
  n: 'Novato',
  c: '#2a6fd6',
  d: 'Ritmo con más detalle, intervalos, escala mayor y primeros acordes',
  u: [{
    n: 'Ritmo con más detalle',
    l: [{
      n: 'Puntillo y ligadura',
      s: [['El puntillo', 'Un punto al lado de la figura le suma <b>la mitad</b> de su valor. Blanca con puntillo: 2 + 1 = <b>3</b>.', R_('h. q', '4/4', {
        lab: ['3', '1']
      })], ['Negra con puntillo', 'Dura 1½. Casi siempre la completa una <b>corchea</b>: «laaar-go».', R_('q. e q. e', '4/4', {
        lab: ['1½', '½', '1½', '½']
      })], ['La ligadura', 'La <b>ligadura de prolongación</b> une dos notas iguales: se toca la primera y se mantiene durante la segunda.', R_('q q h~ | h q q', '4/4')], ['¿Cuál uso?', 'El puntillo alarga dentro del compás. La ligadura permite además <b>cruzar la barra</b>. Una curva entre notas distintas (ligado) solo pide tocarlas unidas.', R_('h. q~ | q q h', '4/4')]],
      g: [q.figD(['w', 'h', 'q', 'e'], 1), q.sum(['h.', 'q', 'q. e', 'h', 'q.']), q.falta(L6, ['q. e', 'q', 'h.', 'h', 'e e']), q.sum(['q.', 'e', 'h.', 'q']), F(['¿Cuánto agrega el puntillo?', 'La mitad del valor', 'El doble', 'Un tiempo siempre', 'Un cuarto del valor'], ['¿Qué hace la ligadura de prolongación?', 'Une la duración de dos notas iguales', 'Sube la nota', 'Repite el compás', 'Acorta la nota'], ['¿Qué permite la ligadura que el puntillo no?', 'Cruzar la barra de compás', 'Tocar más fuerte', 'Cambiar de clave', 'Bajar la nota'], ['¿Qué figura completa a una negra con puntillo para llegar a 2 tiempos?', 'Una corchea', 'Una negra', 'Una blanca', 'Una semicorchea'], ['Una redonda con puntillo dura…', '6 tiempos', '5 tiempos', '4½ tiempos', '8 tiempos'])]
    }, {
      n: 'Semicorcheas y subdivisión',
      s: [['La semicorchea', 'Dura <b>un cuarto</b> de pulso: caben cuatro en una negra. Se cuenta «1-e-y-a».', R_('q s s s s q s s s s', '4/4', {
        bpm: 66
      })], ['Combinaciones', 'Corchea + dos semicorcheas, o al revés. Siempre completan un pulso.', R_('e s s s s e q q', '4/4', {
        bpm: 66
      })], ['El saltillo', 'Corchea con puntillo + semicorchea: ritmo de <b>marcha</b> o de himno.', R_('e. s e. s h', '4/4', {
        bpm: 66
      })], ['Subdividir', 'Subdividir es sentir por dentro las partes del pulso. Es el secreto para tocar <b>a tiempo</b>.', C_(['Negras', '1 por pulso', 'G4 G4 G4 G4'], ['Corcheas', '2 por pulso', 'G4:.5 G4:.5 G4:.5 G4:.5 G4:.5 G4:.5 G4:.5 G4:.5'], ['Semicorcheas', '4 por pulso', 'G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25 G4:.25'])]],
      g: [q.figE(['w', 'h', 'q', 'e', 's']), q.figD(['h', 'q', 'e', 's'], 1), q.sum(['s s s s', 'e s s', 'q', 'e. s', 's s e', 'h', 'e']), q.cual(L6, ['s s s s', 'e s s', 'q', 'e. s', 's s e', 'e e']), F(['¿Cuántas semicorcheas caben en una negra?', '4', '2', '3', '8'], ['¿Qué figura completa a una corchea con puntillo para formar un pulso?', 'Una semicorchea', 'Una corchea', 'Una negra', 'Dos corcheas'], ['¿Cuántas barras unen a las semicorcheas?', '2', '1', '3', '0'], ['¿Qué es subdividir?', 'Sentir las partes del pulso', 'Tocar más rápido', 'Cortar la canción', 'Cambiar el compás'])]
    }, {
      n: 'Compases simples y compuestos',
      s: [['Dividir en dos o en tres', 'En los compases <b>simples</b> el pulso se divide en 2. En los <b>compuestos</b>, en 3.', C_(['Simple', '1 y 2 y', 'C5:.5 G4:.5 C5:.5 G4:.5 C5:.5 G4:.5 C5:.5 G4:.5'], ['Compuesto', '1-la-li 2-la-li', 'C5:.4 G4:.4 G4:.4 C5:.4 G4:.4 G4:.4 C5:.4 G4:.4 G4:.4 C5:.4 G4:.4 G4:.4'])], ['El 6/8', 'Tiene 6 corcheas agrupadas de a 3: son <b>2 pulsos</b>, y cada uno vale una negra con puntillo.', R_('e e e e e e | q. q.', '6/8', {
        bpm: 100
      })], ['Ritmos típicos', 'Negra + corchea da el balanceo de muchas baladas y de la <b>cueca y la tonada</b>.', R_('q e q e | q e q.', '6/8', {
        bpm: 100
      })], ['Reconócelos', 'Si el número de arriba es <b>6, 9 o 12</b>, es compuesto: divide por 3 y tendrás los pulsos.', C_(['6/8', '2 pulsos'], ['9/8', '3 pulsos'], ['12/8', '4 pulsos'], ['3/4', '3 pulsos (simple)'])]],
      g: [q.falta(['6/8'], ['q e', 'e e e', 'q.', 'e', 'q']), q.cual(['6/8', '9/8', '12/8', '2/4'], ['q e', 'e e e', 'q.']), q.cual(['9/8', '6/8', '12/8'], ['q.', 'q e', 'e e e', 'h.']), F(['¿Cuántos pulsos tiene el 6/8?', '2', '6', '3', '4'], ['¿Qué figura vale un pulso en 6/8?', 'Negra con puntillo', 'Negra', 'Corchea', 'Blanca'], ['¿Cuál es un compás compuesto?', '12/8', '4/4', '3/4', '2/4'], ['¿Cuál es un compás simple?', '3/4', '6/8', '9/8', '12/8'], ['En un compás compuesto, el pulso se divide en…', '3 partes', '2 partes', '4 partes', '5 partes'], ['¿Cuántos pulsos tiene el 12/8?', '4', '12', '3', '6'], ['¿Cuántos pulsos tiene el 9/8?', '3', '9', '2', '4'], ['3/4 y 6/8 tienen la misma cantidad de corcheas. ¿Qué cambia?', 'Cómo se agrupan', 'El volumen', 'La clave', 'Nada'])]
    }, {
      n: 'Práctica: ritmos con puntillo y 6/8',
      p: 1,
      s: [['Siente la subdivisión', 'En la negra con puntillo, cuenta «1 y 2 <b>y</b>»: la corchea cae en la última «y».', R_('q. e q q', '4/4', {
        bpm: 72
      })], ['Prueba con puntillo', 'Escucha la preparación y toca.', null, PG.rit(['4/4'], ['q. e', 'q', 'h'], 1, 72)], ['Prueba en 6/8', 'Dos pulsos por compás, cada uno con tres corcheas.', null, PG.rit(['6/8'], ['q e', 'e e e', 'q.'], 2, 72)]],
      g: [PG.rit(['4/4', '3/4', '2/4'], ['q. e', 'q', 'e e', 'h'], 1, 72), PG.rit(['6/8'], ['q e', 'e e e', 'q.'], 2, 72), PG.rit(['4/4', '2/4'], ['q', 'e s s', 's s e', 'e e'], 1, 60)]
    }]
  }, {
    n: 'Intervalos y escala mayor',
    l: [{
      n: 'Intervalos: contar las notas',
      s: [['¿Qué es un intervalo?', 'Es la <b>distancia</b> entre dos notas. Se cuenta incluyendo la primera y la última: de Do a Mi es una <b>3ª</b> (Do, Re, Mi).', S_(['C4', 'E4'])], ['De la 2ª a la 8ª', 'Cada intervalo tiene su personalidad. Tócalos y compáralos.', C_(['2ª', 'Do–Re', 'C4 D4 C4+D4:2'], ['3ª', 'Do–Mi', 'C4 E4 C4+E4:2'], ['4ª', 'Do–Fa', 'C4 F4 C4+F4:2'], ['5ª', 'Do–Sol', 'C4 G4 C4+G4:2'], ['6ª', 'Do–La', 'C4 A4 C4+A4:2'], ['7ª', 'Do–Si', 'C4 B4 C4+B4:2'], ['8ª', 'Do–Do', 'C4 C5 C4+C5:2'])], ['Melódico y armónico', '<b>Melódico</b>: una nota después de la otra. <b>Armónico</b>: las dos al mismo tiempo.', C_(['Melódico', 'Do, luego Sol', 'C4:1.5 G4:2'], ['Armónico', 'Do y Sol juntos', 'C4+G4:3'])], ['Truco visual', 'En el pentagrama, 3ª, 5ª y 7ª van de línea a línea o de espacio a espacio. 2ª, 4ª, 6ª y 8ª <b>cambian</b> de línea a espacio.', S_(['E4', 'G4', 'B4', 'D5'], {
        lab: ['Mi', '3ª', '5ª', '7ª']
      })]],
      g: [q.ivN(), q.ivN(), q.ivN(), F(['¿Qué es un intervalo?', 'La distancia entre dos notas', 'Una pausa larga', 'Tres notas juntas', 'Un tipo de compás'], ['Dos notas tocadas a la vez forman un intervalo…', 'Armónico', 'Melódico', 'Rítmico', 'Silencioso'], ['Una nota después de otra forman un intervalo…', 'Melódico', 'Armónico', 'Doble', 'Compuesto'], ['Al contar un intervalo, la primera nota…', 'Se incluye', 'No se incluye', 'Vale cero', 'Vale medio'], ['¿Qué intervalo va siempre de línea a línea vecina?', '3ª', '2ª', '4ª', '6ª'], ['De una línea al espacio de al lado hay una…', '2ª', '3ª', '4ª', '5ª'])]
    }, {
      n: 'Intervalos: mayores, menores y justos',
      s: [['No todas las terceras son iguales', 'Do–Mi tiene 4 semitonos: 3ª <b>mayor</b>. Re–Fa tiene 3: 3ª <b>menor</b>.', C_(['3ª mayor', '4 semitonos', 'C4 E4 C4+E4:2'], ['3ª menor', '3 semitonos', 'D4 F4 D4+F4:2'])], ['Dos familias', '4ª, 5ª y 8ª son <b>justas</b>. 2ª, 3ª, 6ª y 7ª pueden ser <b>mayores o menores</b>.', C_(['4ª justa', '5 semitonos', 'C4 F4 C4+F4:2'], ['5ª justa', '7 semitonos', 'C4 G4 C4+G4:2'], ['6ª mayor', '9 semitonos', 'C4 A4 C4+A4:2'], ['7ª menor', '10 semitonos', 'C4 Bb4 C4+Bb4:2'])], ['Contar semitonos', '2ª menor 1 · 2ª mayor 2 · 3ª menor 3 · 3ª mayor 4 · 4ª justa 5 · 5ª justa 7 · 6ª menor 8 · 6ª mayor 9 · 7ª menor 10 · 7ª mayor 11 · 8ª 12.', K_(['C4', 'E4', 'G4', 'C5'])], ['El oído', 'Las consonancias (3ª, 5ª, 6ª, 8ª) suenan <b>estables</b>. Las disonancias (2ª, 7ª) piden <b>moverse</b>.', C_(['Estable', '5ª justa', 'C4+G4:3'], ['Tensa', '2ª menor', 'E4+F4:3'])]],
      g: [q.ivQ(IV_BAS), q.ivUp(IV_BAS), q.ivS(IV_BAS), q.ivEar(['3ª mayor', '5ª justa', '8ª justa', '2ª mayor']), F(['¿Qué intervalos son justos?', '4ª, 5ª y 8ª', '2ª, 3ª y 6ª', '3ª, 6ª y 7ª', '2ª y 7ª'], ['Un intervalo menor, comparado con el mayor, tiene…', 'Un semitono menos', 'Un tono menos', 'Un semitono más', 'Lo mismo'], ['¿Qué intervalo suena más tenso?', '2ª menor', '5ª justa', '8ª justa', '3ª mayor'])]
    }, {
      n: 'La escala mayor',
      s: [['La fórmula', 'Toda escala mayor sigue el patrón <b>T–T–S–T–T–T–S</b>. Desde Do salen solo teclas blancas.', T_('C4', 'mayor')], ['Desde Sol', 'Para respetar la fórmula, el 7º grado debe ser <b>Fa♯</b>.', T_('G4', 'mayor')], ['Desde Fa', 'Aquí el 4º grado debe ser <b>Si♭</b>.', T_('F4', 'mayor')], ['Los grados', 'Cada nota tiene un número romano y un nombre: I <b>tónica</b>, II supertónica, III mediante, IV <b>subdominante</b>, V <b>dominante</b>, VI superdominante, VII <b>sensible</b>.', S_(scale('C4').concat(N('C5')), {
        lab: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'I']
      })]],
      g: [q.scMiss(['mayor'], KM.slice(0, 9)), q.grN(KM5), q.scMiss(['mayor'], KM5), F(['¿Cuál es la fórmula de la escala mayor?', 'T T S T T T S', 'T S T T S T T', 'T T T S T T S', 'S T T T S T T'], ['¿Entre qué grados hay semitono en la escala mayor?', 'III–IV y VII–I', 'II–III y V–VI', 'I–II y IV–V', 'III–IV y VI–VII'], ['¿Cómo se llama el grado I?', 'Tónica', 'Dominante', 'Sensible', 'Mediante'], ['¿Cómo se llama el grado V?', 'Dominante', 'Tónica', 'Subdominante', 'Sensible'], ['¿Qué grado está a un semitono de la tónica?', 'Sensible', 'Dominante', 'Mediante', 'Supertónica'])]
    }, {
      n: 'Práctica: intervalos y escalas mayores',
      p: 1,
      s: [['Digitación', 'Do mayor, mano derecha: 1-2-3, pasa el pulgar por debajo y sigue <b>1-2-3-4-5</b>. Primero lento y parejo.', K_(scale('C4').concat(N('C5')))], ['Prueba una escala', 'Toca las notas en orden. Se corrige al primer error.', null, PG.esc(['mayor'], ['C', 'G', 'F'])], ['Prueba un intervalo', 'Toca la nota base y luego la otra, hacia arriba.', null, PG.iv(['3ª mayor', '5ª justa', '4ª justa'])]],
      g: [PG.esc(['mayor'], ['C', 'G', 'D', 'F', 'Bb', 'A', 'E']), PG.iv(IV_BAS), PG.iv(['3ª mayor', '3ª menor', '5ª justa', '4ª justa']), PG.oido(['3ª mayor', '5ª justa', '4ª justa', '2ª mayor', '8ª justa'])]
    }]
  }, {
    n: 'Tonalidad y acordes básicos',
    l: [{
      n: 'Armaduras y círculo de quintas',
      s: [['La armadura', 'En vez de escribir cada ♯ o ♭, se anotan al comienzo del pentagrama. Eso es la <b>armadura</b> y vale para toda la obra.', {
        k: 'staff',
        key: 2,
        hk: 1,
        n: ['D4', 'E4', 'F4', 'G4', 'A4'],
        lab: ['Re', 'Mi', 'Fa♯', 'Sol', 'La'],
        seq: 'D4 E4 F#4 G4 A4'
      }], ['El círculo de quintas', 'Al subir de <b>quinta en quinta</b> desde Do se agrega un sostenido: Sol 1, Re 2, La 3, Mi 4…', {
        k: 'circ',
        hi: ['C', 'G', 'D', 'A', 'E']
      }], ['Hacia los bemoles', 'En el otro sentido se agrega un bemol: Fa 1, Si♭ 2, Mi♭ 3, La♭ 4…', {
        k: 'circ',
        hi: ['C', 'F', 'Bb', 'Eb', 'Ab']
      }], ['El orden', 'Sostenidos: <b>Fa Do Sol Re La Mi Si</b>. Bemoles, al revés: <b>Si Mi La Re Sol Do Fa</b>.', [{
        k: 'staff',
        key: 7,
        n: []
      }, {
        k: 'staff',
        key: -7,
        n: []
      }]], ['Trucos rápidos', 'Con ♯: la tónica está un semitono <b>sobre</b> el último sostenido. Con ♭: es el <b>penúltimo</b> bemol.', {
        k: 'staff',
        key: 3,
        hk: 1,
        n: ['A4'],
        lab: ['La mayor'],
        seq: cs_('A4', 'M') + ':3'
      }]],
      g: [q.ks(0), q.ks(0), F(['¿Qué tonalidad mayor no tiene alteraciones?', 'Do mayor', 'Sol mayor', 'Fa mayor', 'La mayor'], ['¿Cuál es el primer sostenido de la armadura?', 'Fa♯', 'Do♯', 'Sol♯', 'Si♯'], ['¿Cuál es el primer bemol de la armadura?', 'Si♭', 'Mi♭', 'Fa♭', 'La♭'], ['¿Qué intervalo separa a los vecinos del círculo?', '5ª justa', '3ª mayor', '4ª aumentada', '2ª mayor'], ['El orden de los sostenidos empieza…', 'Fa Do Sol', 'Si Mi La', 'Do Re Mi', 'Sol Re La'], ['El orden de los bemoles empieza…', 'Si Mi La', 'Fa Do Sol', 'Re Sol Do', 'La Re Sol'], ['Si el último sostenido es Do♯, la tonalidad mayor es…', 'Re', 'Do', 'Si', 'Sol'])]
    }, {
      n: 'Tríadas mayores y menores',
      s: [['Apilar terceras', 'Un acorde de tres notas es una <b>tríada</b>: fundamental, 3ª y 5ª.', S_(['C4', 'E4', 'G4', ['C4', 'E4', 'G4']], {
        lab: ['Fund.', '3ª', '5ª', 'Do']
      })], ['Mayor', '3ª <b>mayor</b> + 5ª justa (4 y 7 semitonos). Suena luminoso.', K_(chord('C4', 'M'), {
        together: 1
      })], ['Menor', '3ª <b>menor</b> + 5ª justa (3 y 7 semitonos). Suena más íntimo. Solo cambia la nota del medio.', K_(chord('C4', 'm'), {
        together: 1
      })], ['Compáralos', 'En cifrado, el mayor es solo la letra (<b>C</b>) y el menor lleva una m (<b>Cm</b>).', C_(['C', 'Do mayor', cs_('C4', 'M') + ':2.5'], ['Cm', 'Do menor', cs_('C4', 'm') + ':2.5'], ['A', 'La mayor', cs_('A3', 'M') + ':2.5'], ['Am', 'La menor', cs_('A3', 'm') + ':2.5'])]],
      g: [q.chN(['M', 'm']), q.chId(['M', 'm']), q.chSy(['M', 'm']), q.chEar(['M', 'm']), F(['¿Cuántas notas tiene una tríada?', '3', '2', '4', '5'], ['¿Qué nota distingue un acorde mayor de uno menor?', 'La tercera', 'La quinta', 'La fundamental', 'La octava'], ['¿Cuántos semitonos hay de la fundamental a la 3ª en un acorde menor?', '3', '4', '5', '7'], ['¿Qué intervalo hay de la fundamental a la 5ª en ambos?', '5ª justa', '5ª disminuida', '4ª justa', '6ª menor'])]
    }, {
      n: 'Los acordes I, IV y V',
      s: [['Tres acordes, miles de canciones', 'En toda tonalidad mayor, los acordes de los grados <b>I, IV y V</b> son mayores y contienen las 7 notas de la escala.', AC_([deg('C', 0).ns, deg('C', 3).ns, deg('C', 4).ns], ['I  Do', 'IV  Fa', 'V  Sol'])], ['Casa, paseo y regreso', 'El <b>I</b> es reposo, el <b>IV</b> se aleja y el <b>V</b> pide volver al I.', C_(['I', 'Reposo', 'C4+E4+G4:2'], ['IV', 'Se aleja', 'C4+F4+A4:2'], ['V', 'Tensión', 'B3+D4+G4:2'], ['I', 'Llegada', 'C4+E4+G4:3'])], ['En otras tonalidades', 'En Sol: Sol, Do y Re. En Re: Re, Sol y La. En Fa: Fa, Si♭ y Do. Cuenta 4 y 5 notas desde la tónica.', C_(['En Sol', 'G  C  D', 'B3+D4+G4 C4+E4+G4 A3+D4+F#4 B3+D4+G4:2'], ['En Re', 'D  G  A', 'A3+D4+F#4 B3+D4+G4 A3+C#4+E4 A3+D4+F#4:2'], ['En Fa', 'F  B♭  C', 'A3+C4+F4 Bb3+D4+F4 G3+C4+E4 A3+C4+F4:2'])], ['Acompañar', 'Si la melodía toca una nota del acorde, ese acorde sirve. Prueba con I, IV o V según la nota <b>fuerte</b> del compás.', {
        k: 'cards',
        it: [['I – IV – V – I', 'En Do mayor', 'C4+E4+G4 C4+E4+G4 C4+F4+A4 C4+F4+A4 B3+D4+G4 B3+D4+G4 C4+E4+G4:3']]
      }]],
      g: [q.prog(KM5, [[0, 3, 4], [0, 4, 0], [0, 3, 0], [3, 4, 0], [0, 4, 3, 0]]), q.prog(KM5, [[0, 3, 4, 0], [4, 3, 0], [0, 4, 3]]), q.grN(KM5), F(['En una tonalidad mayor, los acordes I, IV y V son…', 'Mayores', 'Menores', 'Disminuidos', 'Aumentados'], ['¿Qué acorde pide volver a la tónica?', 'V', 'I', 'IV', 'vi'], ['¿Qué acorde da sensación de reposo?', 'I', 'IV', 'V', 'vii°'], ['En Do mayor, la nota Fa se puede acompañar con…', 'IV (Fa)', 'I (Do)', 'V (Sol)', 'Ninguno'], ['En Do mayor, la nota Si se acompaña bien con…', 'V (Sol)', 'I (Do)', 'IV (Fa)', 'Ninguno'], ['¿Cuáles son I, IV y V en La mayor?', 'A D E', 'A C E', 'A B C♯', 'A E F♯'])]
    }, {
      n: 'Práctica: acordes mayores y menores',
      p: 1,
      s: [['La forma de la mano', 'Usa los dedos <b>1-3-5</b>. De mayor a menor, solo baja un semitono la nota del medio.', K_(chord('C4', 'M'), {
        together: 1
      })], ['Prueba un acorde', 'Toca las tres notas a la vez. En la pantalla, toca una tecla a la vez y se van sumando.', null, PG.ac(['M', 'm'], 0)], ['Prueba I – IV – V', 'Toca los acordes en orden.', null, PG.gr(['C', 'G', 'F'], [[0, 3, 4], [0, 4, 0]])]],
      g: [PG.ac(['M', 'm'], .2), PG.ac(['M', 'm'], 0), PG.gr(KM5, [[0, 3, 4], [0, 4, 0], [0, 3, 0], [3, 4, 0]])]
    }]
  }]
}, /* ==================== INTERMEDIO ==================== */
{
  n: 'Intermedio',
  c: '#7a45d1',
  d: 'Modo menor, acordes de séptima, grados, cadencias y progresiones',
  u: [{
    n: 'El modo menor',
    l: [{
      n: 'Relativa menor y menor natural',
      s: [['Misma armadura, otro centro', 'Cada tonalidad mayor tiene una <b>relativa menor</b> con las mismas notas. Está una 3ª menor más abajo: Do mayor → La menor.', C_(['Do mayor', 'Centro en Do', {
        s: 'C4 D4 E4 F4 G4 A4 B4 C5',
        bpm: 170
      }], ['La menor', 'Centro en La', {
        s: 'A3 B3 C4 D4 E4 F4 G4 A4',
        bpm: 170
      }])], ['La fórmula', 'Menor natural: <b>T–S–T–T–S–T–T</b>. El 3º, 6º y 7º grado bajan un semitono respecto de la mayor.', T_('A4', 'menor natural')], ['En el círculo', 'La relativa menor aparece en el <b>anillo interior</b>: Sol → Mi m, Re → Si m, Fa → Re m.', {
        k: 'circ',
        hi: ['C', 'G', 'D', 'F']
      }], ['Paralela', 'La menor <b>paralela</b> comparte la tónica, no las notas: Do mayor y Do menor.', C_(['Do mayor', '0 alteraciones', {
        s: 'C4 D4 E4 F4 G4 A4 B4 C5',
        bpm: 170
      }], ['Do menor', '3 bemoles', {
        s: 'C4 D4 Eb4 F4 G4 Ab4 Bb4 C5',
        bpm: 170
      }])]],
      g: [q.rel(), q.scMiss(['menor natural'], Km), q.scEar(['mayor', 'menor natural']), F(['La relativa menor está…', 'Una 3ª menor abajo', 'Una 5ª arriba', 'Una 2ª arriba', 'Una 4ª abajo'], ['¿Qué comparten las tonalidades relativas?', 'La armadura', 'La tónica', 'El compás', 'Nada'], ['¿Qué comparten las tonalidades paralelas?', 'La tónica', 'La armadura', 'Todas las notas', 'El tempo'], ['¿Cuál es la fórmula de la menor natural?', 'T S T T S T T', 'T T S T T T S', 'S T T T S T T', 'T S T T T T S'], ['¿Qué grados cambian de mayor a menor natural?', '3º, 6º y 7º', '2º y 5º', '4º y 5º', 'Solo el 3º'])]
    }, {
      n: 'Menor armónica y melódica',
      s: [['Falta la sensible', 'En la menor natural, el 7º está a un tono de la tónica y la <b>llegada es débil</b>. Por eso se sube.', C_(['7º natural', 'Sol → La', 'G4:1.5 A4:2.5'], ['7º subido', 'Sol♯ → La', 'G#4:1.5 A4:2.5'])], ['Menor armónica', 'Se sube solo el <b>7º</b>. Entre el 6º y el 7º queda un salto de tono y medio, muy característico.', T_('A4', 'menor armónica')], ['Menor melódica', 'Se suben el <b>6º y el 7º</b> al ascender, para evitar el salto. En el estilo clásico, al bajar vuelve a ser natural.', T_('A4', 'menor melódica')], ['Escúchalas', 'Las tres comparten las primeras cinco notas.', C_(['Natural', '6 y 7 bajos', {
        s: 'A3 B3 C4 D4 E4 F4 G4 A4',
        bpm: 160
      }], ['Armónica', '7 subido', {
        s: 'A3 B3 C4 D4 E4 F4 G#4 A4',
        bpm: 160
      }], ['Melódica', '6 y 7 subidos', {
        s: 'A3 B3 C4 D4 E4 F#4 G#4 A4',
        bpm: 160
      }])]],
      g: [q.scMiss(['menor armónica', 'menor melódica'], ['A', 'E', 'D', 'B', 'G', 'C']), q.scId(['menor natural', 'menor armónica', 'menor melódica'], ['A', 'E', 'D', 'B', 'G', 'C']), q.scEar(['menor natural', 'menor armónica', 'menor melódica']), F(['¿Qué grado se sube en la menor armónica?', 'El 7º', 'El 6º', 'El 3º', 'El 6º y el 7º'], ['¿Qué grados se suben en la menor melódica ascendente?', 'El 6º y el 7º', 'Solo el 7º', 'El 3º y el 7º', 'El 2º y el 6º'], ['¿Qué intervalo hay entre el 6º y el 7º de la menor armónica?', '2ª aumentada', '2ª mayor', '3ª mayor', '2ª menor'], ['¿Para qué se sube el 7º grado?', 'Para tener sensible', 'Para tocar más fuerte', 'Para cambiar de compás', 'Para evitar la tónica'])]
    }, {
      n: 'Armaduras menores',
      s: [['Lee la armadura dos veces', 'Una armadura sirve para una tonalidad mayor y para su <b>relativa menor</b>. Un ♯: Sol mayor o Mi menor.', {
        k: 'staff',
        key: 1,
        hk: 1,
        n: ['E4', ['E4', 'G4', 'B4']],
        lab: ['Mi', 'Mi menor']
      }], ['¿Cómo saber cuál es?', 'Mira la <b>última nota del bajo</b>, el primer acorde y si aparece la sensible: en Mi menor verás Re♯.', C_(['Termina en Sol', 'Sol mayor', 'D4+F#4+A4:1.5 D4+G4+B4:3'], ['Termina en Mi', 'Mi menor', 'D#4+F#4+B4:1.5 E4+G4+B4:3'])], ['Cuenta en el círculo', 'Las menores siguen el mismo orden: La 0, Mi 1♯, Si 2♯, Fa♯ 3♯… y Re 1♭, Sol 2♭, Do 3♭, Fa 4♭.', {
        k: 'circ',
        hi: ['C', 'G', 'D', 'A'],
        t: 'Menores adentro'
      }]],
      g: [q.ks(1), q.ks(1), q.rel(), F(['Si la armadura no tiene alteraciones y termina en La, es…', 'La menor', 'Do mayor', 'La mayor', 'Mi menor'], ['¿Qué alteración accidental delata a La menor?', 'Sol♯', 'Fa♯', 'Si♭', 'Do♯'], ['¿Qué alteración accidental delata a Re menor?', 'Do♯', 'Sol♯', 'Mi♭', 'Fa♯'], ['¿Cuántos bemoles tiene Do menor?', '3', '1', '2', '4'])]
    }, {
      n: 'Práctica: escalas menores',
      p: 1,
      s: [['Compara con los dedos', 'La menor armónica: <b>La Si Do Re Mi Fa Sol♯ La</b>. Siente el salto entre Fa y Sol♯.', K_(scale('A4', 'menor armónica').concat(N('A5')), {
        from: 'A4',
        to: 'B5'
      })], ['Prueba', 'Toca la escala completa con la octava.', null, PG.esc(['menor natural'], ['A', 'E', 'D'])], ['Con sensible', 'No olvides subir el 7º.', null, PG.esc(['menor armónica'], ['A', 'E', 'D'])]],
      g: [PG.esc(['menor natural', 'menor armónica'], ['A', 'E', 'D', 'B', 'G', 'C']), PG.esc(['menor melódica'], ['A', 'E', 'D', 'G']), PG.ac(['m'], .2), PG.oido(['3ª menor', '3ª mayor', '6ª menor', '6ª mayor', '7ª mayor'])]
    }]
  }, {
    n: 'Más tipos de acordes',
    l: [{
      n: 'Disminuidos, aumentados y suspendidos',
      s: [['Disminuido', 'Dos terceras menores: 3 y 6 semitonos. Suena <b>inestable</b>. Se cifra <b>dim</b> o °.', K_(chord('B4', 'dim'), {
        together: 1,
        from: 'A4',
        to: 'G5'
      })], ['Aumentado', 'Dos terceras mayores: 4 y 8 semitonos. Suena <b>flotante</b>. Se cifra <b>aug</b> o +.', K_(chord('C4', 'aug'), {
        together: 1
      })], ['Suspendidos', 'La 3ª se reemplaza por la 2ª (<b>sus2</b>) o la 4ª (<b>sus4</b>). No son ni mayores ni menores, y suelen resolver.', C_(['Csus4', 'Do Fa Sol', 'C4+F4+G4:2'], ['C', 'Do Mi Sol', 'C4+E4+G4:2'], ['Csus2', 'Do Re Sol', 'C4+D4+G4:2'], ['C', 'Do Mi Sol', 'C4+E4+G4:2'])], ['Las cuatro tríadas', 'Escúchalas desde la misma nota.', C_(['Mayor', '4 + 3', cs_('C4', 'M') + ':2'], ['Menor', '3 + 4', cs_('C4', 'm') + ':2'], ['Disminuida', '3 + 3', cs_('C4', 'dim') + ':2'], ['Aumentada', '4 + 4', cs_('C4', 'aug') + ':2'])]],
      g: [q.chN(['dim', 'aug', 'sus4', 'sus2', 'M', 'm']), q.chId(['dim', 'aug', 'M', 'm', 'sus4']), q.chSy(['dim', 'aug', 'sus2', 'sus4']), q.chEar(['M', 'm', 'dim', 'aug']), F(['Un acorde disminuido se arma con…', 'Dos terceras menores', 'Dos terceras mayores', 'Mayor y menor', 'Dos cuartas'], ['Un acorde aumentado se arma con…', 'Dos terceras mayores', 'Dos terceras menores', 'Menor y mayor', 'Dos segundas'], ['¿Qué nota se reemplaza en un acorde sus4?', 'La 3ª por la 4ª', 'La 5ª por la 4ª', 'La 3ª por la 2ª', 'La fundamental'])]
    }, {
      n: 'Inversiones',
      s: [['Cambiar el bajo', 'Si la nota más grave no es la fundamental, el acorde está <b>invertido</b>. Sigue siendo el mismo acorde.', AC_([chord('C4', 'M'), chord('C4', 'M', 1), chord('C4', 'M', 2)], ['Fund.', '1ª inv.', '2ª inv.'])], ['Primera y segunda', '<b>1ª inversión</b>: la 3ª en el bajo. <b>2ª inversión</b>: la 5ª en el bajo.', C_(['Fundamental', 'Do Mi Sol', 'C4+E4+G4:2'], ['1ª inversión', 'Mi Sol Do', 'E4+G4+C5:2'], ['2ª inversión', 'Sol Do Mi', 'G4+C5+E5:2'])], ['Cifrado con barra', '<b>C/E</b> se lee «Do con bajo en Mi»: es Do mayor en 1ª inversión.', K_(['E4', 'G4', 'C5'], {
        together: 1
      })], ['¿Para qué sirven?', 'Para pasar de un acorde a otro <b>moviendo poco</b> la mano.', C_(['A saltos', 'Do Fa Sol Do', 'C4+E4+G4 F4+A4+C5 G4+B4+D5 C4+E4+G4:2'], ['Con inversiones', 'Suave', 'C4+E4+G4 C4+F4+A4 B3+D4+G4 C4+E4+G4:2'])]],
      g: [q.chInv(['M', 'm']), q.chInv(['M', 'm']), F(['En 1ª inversión, ¿qué nota va en el bajo?', 'La 3ª', 'La 5ª', 'La fundamental', 'La 7ª'], ['En 2ª inversión, ¿qué nota va en el bajo?', 'La 5ª', 'La 3ª', 'La fundamental', 'La 2ª'], ['¿Qué significa C/E?', 'Do mayor con bajo en Mi', 'Mi mayor con bajo en Do', 'Do o Mi', 'Do menor'], ['¿Qué significa D/F♯?', 'Re mayor con bajo en Fa♯', 'Fa♯ con bajo en Re', 'Re menor', 'Re o Fa♯'], ['¿Qué significa G/D?', 'Sol mayor en 2ª inversión', 'Sol mayor en 1ª inversión', 'Re mayor', 'Sol séptima'], ['¿Para qué sirven las inversiones?', 'Para enlazar acordes con poco movimiento', 'Para tocar más fuerte', 'Para cambiar de compás', 'Para afinar'], ['¿Cuántas inversiones tiene una tríada, sin contar el estado fundamental?', '2', '1', '3', '4'])]
    }, {
      n: 'Acordes de séptima',
      s: [['Una tercera más', 'Al sumar otra 3ª sobre la tríada aparece la <b>séptima</b>: cuatro notas y más color.', S_(['C4', 'E4', 'G4', 'B4', ['C4', 'E4', 'G4', 'B4']], {
        lab: ['1', '3', '5', '7', 'Cmaj7']
      })], ['Los tres principales', '<b>maj7</b>: mayor + 7ª mayor. <b>7</b>: mayor + 7ª menor. <b>m7</b>: menor + 7ª menor.', C_(['Cmaj7', 'Suave', cs_('C4', 'maj7') + ':2.5'], ['C7', 'Tenso', cs_('C4', 7) + ':2.5'], ['Cm7', 'Cálido', cs_('C4', 'm7') + ':2.5'])], ['El tritono del V7', 'El acorde <b>7</b> contiene un tritono (3ª y 7ª) que empuja hacia la tónica: G7 → C.', C_(['G7', 'Si y Fa tiran', 'B3+D4+F4+G4:2.5'], ['C', 'Do y Mi', 'C4+E4+G4:3'])], ['Semidisminuido', '<b>m7♭5</b> (ø): tríada disminuida + 7ª menor. <b>dim7</b>: disminuida + 7ª disminuida.', C_(['Bm7♭5', 'Si Re Fa La', cs_('B3', 'm7b5') + ':2.5'], ['Bdim7', 'Si Re Fa La♭', cs_('B3', 'dim7') + ':2.5'])]],
      g: [q.chN([7, 'maj7', 'm7']), q.chId([7, 'maj7', 'm7', 'm7b5']), q.chSy([7, 'maj7', 'm7', 'm7b5', 'dim7']), q.chEar([7, 'maj7', 'm7']), F(['¿Qué acorde tiene 3ª mayor y 7ª menor?', 'Séptima de dominante (7)', 'maj7', 'm7', 'dim7'], ['¿Qué intervalo hace tenso al V7?', 'El tritono', 'La 5ª justa', 'La 3ª mayor', 'La octava'], ['¿Cuántas notas tiene un acorde de séptima?', '4', '3', '5', '7'], ['¿A qué acorde resuelve naturalmente G7?', 'C', 'D', 'A', 'F'])]
    }, {
      n: 'Práctica: inversiones y séptimas',
      p: 1,
      s: [['Gira el acorde', 'Do–Mi–Sol → Mi–Sol–Do → Sol–Do–Mi. La nota de abajo <b>salta arriba</b>.', AC_([chord('C4', 'M'), chord('C4', 'M', 1), chord('C4', 'M', 2)], ['Fund.', '1ª', '2ª'])], ['Prueba una inversión', 'La nota del bajo debe ser la correcta.', null, PG.ac(['M', 'm'], 0, 1)], ['Prueba una séptima', 'Son cuatro notas.', null, PG.ac([7, 'maj7', 'm7'], 0)]],
      g: [PG.ac(['M', 'm'], .2, 1), PG.ac([7, 'maj7', 'm7'], .2), PG.ac(['dim', 'aug', 'sus4', 'sus2'], .1)]
    }]
  }, {
    n: 'Armonía funcional',
    l: [{
      n: 'El campo armónico',
      s: [['Un acorde por grado', 'Armando tríadas sobre cada nota de la escala mayor obtienes su <b>campo armónico</b>.', AC_([0, 1, 2, 3, 4, 5, 6].map(function (d) {
        return deg('C', d).ns;
      }), ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'])], ['El patrón', 'Mayores: <b>I, IV, V</b>. Menores: <b>ii, iii, vi</b>. Disminuido: <b>vii°</b>. Es igual en todas las tonalidades mayores.', C_(['I  IV  V', 'Mayores', 'C4+E4+G4 C4+F4+A4 B3+D4+G4'], ['ii  iii  vi', 'Menores', 'D4+F4+A4 E4+G4+B4 C4+E4+A4'], ['vii°', 'Disminuido', 'B3+D4+F4:2'])], ['Números romanos', 'Mayúscula = mayor, minúscula = menor, ° = disminuido. Sirven para <b>transportar</b> sin pensar en letras.', C_(['En Do', 'C  Am  F  G', 'C4+E4+G4 C4+E4+A4 C4+F4+A4 B3+D4+G4'], ['En Re', 'D  Bm  G  A', 'D4+F#4+A4 D4+F#4+B4 D4+G4+B4 C#4+E4+A4'])], ['En menor', 'Con la escala natural: i, ii°, ♭III, iv, v, ♭VI, ♭VII. Con sensible, el quinto pasa a ser <b>V mayor</b>.', AC_([0, 2, 3, 5, 6].map(function (d) {
        return deg('A4', d, 'menor natural').ns.map(function (n) {
          return octv(n, -1);
        });
      }), ['i', '♭III', 'iv', '♭VI', '♭VII'])]],
      g: [q.gr(KM.slice(0, 9)), q.gr(KM5), q.gr(KM5, 'mayor', 1), F(['¿Qué grados son menores en una tonalidad mayor?', 'ii, iii y vi', 'I, IV y V', 'ii, V y vii', 'iii, IV y vi'], ['¿Qué grado es disminuido en una tonalidad mayor?', 'vii°', 'ii', 'V', 'vi'], ['¿Qué significa un romano en minúscula?', 'Acorde menor', 'Acorde mayor', 'Acorde suave', 'Nota sola'], ['En una tonalidad menor con sensible, el V es…', 'Mayor', 'Menor', 'Disminuido', 'Aumentado'])]
    }, {
      n: 'Funciones y cadencias',
      s: [['Tres funciones', '<b>Tónica</b> (I, vi, iii): reposo. <b>Subdominante</b> (IV, ii): movimiento. <b>Dominante</b> (V, vii°): tensión.', C_(['Tónica', 'I  vi  iii', 'C4+E4+G4:1.5 C4+E4+A4:1.5'], ['Subdominante', 'IV  ii', 'C4+F4+A4:1.5 D4+F4+A4:1.5'], ['Dominante', 'V  vii°', 'B3+D4+G4:1.5 B3+D4+F4:1.5'])], ['Cadencia auténtica', '<b>V – I</b>: el punto final de la música.', C_(['V', 'Tensión', 'B3+D4+G4:1.5'], ['I', 'Final', 'C4+E4+G4:3'])], ['Cadencia plagal', '<b>IV – I</b>: el «amén» de los himnos.', C_(['IV', 'A-', 'C4+F4+A4:1.5'], ['I', '-mén', 'C4+E4+G4:3'])], ['Rota y semicadencia', '<b>V – vi</b>: sorpresa, la cadencia rota. Terminar en <b>V</b>: semicadencia, queda como una coma.', C_(['Rota', 'V – vi', 'B3+D4+G4:1.5 C4+E4+A4:3'], ['Semicadencia', '… – V', 'C4+E4+G4:1.5 B3+D4+G4:3'])]],
      g: [q.cad(KM.slice(0, 8)), q.fun(KM5), q.cad(KM5), F(['¿Qué cadencia es V – I?', 'Auténtica', 'Plagal', 'Rota', 'Semicadencia'], ['¿Qué cadencia se asocia al «amén»?', 'Plagal', 'Auténtica', 'Rota', 'Semicadencia'], ['¿Qué función cumple el ii?', 'Subdominante', 'Tónica', 'Dominante', 'Ninguna'], ['¿Qué función cumple el vii°?', 'Dominante', 'Tónica', 'Subdominante', 'Ninguna'], ['¿Qué cadencia sorprende al evitar el I?', 'Rota', 'Auténtica', 'Plagal', 'Perfecta'], ['Una frase que descansa en V termina en…', 'Semicadencia', 'Cadencia plagal', 'Cadencia auténtica', 'Cadencia rota'])]
    }, {
      n: 'Progresiones y transporte',
      s: [['Progresiones famosas', 'Con pocos grados se escriben muchísimas canciones. Escucha las más usadas.', C_(['I–V–vi–IV', 'Pop y alabanza', 'C4+E4+G4 B3+D4+G4 C4+E4+A4 C4+F4+A4'], ['I–vi–IV–V', 'Años 50', 'C4+E4+G4 C4+E4+A4 C4+F4+A4 B3+D4+G4'], ['ii–V–I', 'Jazz', 'D4+F4+A4 B3+D4+G4 C4+E4+G4:2'], ['vi–IV–I–V', 'Balada', 'C4+E4+A4 C4+F4+A4 C4+E4+G4 B3+D4+G4'])], ['Transportar', 'Escribe los <b>grados</b>, cambia la tónica y vuelve a poner letras. I–V–vi–IV en Do: C G Am F. En Sol: <b>G D Em C</b>.', C_(['En Do', 'C  G  Am  F', 'C4+E4+G4 B3+D4+G4 C4+E4+A4 C4+F4+A4'], ['En Sol', 'G  D  Em  C', 'D4+G4+B4 D4+F#4+A4 E4+G4+B4 E4+G4+C5'])], ['La melodía también', 'Conserva los grados o los <b>intervalos</b>. Do Mi Sol en Do es Re Fa♯ La en Re.', C_(['En Do', 'Do Mi Sol', 'C4 E4 G4'], ['En Re', 'Re Fa♯ La', 'D4 F#4 A4'], ['En Fa', 'Fa La Do', 'F4 A4 C5'])]],
      g: [q.prog(KM.slice(0, 9), [[0, 4, 5, 3], [0, 5, 3, 4], [1, 4, 0], [5, 3, 0, 4], [0, 3, 1, 4]]), q.trans(), q.prog(KM5, [[0, 2, 3, 4], [5, 1, 4, 0], [0, 3, 5, 4]]), F(['¿Qué se conserva al transportar?', 'Los grados y los intervalos', 'Las letras de los acordes', 'La armadura', 'La tónica'], ['¿Para qué se transporta una canción?', 'Para adaptarla a la voz', 'Para cambiar el ritmo', 'Para acortarla', 'Para cambiar la letra'], ['¿Qué progresión es típica del jazz?', 'ii–V–I', 'I–IV–I', 'I–V–vi–IV', 'IV–I'])]
    }, {
      n: 'Práctica: progresiones',
      p: 1,
      s: [['Mueve poco la mano', 'Puedes usar cualquier inversión: se revisan las <b>notas</b> de cada acorde, no su orden.', C_(['I', 'Do Mi Sol', 'C4+E4+G4:2'], ['V', 'Si Re Sol', 'B3+D4+G4:2'], ['vi', 'Do Mi La', 'C4+E4+A4:2'], ['IV', 'Do Fa La', 'C4+F4+A4:2'])], ['Prueba', 'Toca los acordes uno tras otro.', null, PG.gr(['C'], [[0, 4, 5, 3]])], ['En otra tonalidad', 'Piensa en los grados.', null, PG.gr(['G', 'F', 'D'], [[0, 5, 3, 4]])]],
      g: [PG.gr(KM5, [[0, 4, 5, 3], [0, 5, 3, 4], [1, 4, 0], [5, 3, 0, 4]]), PG.gr(['C', 'G', 'D', 'F', 'A'], [[1, 4, 0], [3, 4, 5], [0, 2, 3]]), PG.gr(['A', 'E', 'D'], [[0, 5, 6], [0, 3, 0], [0, 6, 5]], 'menor natural')]
    }]
  }]
}, /* ==================== AVANZADO ==================== */
{
  n: 'Avanzado',
  c: '#c95a14',
  d: 'Intervalos y ritmos complejos, modos, extensiones y dominantes secundarias',
  u: [{
    n: 'Intervalos y ritmos avanzados',
    l: [{
      n: 'Aumentados, disminuidos e inversión',
      s: [['Agrandar y achicar', 'Un semitono más que justo o mayor: <b>aumentado</b>. Un semitono menos que justo o menor: <b>disminuido</b>.', C_(['4ª justa', 'Do–Fa', 'C4 F4 C4+F4:2'], ['4ª aumentada', 'Do–Fa♯', 'C4 F#4 C4+F#4:2'], ['5ª disminuida', 'Do–Sol♭', 'C4 Gb4 C4+Gb4:2'], ['5ª justa', 'Do–Sol', 'C4 G4 C4+G4:2'])], ['El tritono', 'La 4ª aumentada y la 5ª disminuida suenan igual: <b>6 semitonos</b>, la mitad de la octava. Cambia cómo se escriben y hacia dónde resuelven.', S_(['F4', 'B4', 'B4', 'F5'], {
        lab: ['4ª', 'aum.', '5ª', 'dism.']
      })], ['Inversión', 'Al subir la nota grave una octava, los números suman <b>9</b>: 3ª ↔ 6ª, 2ª ↔ 7ª, 4ª ↔ 5ª.', C_(['3ª mayor', 'Do–Mi', 'C4 E4 C4+E4:2'], ['6ª menor', 'Mi–Do', 'E4 C5 E4+C5:2'])], ['La calidad se da vuelta', 'Mayor ↔ menor, aumentado ↔ disminuido, justo ↔ <b>justo</b>.', C_(['Mayor', 'pasa a menor'], ['Aumentado', 'pasa a disminuido'], ['Justo', 'sigue justo'])]],
      g: [q.ivQ(IV_ALT), q.ivUp(IV_ALT), q.ivInv(), q.ivInv(), F(['¿Cuántos semitonos tiene el tritono?', '6', '5', '7', '8'], ['Un intervalo y su inversión suman…', '9', '8', '10', '7'], ['La inversión de un intervalo justo es…', 'Justo', 'Mayor', 'Menor', 'Aumentado'], ['La inversión de un intervalo aumentado es…', 'Disminuido', 'Aumentado', 'Menor', 'Justo'])]
    }, {
      n: 'Intervalos compuestos',
      s: [['Más allá de la octava', 'Los intervalos mayores que la 8ª son <b>compuestos</b>: 9ª, 10ª, 11ª, 12ª, 13ª.', C_(['9ª mayor', 'Do–Re', 'C4 D5 C4+D5:2'], ['10ª mayor', 'Do–Mi', 'C4 E5 C4+E5:2'], ['11ª justa', 'Do–Fa', 'C4 F5 C4+F5:2'], ['13ª mayor', 'Do–La', 'C4 A5 C4+A5:2'])], ['Resta 7', 'Para hallar el intervalo simple, <b>resta 7</b>: 9ª = 2ª, 11ª = 4ª, 13ª = 6ª. La calidad no cambia.', S_(['C4', 'D5'], {
        lab: ['Do', '9ª = 2ª']
      })], ['¿Dónde se usan?', 'En los acordes extendidos (C9, C13) y en las <b>décimas</b> de la mano izquierda, que suenan abiertas.', C_(['3ª cerrada', 'Do–Mi', 'C3+E3:2.5'], ['10ª abierta', 'Do–Mi', 'C3+E4:2.5'])]],
      g: [q.ivSim(), q.ivS(IV_COM), q.ivUp(IV_COM), q.ivQ(IV_COM), F(['¿Qué intervalo simple corresponde a la 11ª?', '4ª', '3ª', '5ª', '6ª'], ['¿Qué intervalo simple corresponde a la 13ª?', '6ª', '5ª', '4ª', '7ª'], ['¿Cómo se llama un intervalo mayor que la octava?', 'Compuesto', 'Simple', 'Justo', 'Paralelo'], ['Para reducir un intervalo compuesto se resta…', '7', '8', '9', '12'])]
    }, {
      n: 'Tresillos, síncopa y amalgama',
      s: [['El tresillo', 'Tres notas en el espacio de <b>dos</b>. Se marca con un 3.', R_('q et et et q et et et', '4/4', {
        bpm: 72
      })], ['La síncopa', 'Un sonido que empieza en parte <b>débil</b> y se prolonga sobre la fuerte. Da impulso.', R_('e q e q q | e q q q e', '4/4', {
        bpm: 84
      })], ['El contratiempo', 'Tocar solo en la parte débil, con <b>silencio</b> en la fuerte.', R_('re e re e re e re e', '4/4', {
        bpm: 84
      })], ['Compases de amalgama', 'Mezclan grupos de 2 y 3: <b>5/4</b> (3+2), <b>7/8</b> (2+2+3).', C_(['5/4', '3 + 2', 'C5 G4 G4 C5 G4 C5 G4 G4 C5 G4'], ['7/8', '2 + 2 + 3', {
        s: 'C5 G4 C5 G4 C5 G4 G4 C5 G4 C5 G4 C5 G4 G4',
        bpm: 200
      }])]],
      g: [q.sum(['et et et', 'q', 'e q e', 'h', 're e', 'q. e']), q.falta(['5/4', '4/4', '7/8'], ['et et et', 'q', 'e q e', 're e', 'e e', 'e']), q.cual(['5/4', '7/8', '4/4', '6/8'], ['q', 'e e', 'e', 'q.', 'h']), F(['¿Cuántas notas de tresillo de corchea ocupan una negra?', '3', '2', '4', '6'], ['¿Qué es una síncopa?', 'Un sonido débil que se prolonga sobre el fuerte', 'Tres notas en vez de dos', 'Un silencio largo', 'Un cambio de clave'], ['¿Qué es un contratiempo?', 'Tocar en la parte débil con silencio en la fuerte', 'Tocar muy lento', 'Repetir el compás', 'Tocar solo en el primer tiempo'], ['¿Cómo se agrupa normalmente el 5/4?', '3 + 2', '4 + 4', '2 + 2 + 2', '3 + 3'], ['Un compás de amalgama combina grupos de…', '2 y 3', '4 y 8', '1 y 5', '3 y 6'])]
    }, {
      n: 'Práctica: síncopa y tresillos',
      p: 1,
      s: [['Mantén el pulso', 'En la síncopa, el pie sigue <b>parejo</b> mientras la mano entra en el «y».', R_('e q e q q', '4/4', {
        bpm: 72
      })], ['Prueba síncopas', 'Cuenta «1 y 2 y».', null, PG.rit(['4/4'], ['e q e', 'q'], 1, 72)], ['Prueba tresillos', 'Di «tre-si-llo» en cada pulso.', null, PG.rit(['4/4'], ['et et et', 'q'], 1, 66)]],
      g: [PG.rit(['4/4'], ['e q e', 'q', 'e e', 'q. e'], 1, 74), PG.rit(['4/4', '3/4'], ['et et et', 'q', 'e e'], 1, 64), PG.rit(['4/4'], ['re e', 'q', 'e e', 'e q e'], 1, 70), PG.iv(IV_ALT), PG.rit(['5/4'], ['q', 'e e', 'h'], 1, 80)]
    }]
  }, {
    n: 'Modos y otras escalas',
    l: [{
      n: 'Los modos',
      s: [['La misma escala desde otro lugar', 'Toca las blancas desde Re y tendrás <b>Re dórico</b>; desde Mi, <b>frigio</b>. Cada punto de partida es un modo.', C_(['Jónico', 'Desde Do', {
        s: 'C4 D4 E4 F4 G4 A4 B4 C5',
        bpm: 200
      }], ['Dórico', 'Desde Re', {
        s: 'D4 E4 F4 G4 A4 B4 C5 D5',
        bpm: 200
      }], ['Frigio', 'Desde Mi', {
        s: 'E4 F4 G4 A4 B4 C5 D5 E5',
        bpm: 200
      }], ['Lidio', 'Desde Fa', {
        s: 'F4 G4 A4 B4 C5 D5 E5 F5',
        bpm: 200
      }], ['Mixolidio', 'Desde Sol', {
        s: 'G4 A4 B4 C5 D5 E5 F5 G5',
        bpm: 200
      }], ['Eólico', 'Desde La', {
        s: 'A4 B4 C5 D5 E5 F5 G5 A5',
        bpm: 200
      }], ['Locrio', 'Desde Si', {
        s: 'B4 C5 D5 E5 F5 G5 A5 B5',
        bpm: 200
      }])], ['Modos con aire mayor', '<b>Lidio</b>: mayor con ♯4. <b>Mixolidio</b>: mayor con ♭7.', C_(['Mayor', 'Do', {
        s: 'C4 D4 E4 F4 G4 A4 B4 C5',
        bpm: 180
      }], ['Lidio', '♯4', {
        s: 'C4 D4 E4 F#4 G4 A4 B4 C5',
        bpm: 180
      }], ['Mixolidio', '♭7', {
        s: 'C4 D4 E4 F4 G4 A4 Bb4 C5',
        bpm: 180
      }])], ['Modos con aire menor', '<b>Dórico</b>: menor con 6ª mayor. <b>Frigio</b>: menor con ♭2. <b>Locrio</b>: además ♭5.', C_(['Menor', 'Do', {
        s: 'C4 D4 Eb4 F4 G4 Ab4 Bb4 C5',
        bpm: 180
      }], ['Dórico', '6 mayor', {
        s: 'C4 D4 Eb4 F4 G4 A4 Bb4 C5',
        bpm: 180
      }], ['Frigio', '♭2', {
        s: 'C4 Db4 Eb4 F4 G4 Ab4 Bb4 C5',
        bpm: 180
      }])], ['Cómo usarlos', 'Sobre el acorde: dórico en <b>m7</b>, mixolidio en <b>7</b>, lidio en <b>maj7</b>.', C_(['Dm7', 'Dórico', 'D4+F4+A4+C5:2'], ['G7', 'Mixolidio', 'B3+D4+F4+G4:2'], ['Fmaj7', 'Lidio', 'F4+A4+C5+E5:2'])]],
      g: [q.modo(), q.modo(), q.scId(['dórica', 'frigia', 'lidia', 'mixolidia', 'mayor', 'menor natural'], ['C', 'D', 'E', 'F', 'G', 'A']), q.scMiss(['dórica', 'lidia', 'mixolidia', 'frigia'], ['C', 'D', 'E', 'F', 'G', 'A']), F(['¿Qué distingue al modo lidio del mayor?', 'La 4ª aumentada', 'La 7ª menor', 'La 3ª menor', 'La 2ª menor'], ['¿Qué distingue al mixolidio del mayor?', 'La 7ª menor', 'La 4ª aumentada', 'La 6ª menor', 'La 5ª disminuida'], ['¿Qué distingue al dórico del menor natural?', 'La 6ª mayor', 'La 2ª menor', 'La 7ª mayor', 'La 4ª aumentada'], ['¿Qué modo tiene ♭2 y 5ª justa?', 'Frigio', 'Dórico', 'Lidio', 'Eólico'], ['¿Qué modo tiene la 5ª disminuida?', 'Locrio', 'Frigio', 'Dórico', 'Mixolidio'])]
    }, {
      n: 'Pentatónicas y blues',
      s: [['Cinco notas', 'La <b>pentatónica mayor</b> quita el 4º y el 7º: 1 2 3 5 6. Sin semitonos, casi nada suena mal.', S_(scale('C4', 'pentatónica mayor').concat(N('C5')))], ['Pentatónica menor', '1 ♭3 4 5 ♭7. Es la <b>relativa</b>: La menor pentatónica tiene las notas de Do mayor pentatónica.', S_(scale('A4', 'pentatónica menor').concat(N('A5')))], ['Escala de blues', 'Pentatónica menor + <b>♭5</b>, la «nota azul».', S_(scale('A4', 'de blues').concat(N('A5')))], ['El blues de 12 compases', 'I I I I · IV IV I I · V IV I V. Todos suelen ser acordes <b>7</b>.', C_(['C7', 'I', cs_('C4', 7) + ':2'], ['F7', 'IV', 'C4+Eb4+F4+A4:2'], ['G7', 'V', 'B3+D4+F4+G4:2'], ['C7', 'I', cs_('C4', 7) + ':2'])]],
      g: [q.scMiss(['pentatónica mayor', 'pentatónica menor', 'de blues'], ['C', 'D', 'E', 'F', 'G', 'A']), q.scId(['pentatónica mayor', 'pentatónica menor', 'de blues', 'mayor'], ['C', 'D', 'E', 'G', 'A']), q.scEar(['pentatónica mayor', 'pentatónica menor', 'de blues']), F(['¿Cuántas notas distintas tiene una pentatónica?', '5', '6', '7', '4'], ['¿Qué grados faltan en la pentatónica mayor?', '4º y 7º', '2º y 6º', '3º y 5º', '1º y 4º'], ['¿Qué nota agrega la escala de blues a la pentatónica menor?', 'La ♭5', 'La ♭2', 'La 6ª', 'La 7ª mayor'], ['La pentatónica menor de La comparte notas con la mayor de…', 'Do', 'Re', 'Sol', 'Fa'], ['¿Cuántos compases tiene el blues clásico?', '12', '8', '16', '10'])]
    }, {
      n: 'Escalas simétricas',
      s: [['Cromática', 'Los <b>12</b> semitonos seguidos. No tiene centro propio: sirve de adorno y conexión.', K_(['C4', 'C#4', 'D4', 'D#4', 'E4', 'F4', 'F#4', 'G4', 'G#4', 'A4', 'A#4', 'B4', 'C5'], {
        lab: false
      })], ['Tonos enteros', 'Seis notas separadas por <b>tonos</b>. Sonido de sueño, usado por Debussy.', T_('C4', 'de tonos enteros')], ['Disminuida', 'Alterna <b>tono y semitono</b>: 8 notas. Combina con acordes dim7.', T_('C4', 'disminuida')], ['Simetría', 'Se repiten a distancias iguales, por eso hay muy pocas distintas: 2 de tonos enteros y 3 disminuidas.', C_(['Tonos enteros', '2 distintas', {
        s: 'C4 D4 E4 F#4 G#4 A#4 C5',
        bpm: 170
      }], ['Disminuida', '3 distintas', {
        s: 'C4 D4 Eb4 F4 Gb4 Ab4 A4 B4 C5',
        bpm: 170
      }])]],
      g: [q.scEar(['mayor', 'de tonos enteros', 'disminuida', 'de blues']), q.scEar(['de tonos enteros', 'disminuida', 'menor armónica']), q.scMiss(['de tonos enteros'], ['C', 'D', 'F', 'G', 'Bb', 'Ab']), F(['¿Cuántas notas distintas tiene la escala cromática?', '12', '7', '8', '6'], ['¿Cuántas notas tiene la escala de tonos enteros?', '6', '7', '8', '5'], ['¿Cuántas notas tiene la escala disminuida?', '8', '7', '6', '9'], ['La escala disminuida alterna…', 'Tono y semitono', 'Tono y tercera', 'Solo tonos', 'Solo semitonos'], ['¿Cuántas escalas de tonos enteros distintas existen?', '2', '3', '12', '4'], ['¿Cuántas escalas disminuidas distintas existen?', '3', '2', '12', '6'], ['¿Qué compositor es famoso por usar tonos enteros?', 'Debussy', 'Bach', 'Vivaldi', 'Haydn'], ['¿Qué acorde nace de la escala de tonos enteros?', 'Aumentado', 'Menor', 'Mayor con 5ª justa', 'Disminuido'], ['¿Qué acorde combina con la escala disminuida?', 'dim7', 'maj7', 'sus2', '6'], ['¿Qué intervalo NO aparece en la escala de tonos enteros?', '5ª justa', '3ª mayor', '2ª mayor', '4ª aumentada'])]
    }, {
      n: 'Práctica: modos y pentatónicas',
      p: 1,
      s: [['Piensa en la nota especial', 'Do lidio = Do mayor con <b>Fa♯</b>. Do mixolidio = Do mayor con <b>Si♭</b>. Do dórico = Do menor con <b>La natural</b>.', S_(scale('C4', 'lidia').concat(N('C5')))], ['Prueba un modo', 'Toca la escala con la octava.', null, PG.esc(['dórica', 'mixolidia'], ['D', 'G', 'C'])], ['Prueba una pentatónica', 'Cinco notas y la octava.', null, PG.esc(['pentatónica mayor', 'pentatónica menor'], ['C', 'A', 'G'])]],
      g: [PG.esc(['dórica', 'mixolidia', 'lidia', 'frigia'], ['C', 'D', 'E', 'F', 'G', 'A']), PG.esc(['pentatónica mayor', 'pentatónica menor', 'de blues'], ['C', 'D', 'E', 'G', 'A']), PG.esc(['de tonos enteros'], ['C', 'D', 'F', 'G'])]
    }]
  }, {
    n: 'Acordes y conducción avanzada',
    l: [{
      n: 'Acordes extendidos',
      s: [['Seguir apilando', 'Después de la 7ª vienen la <b>9ª, 11ª y 13ª</b>: son la 2ª, la 4ª y la 6ª una octava arriba.', S_(['C4', 'E4', 'G4', 'Bb4', 'D5', ['C4', 'E4', 'G4', 'Bb4', 'D5']], {
        lab: ['1', '3', '5', '♭7', '9', 'C9']
      })], ['Sabores', '<b>maj9</b> es amplio, <b>9</b> es funk, <b>m9</b> es sedoso.', C_(['Cmaj9', 'Amplio', cs_('C4', 'maj9') + ':2.5'], ['C9', 'Funk', cs_('C4', 9) + ':2.5'], ['Cm9', 'Sedoso', cs_('C4', 'm9') + ':2.5'])], ['add y 6', '<b>add9</b> suma la 9ª <b>sin</b> la 7ª. El acorde <b>6</b> agrega la 6ª mayor.', C_(['Cadd9', 'Do Mi Sol Re', cs_('C4', 'add9') + ':2.5'], ['C6', 'Do Mi Sol La', cs_('C4', 6) + ':2.5'])], ['¿Qué omitir?', 'No hace falta tocar todo. Se suele omitir la <b>5ª</b>, y la fundamental si la toca el bajo. La 3ª y la 7ª definen el acorde.', C_(['Completo', '5 notas', 'C3+E4+G4+Bb4+D5:2.5'], ['Sin 5ª', '3, 7 y 9', 'C3+E4+Bb4+D5:2.5'])]],
      g: [q.chN([9, 'maj9', 'm9']), q.chId([9, 'maj9', 'm9', 'add9', 6]), q.chSy([9, 'maj9', 'm9', 'add9', 6, 13]), q.altNota(), F(['¿Qué diferencia hay entre Cadd9 y C9?', 'C9 lleva 7ª menor', 'Cadd9 lleva 7ª menor', 'C9 no lleva 9ª', 'Ninguna'], ['¿Qué nota se suele omitir en un acorde extendido?', 'La 5ª', 'La 3ª', 'La 7ª', 'La 9ª'], ['¿Qué notas definen el tipo de acorde?', '3ª y 7ª', '1ª y 5ª', '5ª y 9ª', '9ª y 13ª'], ['La 13ª es igual a la…', '6ª', '4ª', '2ª', '5ª'])]
    }, {
      n: 'Dominantes secundarias',
      s: [['Un V para cada grado', 'Cualquier acorde mayor o menor puede tener su <b>propia dominante</b>. En Do, la de Sol es D7: se escribe <b>V7/V</b>.', C_(['C', 'I', 'C4+E4+G4:1.5'], ['D7', 'V7/V', 'C4+D4+F#4+A4:1.5'], ['G7', 'V7', 'B3+D4+F4+G4:1.5'], ['C', 'I', 'C4+E4+G4:3'])], ['Cómo encontrarla', 'Sube una <b>5ª justa</b> desde el acorde de destino y arma un acorde 7. Destino Am → <b>E7</b>.', C_(['E7', 'V7/vi', 'B3+D4+E4+G#4:2'], ['Am', 'vi', 'C4+E4+A4:3'])], ['Cómo reconocerla', 'Aparece una nota <b>fuera de la escala</b>: es la sensible del acorde que viene.', S_(['F#4', 'G4', 'G#4', 'A4', 'C#5', 'D5'], {
        lab: ['F♯', '→ V', 'G♯', '→ vi', 'C♯', '→ ii']
      })], ['En cadena', 'Encadenadas, cada una resuelve en la siguiente: <b>E7 – A7 – D7 – G7 – C</b>.', {
        k: 'cards',
        it: [['E7 – A7 – D7 – G7 – C', 'Círculo de quintas', 'B3+D4+E4+G#4 A3+C#4+E4+G4 A3+C4+D4+F#4 G3+B3+D4+F4 G3+C4+E4:3']]
      }]],
      g: [q.v7de(), q.v7de(), q.v7de(), F(['¿Qué significa V7/V?', 'Dominante de la dominante', 'Quinto grado menor', 'Dos quintas a la vez', 'Quinta inversión'], ['En Do mayor, ¿qué acorde es A7?', 'V7/ii', 'V7/V', 'V7/vi', 'V7/IV'], ['En Do mayor, ¿qué acorde es C7?', 'V7/IV', 'V7/V', 'V7/ii', 'V7/vi'], ['La nota extraña de una dominante secundaria suele ser…', 'La sensible del acorde siguiente', 'La tónica', 'Un error', 'La 5ª de la escala'], ['¿Qué grado no suele tener dominante secundaria?', 'vii°', 'V', 'vi', 'ii'])]
    }, {
      n: 'Conducción de voces',
      s: [['Cuatro voces', 'Soprano, contralto, tenor y bajo. Cada una debe ser <b>cantable</b> y moverse lo menos posible.', C_(['Conducción suave', 'Do – Fa – Sol – Do', 'C3+G3+E4+C5 F3+A3+F4+C5 G3+B3+D4+B4 C3+G3+E4+C5:2'])], ['Cuatro movimientos', '<b>Contrario</b>, <b>oblicuo</b>, <b>directo</b> y <b>paralelo</b>. El contrario da más independencia.', C_(['Contrario', 'Se abren', 'E4+G4 D4+A4:2'], ['Oblicuo', 'Una se queda', 'C4+G4 C4+A4:2'], ['Paralelo', 'Juntas', 'C4+E4 D4+F4:2'])], ['Evita quintas y octavas paralelas', 'En el estilo clásico, dos voces no deben moverse en <b>5ª u 8ª paralelas</b>: pierden independencia.', S_([['C4', 'G4'], ['D4', 'A4']], {
        lab: ['5ª', '5ª'],
        cw: 60
      })], ['Notas de adorno', '<b>De paso</b>: une dos notas del acorde. <b>Bordadura</b>: sale y vuelve. <b>Retardo</b>: llega tarde. <b>Apoyatura</b>: cae disonante en tiempo fuerte.', C_(['De paso', 'Do Re Mi', 'C4 D4 E4:2'], ['Bordadura', 'Mi Fa Mi', 'E4 F4 E4:2'], ['Retardo', 'Fa → Mi', 'C4+F4+G4:1.5 C4+E4+G4:2.5'])], ['Resolver tendencias', 'La <b>sensible sube</b> a la tónica y la <b>7ª del V7 baja</b> un grado.', S_([['B4', 'F5'], ['C5', 'E5']], {
        lab: ['Si Fa', 'Do Mi'],
        cw: 60
      })]],
      g: [q.mov(), q.mov(), F(['¿Cuáles son las cuatro voces, de aguda a grave?', 'Soprano, contralto, tenor, bajo', 'Tenor, soprano, bajo, contralto', 'Contralto, soprano, bajo, tenor', 'Soprano, tenor, contralto, bajo'], ['¿Qué paralelas se evitan en el estilo clásico?', 'Quintas y octavas', 'Terceras y sextas', 'Solo terceras', 'Solo sextas'], ['¿Hacia dónde resuelve la sensible?', 'Sube a la tónica', 'Baja a la 6ª', 'Salta a la dominante', 'Se queda'], ['¿Hacia dónde resuelve la 7ª del V7?', 'Baja un grado', 'Sube un grado', 'Salta una 5ª', 'Se queda'], ['Do–Re–Mi sobre el acorde de Do: el Re es una nota…', 'De paso', 'Bordadura', 'Pedal', 'Del acorde'], ['Mi–Fa–Mi sobre el acorde de Do: el Fa es una…', 'Bordadura', 'Nota de paso', 'Nota pedal', 'Anticipación'], ['Una nota que se mantiene desde el acorde anterior y luego baja es un…', 'Retardo', 'Tresillo', 'Mordente', 'Pedal'], ['Una nota larga en el bajo mientras cambian los acordes es una nota…', 'Pedal', 'De paso', 'Sensible', 'Azul'], ['¿Qué movimiento da más independencia a las voces?', 'Contrario', 'Paralelo', 'Directo', 'Ninguno'], ['Una disonancia que cae en tiempo fuerte y resuelve por grado es una…', 'Apoyatura', 'Bordadura', 'Nota pedal', 'Octava'])]
    }, {
      n: 'Práctica: dominantes y extensiones',
      p: 1,
      s: [['Toca y resuelve', 'Primero la dominante secundaria y luego su <b>destino</b>. Escucha cómo encaja.', C_(['D7', 'V7/V', 'C4+D4+F#4+A4:1.5'], ['G', 'V', 'B3+D4+G4:2.5'])], ['Prueba', 'Toca los dos acordes en orden.', null, PG.lista(function () {
        return domSec();
      })], ['Prueba un acorde con color', 'Cuatro notas.', null, PG.ac([6, 'm7', 'maj7'], .1)]],
      g: [PG.lista(function () {
        return domSec();
      }), PG.ac([6, 'm7b5', 'dim7', 'maj7', 'm7', 7], .2), PG.ac([7, 'm7', 'maj7'], .1, 1)]
    }]
  }]
}, /* ==================== EXPERTO ==================== */
{
  n: 'Experto',
  c: '#b3214f',
  d: 'Armonía cromática, modulación, forma, rearmonización y lenguajes modernos',
  u: [{
    n: 'Armonía cromática',
    l: [{
      n: 'Intercambio modal',
      s: [['Pedir prestado', 'En una tonalidad mayor puedes usar acordes de su <b>menor paralela</b>. Es el intercambio modal.', C_(['F', 'IV', 'C4+F4+A4:1.5'], ['Fm', 'iv prestado', 'C4+F4+Ab4:1.5'], ['C', 'I', 'C4+E4+G4:3'])], ['Los más usados', '<b>iv</b>, <b>♭VI</b>, <b>♭VII</b> y <b>♭III</b>. En Do: Fm, A♭, B♭ y E♭.', C_(['Fm', 'iv', 'C4+F4+Ab4:1.5'], ['A♭', '♭VI', 'C4+Eb4+Ab4:1.5'], ['B♭', '♭VII', 'D4+F4+Bb4:1.5'], ['E♭', '♭III', 'Eb4+G4+Bb4:1.5'])], ['Cadencia épica', '<b>♭VI – ♭VII – I</b>: muy usada en rock, cine y videojuegos.', C_(['A♭', '♭VI', 'C4+Eb4+Ab4:1.5'], ['B♭', '♭VII', 'D4+F4+Bb4:1.5'], ['C', 'I', 'E4+G4+C5:3'])], ['La tercera de picardía', 'Al revés: una obra en menor que termina en acorde <b>mayor</b>.', C_(['Cm', 'i', 'C4+Eb4+G4:1.5'], ['G7', 'V7', 'B3+D4+F4+G4:1.5'], ['C', 'I', 'C4+E4+G4:3'])]],
      g: [q.bor(), q.bor(), F(['¿De dónde vienen los acordes de intercambio modal?', 'De la tonalidad paralela', 'De la relativa', 'De la dominante', 'De la escala cromática'], ['En Do mayor, ¿qué acorde es Fm?', 'iv prestado', 'ii', 'V7/IV', 'vi'], ['¿Qué es la tercera de picardía?', 'Terminar en mayor una obra menor', 'Una 3ª desafinada', 'Tres acordes seguidos', 'Omitir la 3ª'], ['La cadencia ♭VI – ♭VII – I en Do es…', 'A♭ B♭ C', 'A B C', 'F G C', 'E♭ F C'], ['¿Qué nota cambia entre IV y iv?', 'La 3ª del acorde baja', 'La 5ª sube', 'La fundamental baja', 'Ninguna'])]
    }, {
      n: 'Napolitano y sextas aumentadas',
      s: [['El acorde napolitano', 'Es el acorde mayor sobre el <b>2º grado bajado</b> (♭II), casi siempre en 1ª inversión. Prepara la dominante.', C_(['Cm', 'i', 'C4+Eb4+G4:1.5'], ['D♭/F', '♭II⁶', 'F3+Db4+Ab4:1.5'], ['G7', 'V7', 'G3+B3+D4+F4:1.5'], ['Cm', 'i', 'G3+C4+Eb4:3'])], ['La sexta aumentada', 'Entre <b>♭6 y ♯4</b> hay una 6ª aumentada. Ambas notas resuelven hacia afuera, a la octava del 5º grado.', S_([['Ab4', 'F#5'], ['G4', 'G5']], {
        lab: ['6ª aum.', 'octava'],
        cw: 60
      })], ['Tres nacionalidades', '<b>Italiana</b>: 3 notas. <b>Francesa</b>: agrega el 2º grado. <b>Alemana</b>: agrega el ♭3 y suena como un acorde 7.', C_(['Italiana', 'La♭ Do Fa♯', 'Ab3+C4+F#4:1.5 G3+B3+G4:1.5'], ['Francesa', 'La♭ Do Re Fa♯', 'Ab3+C4+D4+F#4:1.5 G3+B3+D4+G4:1.5'], ['Alemana', 'La♭ Do Mi♭ Fa♯', 'Ab3+C4+Eb4+F#4:1.5 G3+B3+D4+G4:1.5'])], ['Ambigüedad útil', 'La alemana suena igual que <b>A♭7</b>. Eso permite saltar a tonalidades lejanas.', C_(['Alemana → V', 'Hacia Sol', 'Ab3+C4+Eb4+F#4:1.5 G3+B3+D4+G4:2'], ['A♭7 → I', 'Hacia Re♭', 'Ab3+C4+Eb4+Gb4:1.5 Ab3+Db4+F4:2'])]],
      g: [q.a6(), q.a6(), q.bor(), F(['¿Sobre qué grado se construye el napolitano?', '♭II', '♭VI', 'IV', '♭VII'], ['¿En qué posición suele aparecer el napolitano?', '1ª inversión', 'Estado fundamental', '2ª inversión', '3ª inversión'], ['La sexta aumentada resuelve normalmente a…', 'V', 'IV', 'ii', '♭II'], ['¿Qué sexta aumentada tiene solo tres notas distintas?', 'Italiana', 'Francesa', 'Alemana', 'Napolitana'], ['¿Qué sexta aumentada suena como un acorde 7?', 'Alemana', 'Francesa', 'Italiana', 'Ninguna'], ['¿Cuál es el napolitano en La menor?', 'B♭', 'B', 'C', 'E♭'], ['¿Cuál es el napolitano en Do menor?', 'D♭', 'D', 'E♭', 'A♭'], ['¿Cuál es el napolitano en Mi menor?', 'F', 'F♯', 'G', 'D'])]
    }, {
      n: 'Sustitución tritonal',
      s: [['Dos dominantes, un tritono', 'G7 y D♭7 comparten el mismo tritono: <b>Si/Do♭ y Fa</b>. Por eso se pueden intercambiar.', C_(['G7', 'Si – Fa', 'G3+B3+F4:2'], ['D♭7', 'Fa – Do♭', 'Db3+F3+B3:2'], ['Tritono', 'Lo común', 'F4+B4:2'])], ['Bajo cromático', 'ii – V – I se vuelve <b>ii – ♭II7 – I</b>: Dm7 – D♭7 – Cmaj7. El bajo baja por semitonos.', C_(['Dm7', 'ii', 'D3+F4+A4+C5:1.5'], ['D♭7', '♭II7', 'Db3+F4+Ab4+B4:1.5'], ['Cmaj7', 'I', 'C3+E4+G4+B4:3'])], ['La regla', 'Reemplaza cualquier dominante por la que está a un <b>tritono</b> (6 semitonos). C7 ↔ G♭7, A7 ↔ E♭7.', C_(['C7', '', 'C4+E4+G4+Bb4:2'], ['G♭7', '', 'Bb3+Db4+E4+Gb4:2'])], ['Qué escala usar', 'Sobre el sustituto suena bien la <b>lidia dominante</b>: mixolidia con ♯4.', T_('C4', 'lidia dominante')]],
      g: [q.trit(), q.trit(), q.dosV(), F(['¿Qué comparten G7 y D♭7?', 'El tritono', 'La fundamental', 'La 5ª', 'La armadura'], ['¿A qué distancia está el sustituto tritonal?', '6 semitonos', '5 semitonos', '7 semitonos', '4 semitonos'], ['¿Qué movimiento logra el bajo en ii – ♭II7 – I?', 'Cromático descendente', 'Por quintas', 'Por terceras', 'Ascendente'], ['¿Qué escala se usa sobre el sustituto tritonal?', 'Lidia dominante', 'Menor natural', 'Frigia', 'Mayor'], ['El sustituto tritonal de A7 es…', 'E♭7', 'E7', 'D7', 'B♭7'], ['El sustituto tritonal de C7 es…', 'G♭7', 'G7', 'F7', 'A♭7'])]
    }, {
      n: 'Práctica: acordes cromáticos',
      p: 1,
      s: [['Del IV al iv', 'Baja un semitono la 3ª de Fa (La → La♭) y siente el <b>cambio de luz</b>.', C_(['F', 'IV', 'C4+F4+A4:1.5'], ['Fm', 'iv', 'C4+F4+Ab4:1.5'], ['C', 'I', 'C4+E4+G4:3'])], ['Prueba prestados', 'Toca los acordes en orden.', null, PG.lista(function () {
        return prestado();
      })], ['Prueba el sustituto', 'La dominante y su sustituto tritonal.', null, PG.lista(function () {
        return sustit();
      })]],
      g: [PG.lista(function () {
        return prestado();
      }), PG.lista(function () {
        return sustit();
      }), PG.lista(function () {
        return prestado();
      }), PG.lista(function () {
        return domSec();
      })]
    }]
  }, {
    n: 'Modulación, forma y contrapunto',
    l: [{
      n: 'Modulación',
      s: [['Cambiar de casa', '<b>Modular</b> es pasar a otra tonalidad y confirmarla con una cadencia.', C_(['En Do', 'C F G C', 'C4+E4+G4 C4+F4+A4 B3+D4+G4 C4+E4+G4'], ['Hacia Sol', 'Am D7 G', 'C4+E4+A4 C4+D4+F#4+A4 B3+D4+G4:2'])], ['Acorde pivote', 'Un acorde que pertenece a <b>ambas</b> tonalidades sirve de puente. Am es vi en Do y ii en Sol.', C_(['C', 'I de Do', 'C4+E4+G4:1.3'], ['Am', 'vi = ii', 'C4+E4+A4:1.3'], ['D7', 'V7 de Sol', 'C4+D4+F#4+A4:1.3'], ['G', 'I de Sol', 'B3+D4+G4:2.5'])], ['Tonalidades vecinas', 'Las que difieren en <b>una</b> alteración: la dominante, la subdominante y las relativas.', {
        k: 'circ',
        hi: ['F', 'C', 'G']
      }], ['Otros caminos', '<b>Directa</b>: salto sin preparación, típico del último coro. <b>Cromática</b>: por un acorde alterado. <b>Enarmónica</b>: reinterpretar un dim7 o una sexta alemana.', C_(['Directa', 'Sube un semitono', 'C4+E4+G4 B3+D4+G4 C4+E4+G4:1.5 Db4+F4+Ab4:2.5'])]],
      g: [q.piv(), q.piv(), q.piv(), F(['¿Qué es modular?', 'Cambiar de tonalidad', 'Cambiar de compás', 'Tocar más fuerte', 'Repetir un tema'], ['¿Qué es un acorde pivote?', 'El que pertenece a ambas tonalidades', 'El último acorde', 'Un acorde sin 3ª', 'La dominante'], ['Las tonalidades vecinas difieren en…', 'Una alteración', 'Tres alteraciones', 'Siete alteraciones', 'Ninguna, siempre'], ['Subir de golpe un semitono en el último coro es modulación…', 'Directa', 'Por pivote', 'Enarmónica', 'Imposible'], ['¿Cuál es vecina de Do mayor?', 'Sol mayor', 'Fa♯ mayor', 'Re♭ mayor', 'Si mayor'], ['Reinterpretar un dim7 para cambiar de tonalidad es modulación…', 'Enarmónica', 'Directa', 'Plagal', 'Modal'], ['¿Qué confirma una nueva tonalidad?', 'Una cadencia en ella', 'Un silencio', 'Un crescendo', 'Una nota larga'])]
    }, {
      n: 'Forma musical',
      s: [['Motivo, frase y período', 'El <b>motivo</b> es la idea más corta. Varios forman una <b>frase</b>, y dos frases (pregunta y respuesta) un <b>período</b>.', C_(['Motivo', 'Idea corta', 'E4:.5 G4:.5 E4'], ['Pregunta', 'Termina en V', 'E4:.5 G4:.5 E4 C4:.5 E4:.5 D4:2'], ['Respuesta', 'Termina en I', 'E4:.5 G4:.5 E4 D4:.5 B3:.5 C4:2'])], ['Binaria y ternaria', '<b>A B</b>: dos partes. <b>A B A</b>: contraste y regreso. El <b>rondó</b> repite el tema: A B A C A.', _objectSpread(_objectSpread({}, C_(['A', 'Tema', 'C4 E4 G4 E4'], ['B', 'Contraste', 'A4 F4 D4 F4'], ['A', 'Regreso', 'C4 E4 G4 E4'], ['C', 'Otro contraste', 'A4 C5 A4 E4'], ['A', 'Regreso', 'C4 E4 G4 C4'])), {}, {
        cols: 5
      })], ['La forma sonata', '<b>Exposición</b> (dos temas en distinta tonalidad), <b>desarrollo</b> (los transforma) y <b>reexposición</b> (ambos en la tónica).', C_(['Exposición', 'Tema 1 en I, tema 2 en V'], ['Desarrollo', 'Modula y transforma'], ['Reexposición', 'Todo en I'])], ['La canción', 'Verso, pre-coro, <b>coro</b> y <b>puente</b>. El estándar de jazz clásico es A A B A de 32 compases.', C_(['Verso', 'Cuenta la historia'], ['Pre-coro', 'Sube la tensión'], ['Coro', 'Idea central'], ['Puente', 'Contraste'])]],
      g: [F(['¿Cuál es la idea musical más corta reconocible?', 'Motivo', 'Frase', 'Período', 'Movimiento'], ['¿Qué forma es A B A?', 'Ternaria', 'Binaria', 'Rondó', 'Sonata'], ['¿Qué forma es A B?', 'Binaria', 'Ternaria', 'Rondó', 'Fuga'], ['¿Qué forma es A B A C A?', 'Rondó', 'Binaria', 'Sonata', 'Canon']), F(['¿Qué sección de la sonata presenta los temas?', 'Exposición', 'Desarrollo', 'Reexposición', 'Coda'], ['¿Qué sección de la sonata transforma los temas?', 'Desarrollo', 'Exposición', 'Reexposición', 'Introducción'], ['En la reexposición, ambos temas aparecen en…', 'La tónica', 'La dominante', 'La relativa', 'Modo menor siempre'], ['En una sonata en modo mayor, el segundo tema suele ir en…', 'La dominante', 'La tónica', 'La subdominante', 'La sensible']), F(['¿Qué sección da contraste en una canción pop?', 'Puente', 'Coro', 'Verso', 'Introducción'], ['¿Qué sección repite la idea central de la canción?', 'Coro', 'Verso', 'Puente', 'Pre-coro'], ['¿Cuántos compases tiene la forma A A B A clásica del jazz?', '32', '12', '24', '64'], ['Pregunta y respuesta forman un…', 'Período', 'Motivo', 'Acorde', 'Compás'], ['La frase «pregunta» suele terminar en…', 'V (semicadencia)', 'I (auténtica)', 'IV (plagal)', 'Silencio']), F(['¿Cómo se llama la sección final que cierra una obra?', 'Coda', 'Puente', 'Motivo', 'Exposición'], ['¿Qué es un tema con variaciones?', 'Un tema que se repite transformado', 'Dos temas a la vez', 'Un tema sin ritmo', 'Una canción sin coro'], ['¿Qué indica «D.C. al Fine»?', 'Volver al inicio y terminar en Fine', 'Terminar de inmediato', 'Repetir el coro', 'Tocar más lento'], ['¿Qué indica «Dal Segno»?', 'Volver al signo', 'Volver al inicio', 'Ir a la coda', 'Tocar suave'], ['¿Qué es una suite barroca?', 'Un conjunto de danzas', 'Una ópera corta', 'Un solo de órgano', 'Una misa'], ['¿Qué es una introducción?', 'La sección que prepara el tema', 'El final', 'El contraste', 'La repetición del coro']), q.cad(KM5)]
    }, {
      n: 'Contrapunto',
      s: [['Melodías que conversan', 'El <b>contrapunto</b> combina melodías independientes que suenan bien juntas.', C_(['Voz 1', 'Arriba', 'E4 F4 G4 E4:2'], ['Voz 2', 'Abajo', 'C4 B3 G3 C4:2'], ['Juntas', 'Contrapunto', 'C4+E4 B3+F4 G3+G4 C4+E4:2'])], ['Las especies', '1ª: nota contra nota. 2ª: dos contra una. 3ª: cuatro contra una. 4ª: con <b>retardos</b>. 5ª: florido, mezcla todas.', C_(['1ª', '1 contra 1'], ['2ª', '2 contra 1'], ['3ª', '4 contra 1'], ['4ª', 'Retardos'], ['5ª', 'Florido'])], ['Canon e imitación', 'En el <b>canon</b>, la segunda voz copia exactamente a la primera, un poco después.', C_(['Canon', 'Entra 2 tiempos después', 'C4 D4 E4+C4 C4+D4 E4+E4 F4+C4 G4+E4:1 F4 G4:2'])], ['La fuga', 'Un <b>sujeto</b> aparece en una voz; la <b>respuesta</b> lo imita en la dominante mientras la primera hace el <b>contrasujeto</b>.', C_(['Sujeto', 'En la tónica', 'C4 E4 G4:.5 F4:.5 E4'], ['Respuesta', 'En la dominante', 'G4 B4 D5:.5 C5:.5 B4'], ['Episodio', 'Conecta entradas', 'E4:.5 D4:.5 D4:.5 C4:.5 C4:.5 B3:.5 C4'])]],
      g: [q.mov(), q.mov(), q.ivInv(), F(['¿Qué es el contrapunto?', 'Combinar melodías independientes', 'Tocar acordes en bloque', 'Repetir una nota', 'Tocar sin ritmo'], ['¿Qué especie es nota contra nota?', '1ª', '2ª', '3ª', '4ª'], ['¿Qué especie trabaja los retardos?', '4ª', '1ª', '2ª', '3ª'], ['¿Qué especie usa cuatro notas contra una?', '3ª', '2ª', '4ª', '5ª'], ['¿Cómo se llama la 5ª especie?', 'Florido', 'Simple', 'Doble', 'Libre'], ['La copia exacta de una voz por otra es un…', 'Canon', 'Rondó', 'Coral', 'Ostinato'], ['¿Cómo se llama el tema principal de una fuga?', 'Sujeto', 'Coro', 'Motivo pedal', 'Episodio'], ['¿En qué grado se imita la respuesta de una fuga?', 'La dominante', 'La mediante', 'La sensible', 'La supertónica'], ['¿Qué compositor es el gran referente de la fuga?', 'Bach', 'Debussy', 'Chopin', 'Verdi'], ['¿Qué intervalo se trata como disonancia en contrapunto estricto?', '7ª', '3ª', '6ª', '8ª'])]
    }, {
      n: 'Práctica: modular en el piano',
      p: 1,
      s: [['ii – V – I como llave', 'Para llegar a cualquier tonalidad, toca su <b>ii – V7 – I</b>. En Sol: Am – D7 – G.', C_(['Am', 'ii', 'C4+E4+A4:1.5'], ['D7', 'V7', 'C4+D4+F#4+A4:1.5'], ['G', 'I', 'B3+D4+G4:3'])], ['Prueba', 'Toca los tres acordes. Vale cualquier inversión.', null, PG.lista(function () {
        return iiVI(0);
      })], ['Con pivote', 'Sale de una tonalidad y llega a otra.', null, PG.lista(function () {
        return modul();
      })]],
      g: [PG.lista(function () {
        return iiVI(0);
      }), PG.lista(function () {
        return modul();
      }), PG.gr(KM.slice(0, 8), [[1, 4, 0], [0, 5, 1, 4]])]
    }]
  }, {
    n: 'Jazz y lenguajes modernos',
    l: [{
      n: 'ii – V – I y acordes alterados',
      s: [['El motor del jazz', '<b>Dm7 – G7 – Cmaj7</b>. En menor: <b>Dm7♭5 – G7♭9 – Cm</b>.', C_(['Mayor', 'ii – V – I', 'C4+D4+F4+A4:1.5 B3+D4+F4+G4:1.5 B3+C4+E4+G4:2.5'], ['Menor', 'iiø – V – i', 'C4+D4+F4+Ab4:1.5 B3+D4+F4+Ab4:1.5 C4+Eb4+G4:2.5'])], ['Alterar la dominante', 'Se tensa con <b>♭9, ♯9, ♯11 o ♭13</b>. Más tensión, mejor resolución.', C_(['G7', 'Normal', 'G3+B3+D4+F4:2'], ['G7♭9', '♭9', 'G3+B3+F4+Ab4:2'], ['G7♯9', '♯9', 'G3+B3+F4+A#4:2'], ['C', 'Llegada', 'G3+C4+E4:2.5'])], ['Notas guía', 'La 3ª y la 7ª de cada acorde se conectan por <b>semitono o nota común</b>: Fa–Do, Fa–Si, Mi–Si.', C_(['Dm7', 'Fa – Do', 'D3+F4+C5:1.8'], ['G7', 'Fa – Si', 'G3+F4+B4:1.8'], ['Cmaj7', 'Mi – Si', 'C3+E4+B4:3'])]],
      g: [q.dosV(), q.dosV(), q.altNota(), q.chN(['7b9', '7#9', 9], .2), F(['En un ii – V – I, ¿cuáles son las notas guía?', '3ª y 7ª', '1ª y 5ª', '5ª y 9ª', '9ª y 13ª'], ['¿Qué acorde es el ii en modo menor?', 'm7♭5', 'maj7', '7', '6'], ['¿Para qué se altera una dominante?', 'Para aumentar la tensión', 'Para quitar la tensión', 'Para cambiar el compás', 'Para bajar el volumen'])]
    }, {
      n: 'Escalas para improvisar',
      s: [['Hijas de la menor melódica', 'Desde su 4º grado nace la <b>lidia dominante</b>; desde el 7º, la <b>alterada</b>.', C_(['Do menor melódica', 'Origen', {
        s: 'C4 D4 Eb4 F4 G4 A4 B4 C5',
        bpm: 180
      }], ['Fa lidia dominante', 'Desde Fa', {
        s: 'F4 G4 A4 B4 C5 D5 Eb5 F5',
        bpm: 180
      }], ['Si alterada', 'Desde Si', {
        s: 'B4 C5 D5 Eb5 F5 G5 A5 B5',
        bpm: 180
      }])], ['La escala alterada', 'Contiene <b>♭9, ♯9, ♯11 y ♭13</b>. Se usa sobre V7 que resuelve a menor. Truco: toca la menor melódica un semitono arriba.', T_('B4', 'alterada')], ['Qué escala para qué acorde', 'm7: dórica. 7: mixolidia. 7 no resolutivo: lidia dominante. 7alt: alterada. m7♭5: locria. dim7: disminuida.', C_(['m7', 'Dórica', 'D4+F4+A4+C5:1.5'], ['7♯11', 'Lidia dominante', 'C4+E4+Bb4+F#5:1.5'], ['7alt', 'Alterada', 'G3+B3+F4+Bb4+Eb5:1.5'], ['m7♭5', 'Locria', 'B3+D4+F4+A4:1.5'])]],
      g: [q.scId(['lidia dominante', 'mixolidia', 'lidia', 'menor melódica'], ['C', 'D', 'F', 'G', 'A', 'Bb']), q.scMiss(['lidia dominante', 'menor melódica'], ['C', 'D', 'F', 'G', 'A', 'E']), q.scMiss(['alterada'], ['B', 'E', 'A', 'F#', 'C#']), F(['¿Qué escala se usa sobre un acorde m7 (ii)?', 'Dórica', 'Lidia', 'Alterada', 'Frigia'], ['¿Qué escala se usa sobre 7alt?', 'Alterada', 'Mixolidia', 'Mayor', 'Dórica'], ['¿Qué escala se usa sobre m7♭5?', 'Locria', 'Lidia', 'Mixolidia', 'Mayor'], ['La escala alterada de Sol es la menor melódica de…', 'La♭', 'Sol', 'Do', 'Fa'], ['¿Desde qué grado de la menor melódica nace la lidia dominante?', '4º', '5º', '7º', '2º'], ['¿Desde qué grado de la menor melódica nace la alterada?', '7º', '4º', '3º', '6º'])]
    }, {
      n: 'Más allá de la tonalidad',
      s: [['Armonía cuartal', 'Acordes por <b>cuartas</b> en vez de terceras. Suenan abiertos y modernos.', AC_([['D4', 'G4', 'C5'], ['E4', 'A4', 'D5']], ['Re Sol Do', 'Mi La Re'], {
        cw: 70
      })], ['Clusters y poliacordes', 'Un <b>cluster</b> junta notas vecinas. Un <b>poliacorde</b> superpone dos acordes: Re sobre Do.', C_(['Cluster', 'Do Re Mi Fa', 'C4+D4+E4+F4:2.5'], ['Poliacorde', 'D / C', 'C3+E3+G3+D4+F#4+A4:2.5'])], ['Dodecafonismo', 'Schoenberg ordenó los 12 sonidos en una <b>serie</b>: ninguno se repite hasta que suenan todos. Se transforma por retrogradación e inversión.', C_(['Serie', '12 sonidos', {
        s: 'E4 F4 G4 C#4 F#4 D#4 G#4 D4 B4 C5 A4 A#4',
        bpm: 150
      }])], ['Minimalismo y politonalidad', 'El <b>minimalismo</b> repite patrones que cambian lentamente. La <b>politonalidad</b> usa dos tonalidades a la vez.', C_(['Patrón', 'Minimalismo', {
        s: 'E4 B4 E5 B4 E4 B4 E5 B4 E4 C5 E5 C5 E4 C5 E5 C5',
        bpm: 260
      }], ['Do + Fa♯', 'Politonalidad', 'C4+E4+G4+F#5+A#5:3'])]],
      g: [q.quart(), q.quart(), F(['La armonía cuartal se construye con…', 'Cuartas', 'Terceras', 'Segundas', 'Octavas'], ['¿Qué es un cluster?', 'Un grupo de notas vecinas', 'Un acorde mayor', 'Una escala', 'Un silencio'], ['¿Qué es un poliacorde?', 'Dos acordes superpuestos', 'Un acorde muy largo', 'Un acorde sin 3ª', 'Un arpegio']), F(['¿Quién creó el método dodecafónico?', 'Schoenberg', 'Mozart', 'Ravel', 'Wagner'], ['¿Cuántos sonidos tiene una serie dodecafónica?', '12', '7', '8', '10'], ['Tocar la serie al revés es…', 'Retrogradación', 'Inversión', 'Transporte', 'Aumentación'], ['En la inversión de una serie, los intervalos que suben…', 'Bajan', 'Suben más', 'Se quedan igual', 'Se eliminan']), F(['¿Qué estilo usa patrones que cambian lentamente?', 'Minimalismo', 'Barroco', 'Serialismo', 'Romanticismo'], ['¿Qué es la politonalidad?', 'Dos tonalidades a la vez', 'Ausencia de ritmo', 'Muchos instrumentos', 'Una sola tonalidad'], ['¿Qué es la atonalidad?', 'Música sin centro tonal', 'Música sin notas', 'Música sin compás', 'Música muy suave'], ['¿Qué compositor se asocia al minimalismo?', 'Philip Glass', 'Beethoven', 'Bach', 'Schubert']), q.altNota()]
    }, {
      n: 'Práctica: lenguaje de jazz',
      p: 1,
      s: [['ii – V – I con séptimas', 'Mantén la mano quieta: solo se mueven <b>una o dos</b> notas entre cada acorde.', C_(['Dm7', 'Do Re Fa La', 'C4+D4+F4+A4:1.5'], ['G7', 'Si Re Fa Sol', 'B3+D4+F4+G4:1.5'], ['Cmaj7', 'Si Do Mi Sol', 'B3+C4+E4+G4:3'])], ['Prueba', 'Tres acordes de cuatro notas.', null, PG.lista(function () {
        return iiVI(1);
      })], ['Prueba una escala', 'Lidia dominante: mayor con ♯4 y ♭7.', null, PG.esc(['lidia dominante'], ['C', 'F', 'G'])]],
      g: [PG.lista(function () {
        return iiVI(1);
      }), PG.esc(['lidia dominante', 'menor melódica'], ['C', 'D', 'F', 'G', 'A']), PG.ac(['m7b5', 'dim7', 7, 'maj7', 'm7'], .2), PG.lista(function () {
        return sustit();
      })]
    }]
  }]
}];

/* ---------- progresiones para los ejercicios prácticos ---------- */
function domSec() {
  var t = pick(['C', 'G', 'F', 'D']),
    d = ri(1, 5),
    c = deg(t, d);
  return {
    q: "En ".concat(lat(t), " mayor, toca V7/").concat(c.rom, " y resuelve en ").concat(c.rom),
    c: [chord(up(c.root, 4, 7), '7'), c.ns],
    lab: [usa(up(c.root, 4, 7)) + '7', cSym(c.root, c.q)]
  };
}
function prestado() {
  var t = pick(['C', 'G', 'D', 'F', 'A']),
    L = [['IV – iv – I', [[3, 5, 'M'], [3, 5, 'm'], [0, 0, 'M']]], ['♭VI – ♭VII – I', [[5, 8, 'M'], [6, 10, 'M'], [0, 0, 'M']]], ['I – ♭III – IV', [[0, 0, 'M'], [2, 3, 'M'], [3, 5, 'M']]], ['I – ♭VII – IV', [[0, 0, 'M'], [6, 10, 'M'], [3, 5, 'M']]], ['♭II – V – I', [[1, 1, 'M'], [4, 7, 'M'], [0, 0, 'M']]]],
    _pick = pick(L),
    _pick2 = _slicedToArray(_pick, 2),
    n = _pick2[0],
    p = _pick2[1];
  return {
    q: "En ".concat(lat(t), " mayor, toca ").concat(n),
    c: p.map(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 3),
        a = _ref2[0],
        b = _ref2[1],
        k = _ref2[2];
      return chord(up(t, a, b), k);
    }),
    lab: p.map(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 3),
        a = _ref4[0],
        b = _ref4[1],
        k = _ref4[2];
      return cSym(up(t, a, b), k);
    })
  };
}
function sustit() {
  var t = pick(['C', 'G', 'D', 'F', 'Bb', 'A']),
    v = up(t, 4, 7),
    s = up(t, 1, 1);
  if (!nice(s)) return null;
  return ri(0, 1) ? {
    q: "Toca ".concat(usa(v), "7 y luego su sustituto tritonal"),
    c: [chord(v, '7'), chord(s, '7')],
    lab: [usa(v) + '7', usa(s) + '7']
  } : {
    q: "En ".concat(lat(t), ", toca el sustituto tritonal de V7 y resuelve en I"),
    c: [chord(s, '7'), chord(t, 'M')],
    lab: [usa(s) + '7', usa(t)]
  };
}
function iiVI(sev) {
  var t = pick(KM.slice(0, 9)),
    a = up(t, 1, 2),
    b = up(t, 4, 7);
  return {
    q: "Toca ii \u2013 V7 \u2013 I en ".concat(lat(t), " mayor").concat(sev ? ', todos con séptima' : ''),
    c: [chord(a, sev ? 'm7' : 'm'), chord(b, '7'), chord(t, sev ? 'maj7' : 'M')],
    lab: [usa(a) + (sev ? 'm7' : 'm'), usa(b) + '7', usa(t) + (sev ? 'maj7' : '')]
  };
}
function modul() {
  var t = pick(['C', 'G', 'D', 'F', 'Bb']),
    u = up(t, 4, 7),
    a = up(t, 5, 9),
    b = up(u, 4, 7);
  return {
    q: "Modula de ".concat(lat(t), " a ").concat(lat(u), ": toca I, el pivote ").concat(usa(a), "m, ").concat(usa(b), "7 y ").concat(usa(u)),
    c: [chord(t), chord(a, 'm'), chord(b, '7'), chord(u)],
    lab: [usa(t), usa(a) + 'm', usa(b) + '7', usa(u)]
  };
}

/* identificadores estables: nivel.unidad.lección */
TEORIA.forEach(function (L, i) {
  L.i = i;
  L.u.forEach(function (U, j) {
    U.id = "".concat(i, ".").concat(j);
    U.i = j;
    U.lv = i;
    U.l.forEach(function (l, k) {
      l.id = "".concat(i, ".").concat(j, ".").concat(k);
      l.i = k;
      l.un = U;
    });
  });
});