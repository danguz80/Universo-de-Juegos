# Universo de Juegos

Juegos para jugar en familia en la TV o en el celular:

- **Expedición Isla Chispa**: etapas de plataformas, memoria, acertijos y minijuegos.
- **Geografía, banderas y fútbol**: trivia con 12 temas.

Se juega en: https://danguz80.github.io/universo-de-juegos/

## Archivos

- En la raíz está la versión publicada, adaptada a navegadores antiguos como el de algunos televisores.
- `fuente/` tiene el código original.
- `herramientas/build.js` genera la versión publicada a partir de `fuente/`:

```bash
cd herramientas && npm install && node build.js ../fuente ..
```

Los puntajes se guardan solo en el navegador donde se juega.
