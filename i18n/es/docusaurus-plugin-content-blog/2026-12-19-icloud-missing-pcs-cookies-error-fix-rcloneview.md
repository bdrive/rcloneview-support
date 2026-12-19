---
slug: icloud-missing-pcs-cookies-error-fix-rcloneview
title: "iCloud \"Missing PCS cookies from the request\" (HTTP 423) — solución para rclone y RcloneView"
authors:
  - casey
description: "Soluciona el error de iCloud \"Missing PCS cookies from the request\" (HTTP 423) en rclone y RcloneView: acceso web, aprobación de la protección de datos avanzada y una reconexión limpia."
keywords:
  - 'iCloud "Missing PCS cookies from the request" (HTTP 423) solución'
  - '"Missing PCS cookies from the request" rclone'
  - rclone iCloud error HTTP 423 Locked
  - rclone iclouddrive error requestPCS
  - iCloud protección de datos avanzada rclone
  - Access iCloud Data on the Web rclone
  - rclone config reconnect iCloud
  - el remoto de iCloud Drive no funciona en RcloneView
  - rclone iCloud restablecer trust_token cookies
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud "Missing PCS cookies from the request" (HTTP 423) — solución para rclone y RcloneView

:::tip[Respuesta rápida]

- Apple se negó a entregar a rclone las claves adicionales que necesita para leer iCloud Drive. Activa **Access iCloud Data on the Web**, aprueba el aviso en tu iPhone y luego ejecuta `rclone config reconnect` sobre el remoto. Si eso falla, borra el remoto y vuelve a crearlo.
- Hasta cinco pasos en la pestaña **Terminal** de RcloneView, con el iPhone a mano. Los cambios en los ajustes de Apple pueden tardar horas en aplicarse.
- Todos los pasos de esta guía son gratuitos. Las ejecuciones programadas (PLUS) y RcloneView Email Relay (PLUS) están en la prueba gratuita de 14 días.

:::

Terminaste `rclone config` para iCloud Drive, el código 2FA se aceptó y el remoto aparece en RcloneView. Entonces el primer listado falla con `HTTP error 423 (423 Locked)` y `"errorReason":"Missing PCS cookies from the request"`. Algunas personas lo ven aunque están seguras de que la protección de datos avanzada está desactivada. Esto es lo que significa el mensaje y cómo eliminarlo.

<!-- truncate -->

## Qué significa "Missing PCS cookies from the request"

El inicio de sesión con 2FA da a rclone una sesión. Leer archivos de iCloud Drive también requiere cookies PCS de Apple. Si tienes activada la protección de datos avanzada (ADP), rclone pide estas cookies después del 2FA, y Apple puede querer que lo apruebes primero en un dispositivo de confianza. Si las cookies nunca llegan, cada petición recibe la respuesta HTTP 423 "Locked". La documentación de rclone lo explica así: el error, o un error `requestPCS:`, significa "the ADP approval flow did not complete successfully" ([rclone: solución de problemas de iCloud Drive](https://rclone.org/iclouddrive/#troubleshooting), a diciembre de 2026).

La parte de Apple: con ADP activada, el acceso a tus datos a través de iCloud.com está desactivado de forma predeterminada y tienes que activarlo ([Apple: descripción general de la seguridad de los datos de iCloud](https://support.apple.com/en-us/102651), a diciembre de 2026).

En RcloneView aparece cuando abres el remoto de iCloud Drive en un panel del Explorer, o cuando un trabajo que lee de él termina como **Errored** en Job History. En la pestaña **Terminal**, `rclone lsd icloud:` muestra el mensaje completo.

Ten en cuenta que iCloud Drive es un backend experimental en rclone (Tier 4, [rclone support tiers](https://rclone.org/tiers/)). Puede fallar o cambiar cuando Apple cambia su servicio, y RcloneView no tiene un formulario para él: el remoto se crea con `rclone config`.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| **Access iCloud Data on the Web** está desactivado | iPhone: Ajustes > [tu nombre] (Cuenta de Apple) > iCloud | Actívalo (paso 2) |
| ADP está activada y se perdió la aprobación en el dispositivo de confianza | El error apareció justo después de la configuración; no se aceptó ningún aviso de aprobación en el iPhone o el Mac | Reconecta y aprueba el aviso (paso 3) |
| El remoto conservó cookies o un token de confianza caducados | Los pasos 2 y 3 están hechos pero el error sigue | Borra el remoto y vuelve a crearlo (paso 4) |
| Apple aún no ha aplicado un ajuste cambiado | Cambiaste el acceso web o ADP en el último día | Espera y luego repite el paso 3 o 4 (paso 5) |
| Usas un rclone antiguo | `rclone version` en el Terminal; un rclone externo antiguo en **Rclone Connections** | Usa el rclone integrado o actualiza el externo |

El consejo sobre ADP cambió con el tiempo. En enero de 2025, el autor de rclone respondió en el foro que ADP no era compatible y había que desactivarla ([foro de rclone](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)). La documentación actual de rclone dice que ADP es compatible con el paso de aprobación. Prueba primero la vía de aprobación; desactivar ADP es la alternativa de último recurso.

## Arréglalo paso a paso

### Paso 1 — Confirma que es el error PCS

1. En RcloneView, haz clic en la pestaña **Terminal** de la parte inferior.
2. Ejecuta `rclone listremotes` para ver el nombre exacto del remoto.
3. Ejecuta `rclone lsd icloud:` (usa el nombre de tu remoto).

Ahora deberías ver tus carpetas de iCloud Drive (nada que arreglar) o el mensaje `423 Locked` / `Missing PCS cookies from the request`. Cualquier otro error, como una contraseña incorrecta, corresponde a [Soluciona errores de sincronización de iCloud Drive](https://rcloneview.com/support/blog/fix-icloud-drive-sync-errors-rcloneview). La [guía del Terminal](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview) explica la pestaña en sí.

### Paso 2 — Activa el acceso web a los datos de iCloud

1. En tu iPhone, abre **Ajustes** y toca tu nombre.
2. Toca **iCloud**.
3. Activa **Access iCloud Data on the Web**.

Ahora deberías ver el interruptor activado. Con ADP activada está desactivado de forma predeterminada, así que compruébalo aunque nunca lo hayas tocado.

### Paso 3 — Vía A: reconecta y aprueba en tu dispositivo

1. Mantén tu iPhone (u otro dispositivo Apple de confianza) desbloqueado a tu lado.
2. En el Terminal, ejecuta:

```
rclone config reconnect icloud:
```

3. Introduce el código 2FA cuando rclone pida `config_2fa`. Escribe `sms` en su lugar si quieres el código por mensaje de texto.
4. Si aparece un aviso de aprobación en el iPhone o el Mac, apruébalo.
5. Vuelve a ejecutar `rclone lsd icloud:`.

Ahora deberías ver las carpetas de primer nivel de iCloud Drive. Si el 423 continúa, ve al paso 4.

### Paso 4 — Vía B: vuelve a crear el remoto con un inicio de sesión limpio

La documentación de rclone dice que un estado de autenticación caducado puede sobrevivir a una reconexión. Borra los campos `cookies` y `trust_token`, o borra el remoto y vuelve a crearlo. Volver a crearlo es lo más sencillo:

1. En la pestaña **Remote**, abre **Remote Manager** y borra el remoto de iCloud. Tus archivos en iCloud no se tocan.
2. En el Terminal, ejecuta `rclone config` y elige `n` para un remoto nuevo.
3. Usa el **mismo nombre** que antes (por ejemplo `icloud`), para que los trabajos guardados lo sigan encontrando.
4. En `Storage>`, escribe `iclouddrive`. Deja `service` en su valor predeterminado `drive`. Introduce tu Apple ID y tu contraseña normal (rclone no acepta contraseñas específicas de app).
5. Introduce el código 2FA, aprueba cualquier aviso en tu dispositivo y confirma con `y`.

Ahora deberías volver a ver el remoto en **Remote Manager**, y `rclone lsd icloud:` lista tus carpetas. La [guía de iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) muestra cada pregunta de `rclone config`.

Si intentas usar **New Remote** para esto, RcloneView para macOS (1.7.7) muestra el cuadro de diálogo de abajo. iCloud Drive se configura en el Terminal.

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="Cuadro de diálogo Add iCloud Drive de RcloneView para macOS sobre la lista de proveedores de New Remote, que indica que iclouddrive solo se puede añadir mediante la interfaz de línea de comandos, con los botones Use CLI instead y Cancel" class="img-large img-center" />

### Paso 5 — Vía C: da tiempo a Apple o desactiva ADP

1. Si acabas de cambiar **Access iCloud Data on the Web** o ADP, espera. El autor de rclone indicó que el cambio "may not take effect immediately", a veces unas horas o un día, y sugirió borrar la configuración y reconectar hasta que funcione ([respuesta en el foro](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)).
2. Si la vía A y la vía B siguen fallando con ADP activada, puedes desactivar ADP en el iPhone (Ajustes > [tu nombre] > iCloud > **Advanced Data Protection**) y repetir el paso 4. ADP añade cifrado de extremo a extremo a más datos de iCloud ([Apple](https://support.apple.com/en-us/102651)), así que decide si quieres esa contrapartida antes de cambiarlo.

Un usuario del foro de rclone informó del mismo 423 con ADP ya desactivada y el acceso web activado ([hilo](https://forum.rclone.org/t/missing-pcs-cookies-from-the-request-even-with-adp-disabled-prior-to-ever-using-rclone/52868)). En ese caso, los pasos 4 y 5 (remoto limpio y luego tiempo) son los que quedan por probar.

## Confirma que está arreglado

1. En el Terminal, `rclone lsd icloud:` lista tus carpetas sin 423.
2. Abre el remoto de iCloud en un panel del Explorer y abre dos o tres carpetas.
3. Ejecuta el trabajo que falló. Abre **Job Manager**, haz clic en el icono **History** junto a él y comprueba que la nueva ejecución muestra **Completed**.

<RvCta title="Reconecta iCloud Drive sin salir de la app" subtitle="RcloneView ejecuta rclone config reconnect en su propio Terminal, y su Explorer y Job History muestran al momento si iCloud Drive vuelve a responder." bullets={["Terminal integrado con el rclone incluido", "Job History marca como Errored las ejecuciones fallidas", "Trabajos programados con avisos por correo (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Deja el acceso web activado.** Desactivar **Access iCloud Data on the Web** más adelante puede hacer que vuelva el error.
- **Cuenta con volver a iniciar sesión cada mes.** Según la [documentación de rclone](https://rclone.org/iclouddrive/), el token de confianza de iCloud es válido durante 30 días (a diciembre de 2026); después, vuelve a ejecutar `rclone config reconnect icloud:`.
- **Previsualiza primero.** Un **Dry run** gratuito del trabajo lista los archivos de iCloud antes de copiar nada, así que un inicio de sesión roto se detecta antes de la ejecución real.
- **Entérate el mismo día.** Las notificaciones por correo a través de tu propio servidor SMTP son gratuitas. RcloneView Email Relay (PLUS — incluido en la prueba gratuita de 14 días) las envía sin servidor SMTP. Si el trabajo se ejecuta de noche con Job Scheduling (PLUS), el correo te avisa de que el remoto de iCloud necesita atención antes de la siguiente ejecución.

## ¿Sigues atascado?

1. Abre Settings → **Embedded Rclone** y activa **Enable rclone Logging**.
2. Pon **Log level** en DEBUG y haz clic en **Restart Embedded Rclone**.
3. Vuelve a ejecutar `rclone lsd icloud:` o el trabajo que falla.
4. Haz clic en **Open log folder** y envía el registro (sin tu Apple ID) a rcloneview@bdrive.com o publícalo en el [foro de RcloneView](https://forum.rcloneview.com).

## Preguntas frecuentes

**¿Corren peligro mis datos de iCloud si borro el remoto?** No. Borrar un remoto en Remote Manager solo elimina la configuración de conexión.

**¿Esto se aplica también a iCloud Photos?** En RcloneView, iCloud Photos es un remoto Beta independiente y de solo lectura. Esta entrada trata el remoto `iclouddrive` para iCloud Drive.

**¿Puedo usar una contraseña específica de app para evitarlo?** No. La documentación de rclone dice que solo funciona tu contraseña normal del Apple ID con 2FA.

## Qué es gratis y qué necesita PLUS

- La pestaña Terminal, Remote Manager y la reconexión del remoto: gratis.
- Dry Run, Job History y el registro de rclone: gratis.
- Notificaciones por correo con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con iCloud Drive respondiendo de nuevo, retoma la tarea que empezaste, por ejemplo sacar los archivos con [Migra iCloud Drive a Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [Apple: descripción general de la seguridad de los datos de iCloud](https://support.apple.com/en-us/102651) · [foro de rclone: HTTP error 423 "Missing PCS cookies from the request"](https://forum.rclone.org/t/rclone-1-69-icloud-issue-http-error-423-missing-pcs-cookies-from-the-request/49494)

---

**Guías relacionadas:**

- [iCloud Drive (conexión con la CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Usar el Terminal en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [Migra iCloud Drive a Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)
- [Notificaciones de trabajos por correo SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Previsualiza una sincronización con Dry Run antes de transferir](https://rcloneview.com/support/blog/dry-run-preview-sync-before-transfer-rcloneview)

<CloudSupportGrid />
