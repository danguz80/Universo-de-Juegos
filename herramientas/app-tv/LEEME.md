# Universo de Juegos como app para TV Samsung

Esta carpeta es la app para TV Samsung (Tizen). Trae los tres juegos, así que funciona sin internet. Cada vez que se abre con internet, baja las preguntas más nuevas del sitio. En la app:

- No aparece el puntero: se juega con la cruz y OK del control remoto.
- La tecla Atrás (↩) del remoto sirve dentro de los juegos. En la pantalla principal, cierra la app.

Samsung no deja instalar apps propias desde la tienda sin publicarlas, así que se instala desde el Mac una sola vez. Toma unos 30 a 45 minutos. Los nombres de los menús pueden variar un poco según el modelo de TV y la versión de Tizen Studio.

## 1. Activar el modo desarrollador en la TV

1. En el Mac, anota su dirección IP: Configuración del Sistema → Wi-Fi → Detalles (por ejemplo `192.168.1.20`). El Mac y la TV deben estar en la misma red Wi-Fi.
2. En la TV, abre **Apps** (la pantalla de aplicaciones).
3. Con el control remoto, marca **1 2 3 4 5**. Si tu remoto no tiene números, usa el teclado numérico que aparece en pantalla: en algunos remotos se abre manteniendo apretado el botón de volumen o el botón "123".
4. Aparece el cuadro **Developer mode**. Ponlo en **On**, escribe la IP del Mac y elige **OK**.
5. Apaga y prende la TV, manteniendo apretado el botón de encendido hasta que se reinicie del todo.
6. Anota la IP de la TV: Configuración → General → Red → Estado de la red → Configuración de IP.

## 2. Instalar Tizen Studio en el Mac

1. Descarga Tizen Studio desde https://developer.tizen.org/development/tizen-studio/download (la versión "with IDE installer" para macOS) e instálalo.
2. Abre **Package Manager** (viene con Tizen Studio). En la pestaña **Extension SDK**, instala **Samsung Certificate Extension** y **TV Extensions** (la más nueva).

## 3. Conectar la TV y crear el certificado

1. Abre **Device Manager** (en Tizen Studio: Tools → Device Manager). Elige **Remote Device Manager**, agrega la TV con su IP (puerto 26101) y actívala. La TV debe aparecer en la lista como conectada.
2. Abre **Certificate Manager** (Tools → Certificate Manager) y crea un perfil nuevo:
   - Tipo: **Samsung** (no "Tizen").
   - Dispositivo: **TV**.
   - Nombre del perfil: por ejemplo `universo`.
   - Crea un certificado de autor nuevo (inventa una contraseña y guárdala) e inicia sesión con tu cuenta Samsung cuando lo pida.
   - En el certificado de distribuidor, deja **Public** y revisa que aparezca el **DUID** de tu TV (se agrega solo si la TV está conectada en el Device Manager).

## 4. Empaquetar e instalar

Descarga esta carpeta `app-tv` del repositorio (en GitHub: Code → Download ZIP, y usa la carpeta `app-tv` del ZIP). Luego, en la Terminal del Mac (cambia la carpeta y las IP por las tuyas):

```bash
cd ~/Downloads/Universo-de-Juegos-main/app-tv
```

```bash
~/tizen-studio/tools/sdb connect 192.168.1.50
```

```bash
~/tizen-studio/tools/ide/bin/tizen package -t wgt -s universo -- .
```

Cámbiale el nombre al paquete: la instalación falla si el nombre del archivo tiene espacios.

```bash
mv "Universo de Juegos.wgt" universo.wgt
```

```bash
~/tizen-studio/tools/ide/bin/tizen install -n universo.wgt -s 192.168.1.50:26101 -- .
```

La app aparece en **Apps** de la TV con el ícono de Universo de Juegos. En el último comando, `192.168.1.50` es la IP de la TV.

## Actualizar la app

Las preguntas se actualizan solas. Si cambian los juegos, se reinstala:

1. Arma de nuevo la carpeta desde la raíz del repositorio con `node herramientas/app-tv.js`, o descarga la carpeta `app-tv` más nueva de GitHub.
2. Repite el paso 4.

## Si algo falla

- **"Developer mode" no aparece:** revisa que estés en la pantalla Apps al marcar 1 2 3 4 5.
- **No conecta:** el Mac y la TV deben estar en la misma red, y la IP que escribiste en la TV debe ser la del Mac. Si la IP del Mac cambió, vuelve a escribirla en el modo desarrollador.
- **Error de certificado al instalar:** el perfil debe ser de tipo Samsung y tener el DUID de esa TV.
- **La app deja de abrir después de un tiempo:** vuelve a activar el modo desarrollador si se apagó y repite el paso 4.
