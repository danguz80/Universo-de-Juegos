# Universo de Juegos

Juegos para jugar en familia en la TV o en el celular:

- **Expedición Isla Chispa**: etapas de plataformas, memoria, acertijos y minijuegos.
- **Geografía, banderas y fútbol**: trivia con 12 temas.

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

Una tarea programada agrega preguntas nuevas una vez al mes.

Los puntajes y las preguntas ya vistas se guardan solo en el navegador donde se juega.
