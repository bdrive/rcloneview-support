---
slug: google-workspace-to-personal-google-drive-leaving-company-rcloneview
title: "De Workspace a tu Google Drive personal: copia tus archivos antes de que cierren tu cuenta — paso a paso"
authors:
  - tayson
description: "De Workspace a tu Google Drive personal con RcloneView: copia los archivos que puedes conservar a tu Drive y a un disco externo antes de que cierren tu cuenta."
keywords:
  - "De Workspace a Google Drive personal: copia tus archivos antes de que cierren tu cuenta"
  - Google Workspace a Google Drive personal
  - transferir cuenta de trabajo de Google Drive a Gmail personal
  - archivos de Google Drive al dejar la empresa
  - copiar archivos de Google Workspace a una cuenta personal
  - no se puede transferir la propiedad fuera de la organización Google Drive
  - mover archivos entre dos cuentas de Google Drive
  - copiar Google Drive a dos destinos
  - RcloneView Google Workspace
tags:
  - RcloneView
  - google-drive
  - workspace
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# De Workspace a tu Google Drive personal: copia tus archivos antes de que cierren tu cuenta — paso a paso

:::tip[Respuesta rápida]

- Google no permite ceder la propiedad de un archivo de trabajo a una cuenta personal, así que haz copias: añade ambas cuentas de Google a RcloneView y usa **Copy** para llevar las carpetas que puedes conservar a tu Drive personal y, si quieres una segunda copia, a un disco externo en la misma ejecución.
- Seis pasos, sin terminal. Necesitas el visto bueno de tu empresa, una cuenta de trabajo con la que aún puedas iniciar sesión y un administrador de Workspace que no haya bloqueado las aplicaciones de terceros.
- Los remotos, la copia a varios destinos, Dry run y Folder Compare son gratis. Para repetir la copia de forma programada hasta tu último día necesitas Job Scheduling (PLUS).

:::

Has presentado tu renuncia y en algún rincón de tu Drive del trabajo hay cosas que son tuyas: nóminas, certificados, cartas de recomendación, los trabajos de portafolio que tu responsable aceptó que te quedaras. Cuando el departamento de TI cierre la cuenta, se cerrará también tu acceso.

<!-- truncate -->

## Por qué no puedes simplemente cambiar el propietario

| Vía | Qué dice Google | ¿Sirve para esta tarea? |
|---|---|---|
| **Transferir la propiedad** en el cuadro para compartir de Drive | Con una cuenta de trabajo o de centro educativo, solo puedes transferir la propiedad a alguien de tu organización ([Ayuda de Google Drive](https://support.google.com/drive/answer/2494892)) | No, una dirección de Gmail está fuera de ella |
| Tu administrador mueve los archivos | Los administradores pueden reasignar los archivos de quien se va a otro usuario de la organización, pero no a una cuenta externa ([Ayuda de Google Workspace](https://support.google.com/a/answer/1247799)) | No, pero así conserva tu equipo sus archivos |
| Google Takeout | Exporta tus datos como un archivo comprimido ([Ayuda de Cuenta de Google](https://support.google.com/accounts/answer/3024190)) | Sí, si no te importa descomprimirlo y volver a subirlo |
| Copiar de cuenta a cuenta | Obtienes archivos nuevos cuya propietaria es tu cuenta personal | Sí, con los pasos siguientes |

Todo según la información disponible en diciembre de 2026.

## Antes de empezar

- **Pide permiso.** Respeta la política de la empresa y consulta por escrito a Recursos Humanos si una carpeta es dudosa. Los datos de clientes, el código fuente y los documentos internos normalmente se quedan.
- **Haz una lista de las carpetas que puedes llevarte**, por ejemplo `Personal/Payslips` y `Portfolio-approved`.
- **Comprueba tu espacio.** Una cuenta de Google incluye hasta 15 GB, compartidos entre Gmail, Drive y Fotos ([Ayuda de Google One](https://support.google.com/googleone/answer/9312312), a diciembre de 2026).
- **Ten RcloneView 1.7 o posterior** en Windows, macOS o Linux, en un ordenador que puedas usar para esto.

Termina unos días antes, para tener tiempo de comprobar la copia o pedir ayuda a TI. Los archivos pasan por la conexión a internet de tu ordenador: RcloneView lee de una cuenta y sube a la otra.

## Paso 1 — Conecta la cuenta de trabajo en modo de solo lectura

1. En la pestaña **Remote**, haz clic en **New Remote** y elige **Google Drive**.
2. Escribe un **Remote name**, como `WorkDrive`.
3. Haz clic en **Show advanced options** y establece la opción `scope` de rclone en `drive.readonly`. rclone la describe como acceso de solo lectura a los metadatos y al contenido de los archivos ([documentación de rclone](https://rclone.org/drive/)), así que nada de lo que hagas en RcloneView puede cambiar ni eliminar un archivo de la empresa.
4. Haz clic en **Add Remote**, inicia sesión con tu cuenta de trabajo en el navegador y permite el acceso.

Ahora deberías ver tu Drive del trabajo en un panel del Explorer.

**Si Google rechaza el inicio de sesión,** es probable que tu administrador haya restringido las aplicaciones de terceros. Los administradores de Workspace pueden bloquear el acceso de las aplicaciones a los datos de Drive y personalizar el mensaje que ves ([Ayuda de Google Workspace](https://support.google.com/a/answer/7281227)). Pide a TI que apruebe la aplicación o que te entregue los archivos.

El cuadro de diálogo también puede avisar de que el remoto usa el ID de cliente compartido de rclone. Puedes dejar `client_id` vacío para una copia pequeña; para una grande, [crea tu propio ID de cliente](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Paso 2 — Conecta tu cuenta personal

1. Haz clic de nuevo en **New Remote**, elige **Google Drive** y llámalo `MyDrive`.
2. No toques las opciones avanzadas; este remoto necesita escribir archivos.
3. Haz clic en **Add Remote** y elige tu dirección personal de Gmail en el navegador. Si el navegador va directo a la cuenta de trabajo, cambia de cuenta en la página de Google antes de permitir el acceso.

Ahora deberías tener dos remotos. Consulta la [guía de Auto Login](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) para ver el inicio de sesión en detalle.

## Paso 3 — Abre los dos en paralelo y comprueba el tamaño

1. Abre `WorkDrive` en el panel izquierdo y `MyDrive` en el derecho.
2. En el panel izquierdo, haz clic con el botón derecho en cada carpeta de tu lista y elige **Get Size**.
3. Compara el total con el espacio libre que aparece en la barra de ruta del panel derecho.
4. En el panel derecho, haz clic con el botón derecho, elige **New Folder** y ponle un nombre, por ejemplo `From-Work-2026`.

La disposición es como esta, aquí con Google Drive a la izquierda y MEGA a la derecha:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView en Windows con carpetas de Google Drive en el panel izquierdo y carpetas de MEGA en el derecho; cada barra de ruta muestra el espacio libre" class="img-large img-center" />

rclone no puede leer de antemano el tamaño de los Documentos, Hojas de cálculo y Presentaciones de Google ([documentación de rclone](https://rclone.org/drive/)), así que deja algo de margen.

## Paso 4 — Configura una copia con dos destinos

1. En la pestaña **Home**, haz clic en **Copy**.
2. En **Configure Storage**, haz clic en el icono de carpeta junto a **Source** y elige una carpeta de tu lista, por ejemplo `WorkDrive:Personal`.
3. Establece **Destination** en `MyDrive:From-Work-2026/Personal`.
4. Opcional: haz clic en **Add Destination** y elige una carpeta de un disco externo. Así, una sola ejecución llena los dos lugares.
5. Haz clic en **Next**.

Este es el paso **Configure Storage** del cuadro de diálogo **Sync**, con **Add Destination** debajo del destino. Elige **Copy** para esta tarea: la advertencia naranja se refiere a Sync, que iguala el destino al origen y puede eliminar archivos allí.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Cuadro de diálogo Sync de RcloneView en Configure Storage con Google Drive como Source, MEGA como Destination, el botón Add Destination y una advertencia de que una sincronización puede eliminar datos del destino" class="img-large img-center" />

## Paso 5 — Revisa los filtros y haz un Dry run

1. En **Advanced Settings**, deja los valores predeterminados y haz clic en **Next**.
2. En **Filtering Settings**, mira el filtro predefinido **Google Docs**. Si está marcado, esos archivos se omiten; desmárcalo para incluirlos.
3. Para omitir una subcarpeta que pertenece a la empresa, añade una regla personalizada como `Clients/`, que excluye todas las carpetas con ese nombre.
4. Haz clic en **Dry run** y luego en **See details**, y revisa si la lista contiene algo que deba quedarse.

Ahora deberías ver un resumen como este: cuánto se transferirá y 0 archivos que eliminar.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Resultado de Dry run en RcloneView que indica que se transferirán 7 MB, se eliminarán 0 archivos y 0 directorios, 10 de 10 archivos, con See details, Cancel y Run" class="img-large img-center" />

Los Documentos, Hojas de cálculo y Presentaciones de Google se exportan durante la copia, de forma predeterminada como `docx`, `xlsx` y `pptx` ([documentación de rclone](https://rclone.org/drive/)). Obtienes archivos editables, pero no los hilos de comentarios ni el historial de versiones de los originales.

## Paso 6 — Ejecútala

1. En el resultado de Dry run, haz clic en **Run**. Se ejecuta el trabajo que acabas de previsualizar.
2. Observa la pestaña **Transfer** hasta que la entrada tenga una hora en **Completed at**.
3. Repite los pasos 4 y 5 con la siguiente carpeta de tu lista, o haz clic en **Save to Jobs** en el cuadro de diálogo para guardar la configuración para una segunda ejecución.

Ahora deberías ver las carpetas en tu Drive personal.

## Comprueba que funcionó

1. Abre la carpeta de trabajo a la izquierda y su copia a la derecha, y haz clic en **Compare** en la pestaña **Home**.
2. Activa **Show left-only files**. Lo que aparezca en la lista no ha llegado: selecciónalo y haz clic en **Copy right**.
3. Los archivos de Google exportados pueden aparecer como diferencias porque cambió su formato. Abre dos o tres para asegurarte de que se leen bien.
4. Haz lo mismo con el disco externo.

<RvCta title="Llévate tus propios archivos" subtitle="Abre tu Google Drive del trabajo y el personal en una sola ventana, previsualiza la lista y copia a tu Drive y a un disco externo en una sola ejecución." bullets={["Dos cuentas de Google en paralelo", "Varios destinos en una sola copia", "Repite hasta que te vayas: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

Si te quedan semanas y los archivos aprobados siguen cambiando, guarda la copia como trabajo y deja que Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) la ejecute: en el paso de programación del trabajo, elige **Simple** y **Every week**. RcloneView tiene que estar en ejecución en ese momento ([guía de programación](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)).

Una copia repetida reemplaza las versiones anteriores en tu Drive personal. Para conservarlas, activa **Keep old versions** (PLUS) en **Advanced Settings**; los archivos reemplazados pasan a una carpeta de copia de seguridad con fecha.

En tu último día, abre **Remote Manager** y haz clic en **Delete** en `WorkDrive`. Eso elimina la conexión, no los archivos.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Google bloquea el inicio de sesión de la cuenta de trabajo | Tu administrador restringe las aplicaciones de terceros | Pide a TI que la apruebe o que te entregue los archivos |
| Faltan documentos y hojas de cálculo en la copia | El filtro predefinido **Google Docs** estaba marcado | Desmárcalo y ejecútala de nuevo |
| Las subidas se detienen porque el Drive personal está lleno | Se ha agotado el espacio gratuito | Envía las carpetas grandes al disco externo o consulta [Almacenamiento de Google lleno](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview) |
| "Google Drive daily upload limit reached" | Google permite 750 GB de subidas por usuario en 24 horas ([Ayuda de Google Workspace](https://support.google.com/a/answer/172541), a diciembre de 2026) | Ejecuta el trabajo de nuevo un día después; los archivos ya copiados se omiten |

## FAQ

**¿Puede ver mi empresa que he hecho esto?** Da por hecho que sí. La consola de administración de Google muestra las aplicaciones de terceros que han accedido a los datos de la organización ([Ayuda de Google Workspace](https://support.google.com/a/answer/7281227)).

**¿Y las unidades compartidas?** Los archivos que contienen pertenecen a la organización, así que esta guía no los toca.

## Qué es gratis y qué necesita PLUS

- Remotos de Google Drive, el Explorer de dos paneles y **Get Size**: gratis.
- Copia a varios destinos, filtros y Dry run: gratis.
- Folder Compare y Job History: gratis.
- Job Scheduling: PLUS.
- Keep old versions: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Para mantener tu Drive personal respaldado en otro lugar, configura un trabajo repetible con [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Ayuda de Google Drive: hacer que otra persona sea propietaria de tu archivo](https://support.google.com/drive/answer/2494892) · [Ayuda de Google Workspace: transferir archivos de Drive a un nuevo propietario como administrador](https://support.google.com/a/answer/1247799) · [Ayuda de Google Workspace: controlar qué aplicaciones acceden a los datos](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Guías relacionadas:**

- [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [¿Almacenamiento de Google lleno? Mueve archivos de Drive a otra nube](https://rcloneview.com/support/blog/google-storage-full-move-drive-files-to-another-cloud-rcloneview)
- [¿Dejas tu trabajo? Copia tus archivos de OneDrive del trabajo](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)

<CloudSupportGrid />
