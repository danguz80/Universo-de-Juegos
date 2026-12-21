/* Solo para la app de TV: la tecla Atrás del remoto en la pantalla principal cierra la app. */
(function () {
  var home = /(^|\/)(index\.html)?$/.test(location.pathname);
  document.addEventListener('keydown', function (e) {
    if (e.keyCode !== 10009 || !home) return;
    try { tizen.application.getCurrentApplication().exit(); } catch (er) { }
  });
})();
