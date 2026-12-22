/* Arma la app para TV Samsung (Tizen) a partir de la versión publicada.
   Uso, desde la raíz del repositorio:  node herramientas/app-tv.js
   Resultado: la carpeta app-tv/ (proyecto sin firmar). La firma e instalación se hacen
   con Tizen Studio en el computador: ver app-tv/LEEME.md. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'app-tv');
const SITE = 'https://danguz80.github.io/Universo-de-Juegos/';
const SKIP = new Set([]);
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const files = fs.readdirSync(ROOT).filter(f => /\.(html|js|png)$/.test(f) && !SKIP.has(f));
for (const f of files) {
  let t = fs.readFileSync(path.join(ROOT, f));
  if (f.endsWith('.html')) {
    let h = t.toString('utf8');
    /* preguntas: primero las del sitio (se actualizan cada mes); sin internet, las que trae la app */
    h = h.replace('<script src="preguntas.js"></script>', `<script src="${SITE}preguntas.js"></script>\n<script>if (!window.PREGUNTAS) document.write('<script src="preguntas.js"><\\/script>');</script>`);
    h = h.replace('<script src="preguntas-musica.js"></script>', `<script src="${SITE}preguntas-musica.js"></script>\n<script>if (!window.PREGUNTAS_MUSICA) document.write('<script src="preguntas-musica.js"><\\/script>');</script>`);
    h = h.replace('</body>', '<script src="tizen-app.js"></script>\n</body>');
    t = h;
  }
  fs.writeFileSync(path.join(OUT, f), t);
}
fs.writeFileSync(path.join(OUT, 'tizen-app.js'), `/* Solo para la app de TV: la tecla Atrás del remoto en la pantalla principal cierra la app.
   Además pide a la TV que entregue todas las teclas que pueda (botones de colores, multimedia, números),
   por si un control Bluetooth llega como alguna de ellas: la página «Probar el control» las muestra. */
(function () {
  try {
    var keys = tizen.tvinputdevice.getSupportedKeys();
    for (var i = 0; i < keys.length; i++) { if (/Volume|Power|Exit|Source|Menu|Tools|Info|Search|Caption|Teletext|Guide|Extra/.test(keys[i].name)) continue; try { tizen.tvinputdevice.registerKey(keys[i].name); } catch (er) { } }
  } catch (e) { }
  var home = /(^|\\/)(index\\.html)?$/.test(location.pathname);
  document.addEventListener('keydown', function (e) {
    if (e.keyCode !== 10009 || !home) return;
    try { tizen.application.getCurrentApplication().exit(); } catch (er) { }
  });
})();
`);
fs.copyFileSync(path.join(__dirname, 'app-tv', 'icon.png'), path.join(OUT, 'icon.png'));
fs.writeFileSync(path.join(OUT, 'config.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<widget xmlns="http://www.w3.org/ns/widgets" xmlns:tizen="http://tizen.org/ns/widgets" id="https://danguz80.github.io/Universo-de-Juegos" version="1.0.0" viewmodes="maximized">
  <tizen:application id="UnivJuego1.UniversoDeJuegos" package="UnivJuego1" required_version="2.3"/>
  <content src="index.html"/>
  <feature name="http://tizen.org/feature/screen.size.all"/>
  <icon src="icon.png"/>
  <name>Universo de Juegos</name>
  <tizen:profile name="tv-samsung"/>
  <tizen:privilege name="http://tizen.org/privilege/internet"/>
  <tizen:privilege name="http://tizen.org/privilege/tv.inputdevice"/>
  <access origin="*" subdomains="true"/>
  <tizen:setting screen-orientation="landscape" context-menu="disable" background-support="disable" encryption="disable" install-location="auto" hwkey-event="enable" pointing-device-support="disable"/>
</widget>
`);
fs.copyFileSync(path.join(__dirname, 'app-tv', 'LEEME.md'), path.join(OUT, 'LEEME.md'));
console.log('app-tv/:', fs.readdirSync(OUT).join(', '));
