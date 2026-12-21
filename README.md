# Universo de Juegos

Juegos para jugar en familia en la TV o en el celular:

- **Expedición Isla Chispa**: etapas de plataformas, memoria, acertijos y minijuegos.
- **Geografía, banderas y fútbol**: trivia con 12 temas.
- **Trivia musical**: 12 temas de teoría musical y oído (notas, notación latina y americana, intervalos, escalas, acordes, acordes de acompañamiento, números romanos, ritmo, nota desafinada, adivinar la nota y más), con sonidos de piano.

Se juega en: https://danguz80.github.io/Universo-de-Juegos/

## Archivos

- En la raíz está la versión publicada, adaptada a navegadores antiguos como el de algunos televisores.
- `fuente/` tiene el código original.
- `herramientas/build.js` genera la versión publicada a partir de `fuente/`:

```bash
cd herramientas && npm install && node build.js ../fuente ..
```

## Preguntas

El banco de preguntas de la trivia está en `fuente/preguntas.js`, con más de 100 preguntas por tema. Cada fila es `[dificultad (0 fácil, 1 difícil), pregunta, respuesta correcta, incorrecta, incorrecta, incorrecta]`. Después de editarlo, copia el archivo a la raíz (o vuelve a correr `build.js`).

Una tarea programada agrega preguntas nuevas a las dos trivias una vez al mes.

## Controles

Se juega con el control remoto, un teclado o controles de juego (estándar o Bluetooth genéricos). En TV cuyo navegador muestra una flecha (puntero), o con mouse, el juego pasa solo a «modo puntero»: los mismos botones en pantalla que en el celular. Vuelve al modo de flechas al usar las flechas. `control.html` (botón «Probar el control» en la pantalla principal) muestra qué teclas y botones recibe el navegador, útil si un control no responde.

La trivia musical tiene sus preguntas escritas en `fuente/preguntas-musica.js` (mismo formato, 235 preguntas). Además, `fuente/musica-core.js` genera preguntas nuevas en cada partida: notas en el pentagrama, intervalos, escalas, acordes y las preguntas con sonido.

Los puntajes y las preguntas ya vistas se guardan solo en el navegador donde se juega.

## App para TV Samsung

`app-tv/` es la versión instalable como app en TV Samsung (Tizen): sin puntero en pantalla, se juega con la cruz del remoto. Las instrucciones están en `app-tv/LEEME.md`. Para rearmarla después de cambiar los juegos: `node herramientas/app-tv.js`.
