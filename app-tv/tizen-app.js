/* Solo para la app de TV: la tecla Atrás del remoto en la pantalla principal cierra la app.
   Además pide a la TV que entregue todas las teclas que pueda (botones de colores, multimedia, números),
   por si un control Bluetooth llega como alguna de ellas: la página «Probar el control» las muestra. */
(function () {
  try {
    var keys = tizen.tvinputdevice.getSupportedKeys();
    for (var i = 0; i < keys.length; i++) { if (/Volume|Power|Exit|Source|Menu|Tools|Info|Search|Caption|Teletext|Guide|Extra/.test(keys[i].name)) continue; try { tizen.tvinputdevice.registerKey(keys[i].name); } catch (er) { } }
  } catch (e) { }
  var home = /(^|\/)(index\.html)?$/.test(location.pathname);
  document.addEventListener('keydown', function (e) {
    if (e.keyCode !== 10009 || !home) return;
    try { tizen.application.getCurrentApplication().exit(); } catch (er) { }
  });
})();
