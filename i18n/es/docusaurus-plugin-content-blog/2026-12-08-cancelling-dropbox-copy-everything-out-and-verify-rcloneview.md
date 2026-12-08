---
slug: cancelling-dropbox-copy-everything-out-and-verify-rcloneview
title: "¿Vas a cancelar Dropbox? Copia todo primero y verifica que no falte nada"
authors:
  - robin
description: "¿Vas a cancelar Dropbox? Copia cada carpeta a Google Drive o OneDrive con RcloneView y usa el Folder Compare gratuito para demostrar que no falta nada antes de cerrar la cuenta."
keywords:
  - "cancelar Dropbox copiar todo primero y verificar que no falte nada"
  - "copiar todos los archivos de Dropbox antes de cancelar"
  - "mover Dropbox a Google Drive antes de cancelar"
  - "Dropbox a OneDrive para pequeñas empresas"
  - "verificar migración de Dropbox sin archivos faltantes"
  - "comparar carpetas de Dropbox y Google Drive"
  - "rclone copy Dropbox GUI"
  - "dejar Dropbox sin perder archivos"
  - "lista de comprobación para exportar Dropbox"
tags:
  - RcloneView
  - dropbox
  - google-drive
  - onedrive
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Vas a cancelar Dropbox? Copia todo primero y verifica que no falte nada

:::tip[Respuesta rápida]

- Copia todo tu Dropbox a Google Drive o OneDrive con un solo trabajo Copy y después ejecuta Folder Compare sobre las dos carpetas. Cuando el resumen muestre **Left Only 0** y **Different 0**, todo ha llegado.
- 6 pasos, sin terminal: conectar ambas nubes, crear el trabajo Copy, previsualizarlo, ejecutarlo, comparar y completar lo que falte.
- Los remotos, el trabajo Copy, Dry Run, Folder Compare y Job History son gratuitos. Excluir carpetas de la comprobación requiere Compare & Filter (PLUS); repetir la ejecución cada noche hasta el cambio requiere Job Scheduling (PLUS).

:::

Diriges una oficina pequeña, la renovación de Dropbox se acerca y el equipo ya trabaja en Google Workspace o Microsoft 365. Nadie en la plantilla se ocupa de la informática, y el verdadero miedo no es la copia en sí: es descubrir tres meses después que una carpeta de un cliente nunca llegó.

<!-- truncate -->

## Antes de empezar

- **RcloneView 1.7 o posterior** en un equipo con Windows, macOS o Linux. Los archivos viajan Dropbox → este equipo → la nueva nube, así que mantenlo encendido y conectado durante la copia.
- **El inicio de sesión de Dropbox** de la cuenta propietaria de los archivos, y el del destino (Google Drive o OneDrive).
- **Una carpeta de destino** en la nueva nube, por ejemplo `Dropbox-Archive` en la raíz de Google Drive. Tener la copia en su propia carpeta deja limpia la comprobación del paso 5.
- **Tiempo.** Empieza al menos una semana antes de la fecha de renovación: una cuenta grande puede tardar horas o días, y necesitas margen para repetir y comprobar.

## Paso 1 — Conecta Dropbox y la nueva nube

1. En la pestaña **Remote**, haz clic en **+ New Remote**.
2. En la pestaña **Provider**, selecciona **Dropbox**. Escribe un nombre de remoto como `OfficeDropbox`. Una cuenta personal o estándar no necesita opciones.
3. Ve al paso **Save** y haz clic en **Save**. Se abre una ventana del navegador: inicia sesión en Dropbox y permite el acceso.
4. Repite para el destino: **Google Drive** (llámalo `OfficeGDrive`) o **Microsoft OneDrive**.

Ahora deberías ver ambos remotos en **Remote Manager**, y cada uno se abre en un panel de Explorer. Si usas Dropbox for Business, establece `dropbox_business` en `true` en **Advanced Options** dentro de la pestaña **Options**, como muestra la [guía de Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Paso 2 — Crea un trabajo Copy de Dropbox a la carpeta de archivo

Usa **Copy**, no **Sync**. Copy solo añade y actualiza archivos en el destino. Eso importa durante la transición: si alguien ordena Dropbox la noche antes del cambio, un Sync reflejaría esas eliminaciones en tu archivo.

1. Abre `OfficeDropbox` en el panel izquierdo y `OfficeGDrive:Dropbox-Archive` en el derecho.
2. En la pestaña **Home**, haz clic en **Copy**. El diálogo del trabajo se abre en **Configure Storage** con ambas carpetas rellenadas.
3. Revisa el origen (la raíz de Dropbox o la carpeta de equipo que abandonas) y el destino.
4. Escribe un **Job Name** solo con letras, números, `-` o `_`, por ejemplo `dropbox-exit`.
5. Haz clic en **Next**. En **Advanced Settings**, deja los valores predeterminados para la primera ejecución. Pulsa **Next** para pasar **Filtering Settings** y luego **Save to Jobs**.

Ahora deberías ver `dropbox-exit` en **Job Manager**. La guía [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) explica cada campo de estas páginas.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Diálogo de trabajo de RcloneView en Windows en el paso Configure Storage, con Google Drive como origen, un remoto alias como destino y la opción de dirección con su advertencia" class="img-large img-center" />

*Se muestran remotos de demostración. Tu trabajo Copy usa la misma página Configure Storage, con Dropbox a la izquierda y tu carpeta de archivo a la derecha.*

## Paso 3 — Previsualiza con Dry run y luego ejecútalo

1. En **Job Manager**, selecciona `dropbox-exit` y haz clic en **Dry run**.
2. Lee la vista previa: la lista de archivos que se copiarían. Un trabajo Copy no lista nada para eliminar. Haz clic en **See details** si quieres la lista completa de archivos.
3. Si todo está bien, haz clic en **Run** en la vista previa. Ejecuta exactamente el trabajo que previsualizaste.

Ahora deberías ver el trabajo en la pestaña **Transfer**, con el progreso, el número de archivos y el tamaño. Si copias a Google Drive y el trabajo se detiene con **Google Drive daily upload limit reached**, es el límite diario de subida de Google (unos 750 GB). Vuelve a ejecutar el trabajo al día siguiente: los archivos ya copiados se omiten.

## Paso 4 — Lee el resultado en Job History

1. En **Job Manager**, haz clic en el icono **History** junto al trabajo.
2. Revisa la última ejecución: **Status** debe ser **Completed**, con **Files** y **Total Size** rellenados.
3. Abre los detalles de la ejecución. **Changed Items** lista cada archivo con su acción. Busca filas marcadas como **Failed**.

Un estado **Completed** significa que el trabajo terminó, no que todas las carpetas que te importan estén en el archivo. El siguiente paso lo comprueba.

## Paso 5 — Compara Dropbox con el archivo

Folder Compare es gratuito y comprueba el resultado desde fuera en lugar de confiar en el informe del propio trabajo.

1. Abre `OfficeDropbox` a la izquierda y `OfficeGDrive:Dropbox-Archive` a la derecha, en el mismo nivel que copiaste.
2. En la pestaña **Home**, haz clic en **Compare**.
3. Espera al resumen **Comparison Completed**. Cuenta los archivos **Left Only**, **Right Only**, **Different** e **Identical**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Resumen Comparison Completed de RcloneView: Left Only 10, Right Only 0, Different 0, Identical 27" class="img-large img-center" />

Léelo así:

- **Left Only** = archivos que siguen solo en Dropbox. Este es el número que debe llegar a 0.
- **Different** = el archivo existe en ambos lados, pero el tamaño difiere.
- **Right Only** = archivos solo en el archivo. Es normal si añadiste archivos allí tú mismo.

La comparación revisa nombres y tamaños. Según la [tabla de resumen](https://rclone.org/overview/) de rclone (a diciembre de 2026), Dropbox y Google Drive (u OneDrive) almacenan tipos de hash distintos, así que una comparación por hash entre ellos no tiene nada que emparejar.

En el ejemplo anterior, todavía faltan 10 archivos a la derecha.

## Paso 6 — Completa lo que falta y vuelve a comparar

1. En la vista Compare, haz clic en **Show left-only files** y **Show different files** para ocultar todo lo que ya coincide.
2. Selecciona los archivos (Ctrl+clic o Mayús+clic) y haz clic en **Copy →** para copiarlos al archivo. Los archivos copiados se marcan como iguales.
3. Ejecuta **Compare** de nuevo.

<img src="/support/images/en/captures/windows/compare-win-dark-01.png" alt="Vista Compare de RcloneView con tres archivos de Music y los archivos summer_010 a summer_012 marcados como Left Only con flechas verdes, y el resto idénticos" class="img-large img-center" />

Ahora deberías ver **Left Only 0** y **Different 0**. Si faltan muchos archivos, volver a ejecutar el trabajo `dropbox-exit` es más rápido que seleccionarlos a mano. Consulta [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents) para cada botón de esta vista.

<RvCta title="Deja Dropbox con pruebas, no con esperanza" subtitle="RcloneView copia tu Dropbox a Google Drive o OneDrive con un solo trabajo y luego compara ambos lados, para que veas un cero antes de cancelar." bullets={["Trabajo Copy con vista previa Dry Run, gratis", "Folder Compare cuenta los archivos que faltan, gratis", "Excluir carpetas de la comprobación (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Comprueba que ha funcionado

Antes de cancelar, quieres ver tres cosas en pantalla:

1. **Job History**: la última ejecución de `dropbox-exit` está en **Completed** sin filas **Failed** en **Changed Items**.
2. **Resumen de Compare**: **Left Only 0** y **Different 0** para las carpetas que moviste.
3. **Comprobación puntual**: abre algunos archivos del archivo desde un panel de Explorer, sobre todo los recientes y los grandes.

Ejecuta el trabajo y la comparación una última vez el día del cambio, después de que el equipo haya dejado de guardar en Dropbox. Las ejecuciones posteriores solo copian archivos nuevos y modificados, así que esta pasada final es corta.

## Ir más allá

Algunas carpetas las dejas atrás a propósito: una carpeta personal antigua, una zona de borradores. Aparecerán como **Left Only** en cada comparación. Compare & Filter (PLUS — incluido en la prueba gratuita de 14 días) te permite excluirlas para que el resumen solo cuente lo que querías mover:

1. En la pantalla Compare, haz clic en el icono **Filter**.
2. Escribe la regla de carpeta, por ejemplo `Old-Scratch/`, y haz clic en **Add**. Aparece en la categoría **Others**.
3. Márcala, haz clic en **OK** y vuelve a ejecutar la comparación.

Si la transición dura unas semanas, Job Scheduling (PLUS) puede volver a ejecutar `dropbox-exit` cada noche para que el archivo se mantenga al día hasta el cambio: edita el trabajo, ve al paso **Scheduling**, elige **Simple** y **Every day**, y haz clic en **Simulate** para comprobar las horas. RcloneView debe estar en ejecución para que un trabajo programado se inicie.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Avisos `too_many_requests` en el registro y un trabajo lento | Dropbox rechaza demasiadas solicitudes u operaciones de escritura a la vez, y rclone espera 15 o a veces 300 segundos antes de continuar ([documentación de rclone para Dropbox](https://rclone.org/dropbox/)) | Baja **Number of file transfers** en **Advanced Settings** y vuelve a ejecutar. Consulta [Solucionar errores de límite de tasa de Dropbox](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview) |
| Los documentos de Dropbox Paper aparecen como **Different** o llegan como `.html` / `.md` | rclone exporta los documentos de Paper en otro formato (`--dropbox-export-formats`, predeterminado `html,md`) | Es lo esperado. Abre los archivos exportados para confirmar que el contenido está |
| Faltan archivos que otros compartieron contigo | Los archivos compartidos contigo uno a uno no están en tus propias carpetas; rclone solo los alcanza en su modo de solo lectura `shared_files` | Pide los archivos al propietario o añade la carpeta compartida a tu Dropbox antes de copiar |
| **Google Drive daily upload limit reached** | El límite diario de subida de Google en el destino | Vuelve a ejecutar el trabajo al día siguiente; los archivos copiados se omiten |
| El trabajo queda en **Errored** | Algunos archivos fallaron (red, renombrados durante la copia) | Abre **Changed Items**, vuelve a ejecutar el trabajo y compara de nuevo |

## Preguntas frecuentes

**¿Necesito tener instalada la aplicación de escritorio de Dropbox?** No. RcloneView inicia sesión en Dropbox desde el navegador y lee los archivos directamente de la nube, así que no hace falta sincronizar nada antes con tu disco duro.

**¿Puedo guardar también una copia en un disco externo?** Sí. **Add Destination** en la página **Configure Storage** añade un segundo destino al trabajo Copy (gratis). Compara cada uno con Dropbox por separado.

## Qué es gratis y qué necesita PLUS

- Remotos de Dropbox, Google Drive y OneDrive: gratis.
- Trabajo Copy, Dry Run y Job History: gratis.
- Folder Compare y copiar desde ahí los archivos que faltan: gratis.
- Compare & Filter (excluir carpetas de la comprobación): PLUS.
- Job Scheduling (ejecuciones nocturnas hasta el cambio): PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando la comparación muestre cero, dirige al equipo a la nueva carpeta y deja el archivo en solo lectura durante un tiempo. Si además quieres una segunda copia independiente, [Comprobar y verificar la integridad de archivos en la nube](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview) muestra cómo compararla de la misma manera.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: backend de Dropbox](https://rclone.org/dropbox/) · [rclone: resumen de sistemas de almacenamiento en la nube](https://rclone.org/overview/)

---

**Guías relacionadas:**

- [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Solucionar errores de límite de tasa y de API de Dropbox](https://rcloneview.com/support/blog/fix-dropbox-rate-limit-api-errors-rcloneview)
- [Comprobar y verificar la integridad de archivos en la nube](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)
- [Migrar Dropbox Business a Google Workspace](https://rcloneview.com/support/blog/migrate-dropbox-business-to-google-workspace-rcloneview)

<CloudSupportGrid />
