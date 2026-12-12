---
slug: move-onedrive-work-account-files-to-personal-onedrive-rcloneview
title: "¿Dejas tu trabajo? Copia tus archivos de OneDrive del trabajo a tu OneDrive personal (sin descargarlos) — paso a paso"
authors:
  - robin
description: "¿Dejas tu trabajo? Copia tus archivos de OneDrive del trabajo a tu OneDrive personal con RcloneView: dos remotos lado a lado, un Dry run y luego un único trabajo Copy. Sin cliente de sincronización."
keywords:
  - '¿Dejas tu trabajo? Copia tus archivos de OneDrive del trabajo a tu OneDrive personal (sin descargarlos)'
  - copiar OneDrive for Business a OneDrive personal
  - mover archivos del OneDrive del trabajo al OneDrive personal
  - transferir cuenta de trabajo de OneDrive a cuenta personal
  - OneDrive empresa a OneDrive personal sin descargar
  - conservar mis archivos al dejar el trabajo OneDrive
  - copiar entre dos cuentas de OneDrive
  - rclone copy OneDrive empresa a personal
  - RcloneView OneDrive dos cuentas
tags:
  - RcloneView
  - onedrive
  - microsoft-365
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Dejas tu trabajo? Copia tus archivos de OneDrive del trabajo a tu OneDrive personal (sin descargarlos) — paso a paso

:::tip[Respuesta rápida]

- Añade tu OneDrive del trabajo y tu OneDrive personal como dos remotos en RcloneView, revisa la vista previa con **Dry run** y ejecuta un único **Copy** desde la carpeta del trabajo a una carpeta de tu cuenta personal.
- Cinco pasos, unos 15 minutos de configuración más el tiempo de transferencia. Necesitas iniciar sesión en ambas cuentas de Microsoft, y la cuenta del trabajo debe seguir activa. Sin terminal, y no se guarda nada en tu disco duro.
- Ambos remotos, el trabajo Copy, Dry run, los filtros y Folder Compare son gratuitos. Repetirlo cada noche hasta tu último día usa Job Scheduling (PLUS).

:::

Ha empezado tu periodo de preaviso y tu OneDrive del trabajo guarda años de material propio: un CV, certificados de formación, notas personales, quizá 300 GB. La vía que sugiere Microsoft es sincronizar ambas cuentas con tu PC y copiar de carpeta a carpeta, lo que exige ese mismo espacio libre en disco y mucha paciencia. Así puedes copiar de nube a nube desde una sola ventana.

<!-- truncate -->

## Antes de empezar

- **Revisa primero la política de datos de tu empresa.** Copia solo lo que es tuyo. La propia página de Microsoft indica que los documentos con información confidencial o propiedad intelectual siguen siendo propiedad de tu empresa y no deben copiarse salvo que sus políticas o la ley lo permitan ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31), a diciembre de 2026). Si tienes dudas, pregunta a TI o a Recursos Humanos.
- **Hazlo antes de tu último día.** Cuando se desactive la cuenta del trabajo, RcloneView ya no podrá iniciar sesión en ella.
- **RcloneView 1.7 o posterior** en Windows, macOS o Linux, en un equipo que pueda quedarse encendido durante la transferencia.
- **Una cuenta personal de Microsoft** con suficiente espacio libre en OneDrive para lo que copies.
- **Ten claro cómo viaja la copia.** No es una copia del lado del servidor entre cuentas de Microsoft. RcloneView lee cada archivo de la cuenta del trabajo y lo sube a la personal a través de la conexión a Internet de tu equipo. Los archivos no se guardan en tu disco, pero tu conexión transporta los datos dos veces (bajada y subida).

## Paso 1 — Añade tu OneDrive del trabajo como remoto

1. En la pestaña **Remote**, haz clic en **+ New Remote** y elige **Microsoft OneDrive**.
2. Escribe un **Remote name** como `WorkOneDrive` (sin espacios queda más ordenado en los nombres de trabajos).
3. Haz clic en **Add Remote**. Tu navegador abre la página de inicio de sesión de Microsoft.
4. Inicia sesión con tu cuenta del trabajo y acepta los permisos.

Ahora deberías ver el remoto abierto en un panel del Explorer con tus archivos del trabajo. Si Microsoft muestra «Need admin approval», tu inquilino bloquea el consentimiento de usuarios; consulta [la solución para «Need admin approval»](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). La [guía de Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) explica el flujo OAuth en detalle.

## Paso 2 — Añade tu OneDrive personal como segundo remoto

1. Vuelve a hacer clic en **+ New Remote** y elige **Microsoft OneDrive**.
2. Llámalo `PersonalOneDrive` y haz clic en **Add Remote**.
3. En la página de inicio de sesión de Microsoft, elige tu cuenta personal. Si el navegador te conecta directamente con la cuenta del trabajo, elige usar otra cuenta o copia el enlace de inicio de sesión en una ventana privada del navegador.

Ahora deberías tener dos remotos. Abre el remoto del trabajo en el panel izquierdo y el personal en el derecho, la misma vista de dos paneles que se muestra aquí con otras nubes:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView en Windows en modo oscuro con dos paneles del Explorer lado a lado, a la izquierda la lista de carpetas raíz de Google Drive y a la derecha la lista de carpetas raíz de MEGA" class="img-large img-center" />

La barra de ruta del panel derecho muestra el espacio libre de tu OneDrive personal («`{size} free`»). En el panel izquierdo, haz clic derecho en las carpetas que piensas copiar y elige **Get Size** para comparar.

## Paso 3 — Crea una carpeta de destino en tu OneDrive personal

1. En el panel derecho, haz clic derecho y elige **New Folder**.
2. Nómbrala según el origen de los archivos, por ejemplo `From-Contoso-Work`.

Ahora deberías ver la carpeta vacía en tu OneDrive personal. Mantener la copia en su propia carpeta significa que no se sobrescribe nada de tus archivos personales.

Si son pocos archivos, puedes parar aquí: arrástralos desde el panel izquierdo a esta carpeta. Entre remotos distintos, arrastrar y soltar es una copia, así que los originales del trabajo se quedan donde están ([guía de File Management](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)). Para carpetas completas, usa un trabajo Copy (paso 4): primero muestra una vista previa y deja un registro.

## Paso 4 — Configura el Copy y revísalo con Dry run

1. En la pestaña **Home**, haz clic en **Copy**.
2. En **Configure Storage**, elige la carpeta del trabajo como origen (por ejemplo `WorkOneDrive:Documents/Personal`) y `PersonalOneDrive:From-Contoso-Work` como destino.
3. Haz clic en **Next** para ir a **Advanced Settings** y deja los valores predeterminados.
4. Haz clic en **Next** para ir a **Filtering Settings**. En los filtros personalizados, excluye todo lo que pertenezca a tu empresa, por ejemplo una regla de carpeta como `Clients/` (todas las carpetas `Clients`) o un tipo de archivo como `.pst`.
5. Haz clic en **Dry run**.

El paso **Configure Storage** se ve así. La captura se tomó en el cuadro de diálogo **Sync** con Google Drive y MEGA; el cuadro de diálogo **Copy** tiene el mismo paso, con tus dos remotos de OneDrive en su lugar.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Paso Configure Storage de RcloneView en Windows con Google Drive como Source, MEGA como Destination y, debajo, la dirección de sincronización y el texto de advertencia" class="img-large img-center" />

Ahora deberías ver la vista previa: la lista de archivos que se copiarían y el número de archivos que se eliminarían, que debe ser cero en un Copy. Revisa la lista por si hay algo confidencial antes de continuar. Usa **Copy**, no **Sync**, para esta tarea: Sync deja el destino idéntico al origen y elimina de él los archivos que no están en el origen.

## Paso 5 — Ejecuta la copia

1. En la vista previa de Dry run, haz clic en **Run**. Ejecuta exactamente el trabajo que revisaste.
2. Sigue la pestaña **Transfer** en la parte inferior: progreso, velocidad y número de archivos.
3. Para repetir la misma copia más tarde (por ejemplo, tras una última limpieza), guarda la configuración como trabajo con **Save to Jobs** y vuelve a ejecutarla desde **Job Manager**. Al repetirla se omiten los archivos que ya están y no han cambiado.

Ahora deberías ver la transferencia terminada en la pestaña **Transfer**, con la hora de finalización en **Completed at**.

<RvCta title="Copia entre dos cuentas de OneDrive" subtitle="Abre tu OneDrive del trabajo y el personal lado a lado en RcloneView y copia carpetas completas tras una vista previa con Dry run, sin cliente de sincronización ni espacio en el disco local." bullets={["Dos remotos de OneDrive en una ventana", "Dry run muestra primero cada archivo", "Repeticiones nocturnas con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Comprueba que funcionó

1. En la pestaña **Home**, haz clic en **Compare** y compara la carpeta de origen del trabajo con `PersonalOneDrive:From-Contoso-Work`.
2. Activa **Show left-only files** y **Show different files**. Un resultado vacío significa que todo llegó; los archivos que aparezcan se pueden copiar con **Copy right**.
3. En **Job Manager**, haz clic en el icono **History** junto al trabajo: la ejecución muestra **Completed** con el tamaño total y el número de archivos.

Microsoft trata las copias como archivos nuevos, así que datos como «Date created» y «Modified By» no se conservan, y lo que hubieras compartido desde la cuenta del trabajo tendrás que volver a compartirlo desde tu cuenta personal ([Microsoft Support](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)).

## Ir más allá

Si todavía trabajas unas semanas más, programa el trabajo guardado con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) para que cada noche se recojan los nuevos archivos personales hasta tu último día. El paso 4 del cuadro de diálogo del trabajo establece el modo **Simple**, por ejemplo **Every day**; consulta [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Activa las alertas por correo en Settings → **Interfaces & Notifications** con **Own SMTP Server** (gratis), o con RcloneView Email Relay (PLUS) si no tienes servidor SMTP, para enterarte si una noche falla.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| «Need admin approval» en el navegador al añadir el remoto del trabajo | Tu inquilino no permite que los usuarios den consentimiento a aplicaciones | Un administrador tiene que aprobarlo; consulta [la solución de aprobación del administrador](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| El navegador inicia sesión en la cuenta equivocada | El navegador ya tiene la sesión de la cuenta del trabajo | Elige la otra cuenta en la página de Microsoft o usa una ventana privada, y vuelve a añadir el remoto |
| Algunos archivos fallan y Job History muestra **Errored** con errores de longitud de ruta | La ruta completa en el OneDrive personal es más larga de lo que OneDrive permite | Usa un nombre de carpeta de destino más corto; consulta [errores de ruta demasiado larga en OneDrive](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview) |
| La ejecución se ralentiza o informa errores 429 | Microsoft limita el tráfico intenso | Reduce **Number of file transfers** en **Advanced Settings**; consulta [errores 429 por limitación de OneDrive](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview) |
| El remoto del trabajo deja de cargar tras tu último día | Se desactivó la cuenta del trabajo | No se puede arreglar desde tu lado; copia antes de irte |

## FAQ

**¿Puedo mover en lugar de copiar, para no dejar nada en el trabajo?** Copia primero y compruébalo con Folder Compare. Eliminar archivos de una cuenta del trabajo es una decisión de tu empresa, así que pregunta a TI antes de borrar nada allí.

**¿Puedo copiar los archivos a Google Drive o a una unidad USB?** Sí. Añade ese remoto (o elige una carpeta local) como destino en el paso 4; los pasos son los mismos.

## Qué es gratis y qué necesita PLUS

- Dos remotos de OneDrive, el Explorer y arrastrar y soltar: gratis.
- Trabajo Copy con Dry run, filtros y Job History: gratis.
- Folder Compare: gratis.
- Notificaciones por correo con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Guarda la copia como trabajo y aprende el resto del cuadro de diálogo en [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Microsoft Support: copiar, transferir o importar archivos a tu OneDrive personal](https://support.microsoft.com/office/7dbda93c-71e6-483f-8914-ad445554cd31)

---

**Guías relacionadas:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Solucionar errores de ruta demasiado larga en OneDrive](https://rcloneview.com/support/blog/fix-onedrive-path-too-long-errors-rcloneview)
- [Notificaciones de trabajos por correo SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
