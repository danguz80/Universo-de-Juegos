/* ---------- Botón Inicio (TV y computador) ----------
   El control de muchas TV no entrega la tecla Atrás a la página, así que el
   botón Inicio se elige con las flechas: ↑ desde la parte de arriba de cada
   pantalla lo marca y OK vuelve al Universo de Juegos. Durante una partida,
   mantener OK apretado 2 segundos abre la pausa, que también lleva al inicio.
   Cada juego llama a makeHome con sus propias funciones de dibujo y sonido. */
function makeHome(g) {
  var HOME = {
    f: false,
    hold: 0
  };
  var box = g.box,
    txt = g.txt,
    S = g.S,
    MOBILE = g.MOBILE,
    toUniverse = g.toUniverse;
  function homeReset() {
    HOME.f = false;
    HOME.hold = 0;
  }
  /* atTop: ↑ en esta pantalla lleva al botón Inicio. Devuelve true si usó la tecla. */
  function homeUpd(I, atTop) {
    if (MOBILE()) {
      HOME.f = false;
      return false;
    }
    if (HOME.f) {
      if (I.pok) {
        S.ok();
        toUniverse();
      } else if (I.pdown || I.pback) {
        HOME.f = false;
        S.move();
      }
      return true;
    }
    if (atTop && I.pup) {
      HOME.f = true;
      S.move();
      return true;
    }
    return false;
  }
  function houseIcon(x, y, s, col) {
    g.ctx.fillStyle = col;
    g.ctx.beginPath();
    g.ctx.moveTo(x - s, y - s * .05);
    g.ctx.lineTo(x, y - s * .95);
    g.ctx.lineTo(x + s, y - s * .05);
    g.ctx.closePath();
    g.ctx.fill();
    g.ctx.fillRect(x - s * .7, y - s * .1, s * 1.4, s * .95);
    g.ctx.fillStyle = col === '#fff' ? 'rgba(11,24,48,.9)' : '#ffd23f';
    g.ctx.fillRect(x - s * .2, y + s * .3, s * .4, s * .55);
  }
  function homeDraw() {
    if (MOBILE()) return;
    var x = 18,
      y = 16,
      w = 186,
      h = 54,
      f = HOME.f,
      k = f ? 1 + Math.sin(g.now * 6) * .04 : 1;
    g.ctx.save();
    g.ctx.translate(x + w / 2, y + h / 2);
    g.ctx.scale(k, k);
    g.ctx.translate(-x - w / 2, -y - h / 2);
    box(x, y + 4, w, h, 27, 'rgba(0,0,0,.25)');
    box(x, y, w, h, 27, f ? '#ffd23f' : 'rgba(11,24,48,.82)', f ? '#fff' : 'rgba(255,255,255,.6)', f ? 5 : 3);
    var ink = f ? '#173b6c' : '#fff';
    houseIcon(x + 36, y + h / 2 + 2, 15, ink);
    txt(f ? 'Inicio' : '↑ Inicio', x + 112, y + h / 2 + 2, 28, ink);
    g.ctx.restore();
    if (f) txt('OK: volver al inicio · ↓: seguir aquí', x, y + h + 26, 22, '#fff', 'left', ['rgba(0,0,0,.55)', 6]);
    hit(x, y, w, h, function () {
      S.ok();
      toUniverse();
    }, 6);
  }
  /* En partida: mantener OK 2 segundos pausa. Devuelve true el instante en que pausa. */
  function holdToPause(dt, I) {
    if (MOBILE()) {
      HOME.hold = 0;
      return false;
    }
    HOME.hold = I.ok ? HOME.hold + dt : 0;
    if (HOME.hold >= 2) {
      HOME.hold = 0;
      return true;
    }
    return false;
  }
  function holdDraw() {
    if (MOBILE() || HOME.hold < .5) return;
    var p = Math.min(1, (HOME.hold - .5) / 1.5),
      x = g.W / 2,
      y = g.H / 2,
      r = 70;
    g.ctx.fillStyle = 'rgba(10,15,30,.6)';
    g.ctx.beginPath();
    g.ctx.arc(x, y, r + 16, 0, 7);
    g.ctx.fill();
    g.ctx.lineWidth = 12;
    g.ctx.lineCap = 'round';
    g.ctx.strokeStyle = 'rgba(255,255,255,.25)';
    g.ctx.beginPath();
    g.ctx.arc(x, y, r, 0, 7);
    g.ctx.stroke();
    g.ctx.strokeStyle = '#ffd23f';
    g.ctx.beginPath();
    g.ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2);
    g.ctx.stroke();
    box(x - 17, y - 26, 12, 52, 3, '#fff');
    box(x + 5, y - 26, 12, 52, 3, '#fff');
    txt('Sigue apretando OK para pausar', x, y + r + 44, 26, '#fff', 'center', ['rgba(0,0,0,.6)', 7]);
  }
  return {
    HOME: HOME,
    homeReset: homeReset,
    homeUpd: homeUpd,
    homeDraw: homeDraw,
    holdToPause: holdToPause,
    holdDraw: holdDraw
  };
}