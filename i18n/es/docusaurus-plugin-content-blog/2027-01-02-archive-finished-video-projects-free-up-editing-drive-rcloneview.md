---
slug: archive-finished-video-projects-free-up-editing-drive-rcloneview
title: "¿Disco de edición lleno? Archiva en la nube los proyectos de vídeo terminados y comprueba que no falta nada"
authors:
  - jay
description: "Archiva los proyectos de vídeo terminados en Backblaze B2 o Google Drive con RcloneView, compara ambos lados y libera el disco de edición sin perder ningún clip."
keywords:
  - ¿Disco de edición lleno? Archiva en la nube los proyectos de vídeo terminados y comprueba que no falta nada
  - archivar proyectos de vídeo en la nube
  - disco de edición lleno
  - qué hacer con el material en bruto después de un proyecto
  - archivar proyectos terminados de Premiere Pro
  - archivo de vídeo en Backblaze B2
  - archivar material en bruto en Google Drive
  - verificar la copia de seguridad antes de borrar el material
  - comparar una carpeta local con la nube
  - liberar el SSD de edición
tags:
  - RcloneView
  - video-production
  - archive
  - backblaze-b2
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Disco de edición lleno? Archiva en la nube los proyectos de vídeo terminados y comprueba que no falta nada

:::tip[Respuesta rápida]

- Copia la carpeta del proyecto terminado en Backblaze B2 o Google Drive, ejecuta Folder Compare hasta que no haya nada solo a la izquierda ni diferente, prueba un clip y borra la carpeta local en último lugar.
- Seis pasos, sin terminal. Ten a mano la carpeta del proyecto y el acceso a tu nube o las claves de B2.
- Copy, Dry Run y Folder Compare son gratis. Programar las subidas nocturnas a una hora fija es Job Scheduling (PLUS).

:::

El vídeo está publicado, el cliente ha dado el visto bueno y 400 GB de material 4K siguen ocupando el SSD que necesitas para el próximo montaje. No quieres tirarlo, porque el clip que borras es justo el que alguien pide en marzo. Tampoco quieres descubrir entonces que la mitad de la carpeta nunca se subió.

<!-- truncate -->

## Antes de empezar

- **RcloneView 1.7 o posterior** en el equipo de edición (Windows, macOS o Linux con escritorio).
- **Un proyecto terminado.** No debe quedar nada renderizándose ni guardándose en la carpeta.
- **Espacio en una de estas nubes** (datos de terceros a fecha de enero de 2027):

| | Backblaze B2 | Google Drive |
|---|---|---|
| Qué necesitas | Un bucket, un Application Key ID y una Application Key ([Backblaze](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)) | Una cuenta de Google con suficiente espacio libre |
| Conviene saber | Tú gestionas los buckets y las claves | Cada usuario puede subir 750 GB en 24 horas y un archivo puede ocupar hasta 5 TB ([Google](https://support.google.com/a/answer/172541)) |
| Ideal para | Un archivo a largo plazo que abres pocas veces | Proyectos que compartes con un cliente u otro editor |

Por tanto, 3 TB acumulados consumen cuatro cupos diarios de subida en Google Drive, sea cual sea tu conexión.

## Paso 1 — Reúne todo el proyecto en una carpeta

Una comparación puede demostrar que una carpeta ha llegado. No puede decirte que la pista de música estuvo todo el tiempo en **Downloads**.

1. Abre el proyecto en tu editor y busca los medios guardados fuera de la carpeta del proyecto: música, logotipos, locución, clips de stock, LUT. Copia esos archivos dentro y vuelve a vincularlos.
2. Borra lo que el editor puede volver a generar, como proxies, previsualizaciones de render y archivos de caché. Conserva los originales de cámara, el archivo de proyecto y la exportación final.
3. Cierra el editor y ponle a la carpeta un nombre que puedas buscar más adelante:

```text
E:\Projects\2026-11_lisbon-travel-vlog\
  01_footage\
  02_audio\
  03_graphics\
  04_project-files\
  05_final-export\
```

Ahora deberías tener una sola carpeta que se abre sin medios perdidos. Limpiarla antes de subirla importa en el paso 4: todo lo que quede en ella también tiene que estar en la nube.

## Paso 2 — Conecta la nube

1. En la pestaña **Remote**, haz clic en **New Remote**.
2. **Backblaze B2:** elige **Backblaze B2**, escribe un **Remote name** como `ProjectArchive`, pon el Key ID en **account** y la Application Key en **key**, y haz clic en **Add Remote**. La [guía de Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) muestra el formulario.
3. **Google Drive:** elige **Google Drive** e inicia sesión cuando se abra el navegador. Si el formulario avisa sobre el client ID compartido de rclone, [crea el tuyo](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) antes de subir varios terabytes.

Ahora deberías poder abrir el remoto en un panel del Explorer.

## Paso 3 — Copia el proyecto, con vista previa antes

Usa **Copy**, no **Sync** ni un movimiento. Sync también replica los borrados, así que vaciar más tarde la carpeta local y sincronizar de nuevo vaciaría también el archivo.

1. Abre la carpeta del proyecto en el panel izquierdo. En el panel derecho, abre el lugar de destino, por ejemplo `ProjectArchive:my-videos/2026-11_lisbon-travel-vlog`. Si aún no existe, usa **New Folder** en el menú contextual.
2. En la pestaña **Home**, haz clic en **Copy**. En **Configure Storage**, comprueba que **Source** es el disco de edición y **Destination** es la carpeta de la nube.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Ventana Sync de RcloneView en Configure Storage con Source, Destination, Add Destination y un aviso naranja de que una sincronización puede borrar datos existentes en la carpeta de destino" class="img-large img-center" />

*Esta es la ventana **Sync** entre dos nubes. Si ves este aviso naranja mientras archivas, cierra la ventana y haz clic en **Copy**.*

3. Haz clic en **Next** para llegar a **Advanced Settings** y luego en **Dry run**.
4. Lee el resultado. El tamaño de la transferencia debería aproximarse al de la carpeta del proyecto, y el número de archivos que se borrarán debería ser 0.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Resultado de Dry run en RcloneView con la cantidad que se transferirá, 0 archivos y 0 directorios por borrar, el número de archivos, un enlace See details y los botones Cancel y Run" class="img-large img-center" />

5. Haz clic en **Run**.

Ahora deberías ver los clips en la pestaña **Transfer**. Si la subida se corta, vuelve a ejecutar la misma copia: los archivos ya terminados se omiten.

## Paso 4 — Compara las dos carpetas

"Completed" te dice que el trabajo ha acabado. Folder Compare te muestra ambos lados, archivo por archivo.

1. Mantén la carpeta local del proyecto a la izquierda y la carpeta de la nube a la derecha, y haz clic en **Compare** en la pestaña **Home**.
2. Lee el resumen **Comparison Completed**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Ventana Comparison Completed de RcloneView con Left Only 10 files, Right Only 0 files, Different Files 0 files, Identical Files 27 files" class="img-large img-center" />

**Left Only** y **Different Files** deben ser 0. El ejemplo de arriba no pasa la prueba: diez archivos existen en el lado izquierdo y en ningún otro sitio.

3. Para encontrar los archivos que faltan, haz clic en el icono **Show left-only files**, junto a **Display**. Selecciónalos y haz clic en **Copy →**.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Ventana Compare de RcloneView con flechas verdes junto a archivos de música y fotos que no tienen equivalente a la derecha, y la casilla Use hashes for comparison en la parte superior" class="img-large img-center" />

4. Haz clic en **Reload** y vuelve a leer los números.

De forma predeterminada, Folder Compare comprueba nombres y **tamaños**, no el contenido. Para material que no puedas volver a grabar, marca también **Use hashes for comparison**. En ese caso tu equipo tiene que leer todos los archivos locales, así que déjalo trabajando mientras comes. Funciona con las dos nubes de esta guía, porque rclone admite SHA1 en B2 y MD5 en Google Drive ([rclone overview](https://rclone.org/overview/)).

Ahora deberías ver 0 archivos solo a la izquierda y 0 diferentes. La [guía de Compare](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) explica los demás iconos.

## Paso 5 — Recupera un clip

1. Crea una carpeta fuera del proyecto, como `E:\RestoreTest`, y ábrela en el panel izquierdo.
2. Arrastra a ella un archivo de cámara grande y el archivo de proyecto desde el panel de la nube. Arrastrar entre remotos distintos copia, así que el archivo queda completo.
3. Reproduce el clip y comprueba después que el archivo de proyecto se abre.

Ahora ya deberías saber cómo funciona una restauración, antes de necesitarla.

## Paso 6 — Libera el disco de edición

Continúa solo si el paso 4 terminó con 0 archivos solo a la izquierda y 0 diferentes.

1. En el panel local, haz clic derecho en la carpeta del proyecto. Lee la ruta una vez más: debe ser el disco de edición, no la nube.
2. Haz clic en **Delete** y confirma.

Ahora deberías ver que aumenta el espacio libre en la barra de ruta. Si borras desde el Explorador de archivos o Finder, vacía la papelera para recuperar el espacio.

<RvCta title="Archiva el proyecto y demuestra que ha llegado" subtitle="RcloneView copia un proyecto terminado en Backblaze B2 o Google Drive y enumera los archivos que faltan antes de que borres el original." bullets={["Dry Run muestra antes la copia", "Folder Compare por tamaño o hash, gratis", "Subidas nocturnas con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Comprueba que ha funcionado

- La carpeta de la nube se abre en RcloneView y muestra las mismas subcarpetas que tenías en el paso 1.
- La copia aparece como **Success** en la pestaña **Transfer**, y el filtro **Failed/Canceled** de esa pestaña no muestra nada de ella.
- El disco de edición ha recuperado el espacio y el clip de prueba se reproduce.

Añade una línea a una hoja de cálculo o un archivo de texto con el nombre del proyecto, la fecha, el cliente y la ruta en la nube. Dentro de dos años, esa lista será más rápida que ir abriendo carpetas.

## Ve más allá

- **Sube lo acumulado por la noche.** Usa **Save to Jobs** en la ventana Copy y fija una hora con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días). Con un archivo de varios terabytes en Google Drive, cada ejecución diaria continúa donde el límite detuvo la anterior. RcloneView debe estar abierto a esa hora; consulta la [guía de programación](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Conserva los proxies en el disco, pero fuera de la comparación.** Folder Compare with Filter (PLUS) omite carpetas según reglas. Añade `Proxies/` y dejarán de contar como archivos solo a la izquierda.

## Cuando algo falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Left Only** no es 0 después de la copia | Algunos archivos fallaron o se añadieron después | Cópialos desde la ventana Compare y haz clic en **Reload** |
| **Different Files** no es 0 | El proyecto se guardó o exportó de nuevo después de la subida | Cierra el editor, ejecuta otra vez la copia y vuelve a comparar |
| **Google Drive daily upload limit reached** | Has superado unos 750 GB en un día | Vuelve a ejecutar la copia al día siguiente. [Cómo funciona el límite](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |
| `can't copy - source file is being updated` | Un render o una exportación sigue escribiendo el archivo ([documentación de rclone](https://rclone.org/local/)) | Espera a que termine y vuelve a ejecutar la copia |
| B2 responde con un error 401 | Se introdujo el ID de cuenta en lugar del Application Key ID ([documentación de rclone](https://rclone.org/b2/)) | Edita el remoto y pon el Key ID en **account** |

## FAQ

**¿Puedo reabrir un proyecto directamente desde la nube?** Cuenta con copiarlo primero a un disco local. Editar material pesado por internet depende de tu conexión, y este flujo de trabajo no se basa en ello.

**¿Debería borrar el material antiguo?** Clasifícalo según quién podría pedirlo. Los trabajos de clientes y el B-roll reutilizable van al archivo. Las tomas fallidas de un proyecto que nadie volverá a abrir pueden eliminarse antes de la subida.

**¿Basta con una copia en la nube?** En cuanto borres la carpeta local, será tu única copia. Para trabajos que no puedas repetir, haz clic en **Add Destination** en **Configure Storage** y envíalos a una segunda nube o a un disco externo en la misma ejecución. Compara cada destino antes de borrar.

## Qué es gratis y qué necesita PLUS

- Remotos de Backblaze B2 y Google Drive: gratis.
- Copy, varios destinos y Dry Run: gratis.
- Folder Compare por tamaño o hash: gratis.
- Job Scheduling: PLUS.
- Folder Compare with Filter: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Archiva hoy tu proyecto terminado más grande y protege después el que estás editando ahora: [haz una copia de seguridad del material nuevo cada noche](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview).

Para consultar un clip archivado desde el teléfono, usa RcloneView Mobile: gratis puedes explorar 68 nubes y transferir archivos; PLUS añade streaming, sincronización, copia de seguridad de fotos y liberación de espacio. Descubre [qué hace la aplicación](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) o consíguela en [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Google: límites de almacenamiento y subida](https://support.google.com/a/answer/172541) · [Backblaze: claves de aplicación](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys) · [rclone: resumen de los sistemas de almacenamiento en la nube](https://rclone.org/overview/) · [rclone: Backblaze B2](https://rclone.org/b2/)

---

**Guías relacionadas:**

- [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Sincronizar almacenamientos remotos al instante](https://rcloneview.com/support/howto/rcloneview-basic/synchronize-remote-storages)
- [Haz una copia de seguridad nocturna del material en bruto de tu canal de YouTube](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Envía material en bruto al Google Drive de tu editor de vídeo](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [El límite diario de subida de 750 GB de Google Drive, explicado](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
