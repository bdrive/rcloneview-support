---
slug: move-rclone-remotes-to-a-new-pc-import-export-rcloneview
title: "Mueve tus remotos de rclone a un PC nuevo: importar / exportar remotos — paso a paso"
authors:
  - robin
description: "Mueve tus remotos de rclone a un PC nuevo con la importación / exportación de remotos de RcloneView: lee un rclone.conf, resuelve nombres repetidos y vuelve a iniciar sesión solo donde haga falta."
keywords:
  - mover remotos de rclone a un PC nuevo
  - rclone importar exportar remotos
  - mover la configuración de rclone a otra máquina
  - copiar rclone.conf a un ordenador nuevo
  - RcloneView Import remotes from a file
  - remotos de rclone portátil nuevo Google Drive OneDrive S3
  - exportar remotos de rclone sin contraseñas ni tokens
  - ubicación del archivo de configuración de rclone
  - empty token found rclone config reconnect
  - RcloneView Remote Manager importar
tags:
  - RcloneView
  - rclone
  - migration
  - feature
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Mueve tus remotos de rclone a un PC nuevo: importar / exportar remotos — paso a paso

:::tip[Respuesta rápida]

- Obtén el `rclone.conf` de la máquina antigua (expórtalo desde RcloneView o copia el archivo que usa la CLI de rclone) y, en el PC nuevo, abre **Remote Manager** y elige **Import remotes from a file…**.
- Cuatro pasos, sin terminal en el PC nuevo. Necesitas RcloneView 1.7 o posterior y acceso a los archivos de la máquina antigua.
- Importar y exportar forman parte de Remote Import & Export (PLUS, con su propia prueba de 7 días). **Undo a recent import** y **Where are my remotes saved?** son gratuitos.

:::

Llevas años usando rclone desde la línea de comandos: un remoto de Google Drive con tu propio ID de cliente, un remoto de OneDrive para el trabajo, un bucket de Amazon S3 para archivos. Ahora tienes un PC nuevo en el escritorio y prefieres no recorrer `rclone config` tres veces, ni descubrir después que un archivo copiado te deja con "empty token found". Esta guía mueve todos los remotos de una vez y muestra exactamente dónde sigue haciendo falta iniciar sesión.

<!-- truncate -->

## Novedades

RcloneView 1.7 o posterior, en Windows, macOS y Linux, añade Remote Import & Export (PLUS — incluido en la prueba gratuita de 14 días, y con su propia prueba de 7 días en FREE): un menú en **Remote Manager** con la información emergente "Back up or restore remotes". Lee cualquier archivo de configuración de rclone, lo compara con los remotos que ya tienes y te deja decidir qué pasa con cada uno. También escribe tus remotos en un archivo, opcionalmente sin contraseñas ni tokens. Como RcloneView usa el mismo formato `rclone.conf` que la CLI de rclone, un archivo de una máquina que solo usa la CLI se importa igual que uno exportado desde RcloneView.

## Antes de empezar

- RcloneView 1.7 o posterior instalado en el PC nuevo ([página de descarga](https://rcloneview.com/src/download.html)).
- Acceso a la máquina antigua, o una copia de su `rclone.conf` en una memoria USB o en una carpeta accesible.
- El PC nuevo conectado al **Embedded Rclone** (el predeterminado). La importación no está disponible mientras RcloneView esté conectado a un rclone externo.
- Si la configuración antigua está cifrada con una contraseña de configuración, un plan para quitarla primero (ver el paso 1).
- Unos diez minutos, más un inicio de sesión en el navegador por cada remoto OAuth que decidas volver a autorizar.

## Paso 1 — Obtener el rclone.conf de la máquina antigua

Elige el camino que corresponda a la máquina antigua.

**Camino A — la máquina antigua usa RcloneView 1.7 o posterior**

1. Abre la pestaña **Remote** y haz clic en **Remote Manager**.
2. Haz clic en el botón de menú con la información emergente "Back up or restore remotes" y elige **Export remotes to a file…**.
3. Decide sobre **Leave out passwords and tokens**. Activado, el diálogo marca el archivo como "Safe to share", pero cada remoto OAuth necesitará iniciar sesión de nuevo en el PC nuevo. Desactivado, el archivo lleva tokens válidos, así que trátalo como una contraseña y bórralo cuando termine el traslado.
4. Guarda el archivo en un lugar que el PC nuevo pueda leer.

Ahora deberías ver el archivo exportado en la carpeta elegida.

<img src="/support/images/en/captures/windows/remote-import-export-win-dark-01.png" alt="RcloneView en Windows: la ventana Export remotes sobre Remote Manager, con Leave out passwords and tokens activado y marcado como Safe to share" class="img-large img-center" />

**Camino B — la máquina antigua solo tiene la CLI de rclone**

1. En la máquina antigua, ejecuta `rclone config file`. Como explica la [documentación de rclone](https://rclone.org/docs/#config-string), muestra dónde está tu archivo de configuración.
2. Copia ese `rclone.conf` a una memoria USB o a una carpeta compartida.
3. Si la configuración tiene contraseña de configuración (rclone la pide antes de cada comando), quítala primero en `rclone config` con `s) Set configuration password` y vuelve a copiar. RcloneView rechaza los archivos de configuración cifrados al importar.

Ahora deberías tener un `rclone.conf` en texto plano que empieza con líneas como `[gdrive]` y `type = drive`.

## Paso 2 — Abrir la importación en el PC nuevo

1. En RcloneView, en el PC nuevo, abre la pestaña **Remote** y haz clic en **Remote Manager**.
2. Haz clic en el botón de menú con la información emergente "Back up or restore remotes".
3. Elige **Import remotes from a file…** y selecciona el `rclone.conf` del paso 1.

Ahora deberías ver una lista que clasifica cada remoto del archivo como nuevo, idéntico o "Same name, different settings".

## Paso 3 — Resolver nombres repetidos

En un PC nuevo y limpio todos los remotos aparecen como nuevos, así que no hay nada que decidir. Si ya añadiste uno o dos remotos a mano, algunos nombres coincidirán.

1. Para cada remoto marcado como "Same name, different settings", haz clic en **See what's different**. La comparación oculta los secretos, así que puede verse en una pantalla compartida.
2. Elige una de tres respuestas:
   - **Keep mine** — deja el remoto de este PC como está.
   - **Use imported** — lo sustituye por la versión del archivo.
   - **Keep both** — conserva el tuyo y añade el importado a su lado.
3. Confirma la importación.

Ahora deberías ver los remotos importados como tarjetas en **Remote Manager**, listos para abrirse en un panel del explorador.

## Paso 4 — Volver a iniciar sesión donde se omitieron los tokens

Los remotos cuyas credenciales llegaron en el archivo se abren al momento. Para el resto:

1. En **Remote Manager**, haz clic en **Edit** en la tarjeta de Google Drive o de OneDrive.
2. Vuelve a autenticar el remoto y completa el inicio de sesión en el navegador para esa cuenta. En Google Drive, conserva el `client_id` y el `client_secret` que trajo el archivo para seguir usando tu propio ID de cliente. Si el remoto no tiene ninguno, RcloneView muestra un aviso con el enlace **How to create your own client ID**.
3. En Amazon S3, revisa los campos **Access Key ID** y **Secret Access Key** e introduce lo que esté vacío.

Ahora deberías poder abrir cada remoto y listar sus carpetas.

## Comprobar que funcionó

- Abre cada remoto en un panel del explorador. Si ves la lista de carpetas, las credenciales funcionan.
- ¿No sabes qué archivo usa RcloneView? En el mismo menú, **Where are my remotes saved?** (gratuito) muestra la ruta del `rclone.conf` y la copia.
- ¿Importaste el archivo equivocado? **Undo a recent import** (gratuito) restaura la instantánea que RcloneView guardó en el almacenamiento seguro antes de importar.

<RvCta title="Mueve todos los remotos en una sola importación" subtitle="RcloneView lee el rclone.conf que ya tienes, muestra qué difiere y te deja conservar, sustituir o duplicar cada remoto sin las preguntas de rclone config." bullets={["Import remotes from a file (PLUS)", "Undo a recent import es gratuito", "El mismo rclone.conf que la CLI de rclone"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

Los remotos son solo la mitad de una configuración. Los trabajos guardados se almacenan por separado, así que muévelos a continuación. En **Job Manager**, **Export** en la máquina antigua guarda tus trabajos como un archivo `rclone_jobs_~.json` e **Import** en el PC nuevo los carga. Es Job Import & Export (PLUS, también con prueba de 7 días; era gratuito antes de 1.7). Si los nombres de los remotos llegaron sin cambios, los trabajos importados apuntan a los remotos correctos.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| La importación rechaza el archivo | La configuración está cifrada con una contraseña de configuración | Quita la contraseña en la máquina antigua y vuelve a copiar. Consulta [Solucionar errores de contraseña de configuración de rclone](https://rcloneview.com/support/blog/fix-rclone-config-password-errors-rcloneview) |
| La importación no está disponible en el menú | RcloneView está conectado a un rclone externo | Vuelve al Embedded Rclone en **Settings** > **Rclone Connections** |
| `empty token found - please run "rclone config reconnect gdrive:"` | El token se omitió del archivo o nunca se escribió | Haz clic en **Edit** en el remoto y vuelve a iniciar sesión (paso 4) |
| Falla el inicio de sesión de Google en un remoto antiguo | El remoto usa un ID de cliente antiguo o eliminado | Crea un ID de cliente nuevo: [guía paso a paso](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) |
| Un remoto importado sustituyó uno que querías | Se eligió **Use imported** en un conflicto | **Undo a recent import**, luego importa de nuevo y elige **Keep both** |

## Preguntas frecuentes

**¿Puedo simplemente copiar rclone.conf en su sitio?** Sí. La respuesta del foro de rclone es exactamente esa: instala rclone, ejecuta `rclone config file` y coloca el archivo antiguo en esa ruta ([hilo](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)). La importación añade lo que a una copia directa le falta: una comparación con los remotos existentes, decisiones por remoto y la opción de deshacer.

**¿Seguirá funcionando un token copiado?** No siempre. Un usuario del foro de rclone [informó](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) de que un remoto de Google Drive copiado no funcionaba en la máquina nueva, y la solución propuesta fue `rclone config reconnect`. Si un remoto falla tras el traslado, vuelve a iniciar sesión desde **Edit**.

## Qué es gratuito y qué necesita PLUS

- Import remotes from a file / Export remotes to a file: PLUS (Remote Import & Export, prueba de 7 días).
- Undo a recent import y Where are my remotes saved?: gratuitos.
- Remote Manager, Edit Remote y la navegación por los remotos: gratuitos.
- Job Import & Export: PLUS (prueba de 7 días).
- Send to Mobile: gratuito.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con los remotos en su sitio, haz una copia de seguridad de la nueva configuración: [Copia de seguridad, restauración y migración de la configuración de RcloneView](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview) explica cómo guardar una copia para el próximo traslado.

Tu teléfono puede usar los mismos remotos: **Send to Mobile** en la pestaña **Remote** los pasa a RcloneView Mobile mediante un código QR, donde la app gratuita te permite navegar y transferir entre 68 nubes y PLUS añade streaming, sincronización, copia de seguridad de fotos y liberar espacio. Consíguela en [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) o en la [App Store](https://apps.apple.com/app/id6773249753), y descubre [qué hace RcloneView Mobile](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: ubicación del archivo de configuración](https://rclone.org/docs/#config-string) · [foro de rclone: Move rclone config to another machine](https://forum.rclone.org/t/move-rclone-config-to-another-machine/33472) · [foro de rclone: How to move rclone to a new PC](https://forum.rclone.org/t/how-to-move-rclone-to-a-new-pc-the-remote-drive-isnt-changing/34244)

---

**Guías relacionadas:**

- [Añadir y gestionar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Usar un archivo de configuración de rclone cifrado](https://rcloneview.com/support/tutorials/use-encrypted-rclone-config)
- [Copia de seguridad, restauración y migración de la configuración de RcloneView — guía completa](https://rcloneview.com/support/blog/config-backup-restore-migrate-rcloneview)
- [Crea tu propio ID de cliente de Google Drive para rclone — paso a paso (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
