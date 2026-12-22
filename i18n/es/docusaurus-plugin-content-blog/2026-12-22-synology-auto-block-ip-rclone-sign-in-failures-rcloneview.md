---
slug: synology-auto-block-ip-rclone-sign-in-failures-rcloneview
title: "¿Synology bloqueó tu IP? Detén los fallos repetidos de inicio de sesión de rclone — desbloquea, corrige y reconecta"
authors:
  - kai
description: "¿Synology bloqueó tu IP tras fallos repetidos de inicio de sesión de rclone? Quita el bloqueo en DSM, corrige la contraseña en RcloneView y evita que se repita."
keywords:
  - ¿Synology bloqueó tu IP? Detén los fallos repetidos de inicio de sesión de rclone
  - bloqueo automático de Synology dirección IP
  - desbloquear dirección IP en Synology
  - rclone Synology error de inicio de sesión
  - rclone SFTP unable to authenticate Synology
  - lista de permitidos de Synology IP
  - el NAS bloquea el ordenador de copias de seguridad
  - rclone contraseña incorrecta bloqueo de IP
  - RcloneView Synology NAS
tags:
  - RcloneView
  - synology
  - nas
  - sftp
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Synology bloqueó tu IP? Detén los fallos repetidos de inicio de sesión de rclone — desbloquea, corrige y reconecta

:::tip[Respuesta rápida]

- Pausa todo lo que siga usando la contraseña antigua, quita la dirección IP de tu ordenador de la lista de bloqueados en DSM y corrige la contraseña en RcloneView con **Edit Remote**.
- Cinco pasos, sin terminal. Necesitas una cuenta de administrador de DSM y un segundo dispositivo, porque es posible que el ordenador bloqueado no pueda abrir DSM.
- RcloneView 1.6 o posterior se detiene tras una contraseña rechazada en remotos SFTP, FTP, WebDAV y SMB, así que no sigue sumando fallos. Esa protección es gratis.

:::

El viernes alguien cambió la contraseña del Synology de la oficina. El lunes, la copia de seguridad nocturna ha fallado, las carpetas compartidas no se abren desde el PC de copias y el NAS parece muerto desde ese único ordenador, mientras los demás trabajan con normalidad. El NAS está bien. Vio la contraseña antigua demasiadas veces y bloqueó el ordenador que la enviaba.

<!-- truncate -->

## Por qué una contraseña antigua hace que se bloquee un ordenador

El bloqueo automático de DSM bloquea una dirección IP que supera un número determinado de inicios de sesión fallidos en un número determinado de minutos. Abarca SSH, FTP, SMB, WebDAV y el propio DSM, entre otros ([Centro de conocimientos de Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), a diciembre de 2026).

Una herramienta de copias puede alcanzar ese número sin que nadie toque el teclado. rclone intenta 3 veces de forma predeterminada una sincronización fallida ([documentación de rclone](https://rclone.org/docs/)), y un script o un trabajo programado vuelve a empezar todo más tarde.

RcloneView actúa de otra manera desde la versión 1.6: comprueba una vez el inicio de sesión con contraseña y, si el NAS lo rechaza, deja de conectarse y te avisa. Desde la 1.7, los montajes y trabajos iniciados desde Mount Manager o desde una ventana de trabajo ofrecen los mismos botones **Edit Remote** y **Retry**.

## Antes de empezar

- **Una cuenta de administrador de DSM**, o la persona que la tenga.
- **Un segundo dispositivo** con otra dirección IP, como otro PC de la oficina, para abrir DSM.
- **El nombre de usuario y la contraseña actuales del NAS** para tu copia de seguridad.
- **La dirección IP del ordenador bloqueado**, que aparece en su configuración de red. Si te conectas por internet, el NAS ve en su lugar la dirección pública de tu oficina o de tu casa.
- **RcloneView 1.7 o posterior** en un ordenador con Windows, macOS o Linux. Es una aplicación de escritorio que accede al NAS por la red; no se instala en el Synology.

## Paso 1 — Detén todo lo que siga usando la contraseña antigua

Si desbloqueas primero, el siguiente intento puede devolverte enseguida a la lista.

1. En RcloneView, cancela cualquier trabajo en curso para este NAS en la pestaña **Transfer**.
2. En la pestaña **Remote**, abre **Mount Manager** y desmonta las unidades que apunten al NAS.
3. Pausa los scripts de rclone, las tareas programadas y otras herramientas de sincronización del mismo ordenador que inicien sesión en el NAS.
4. Si el bloqueo afecta a una dirección pública, haz lo mismo en todos los dispositivos que usen esa conexión. Comparten una dirección, así que cualquiera puede provocarlo.

Ahora no debería quedar nada en ese ordenador intentando acceder al NAS.

## Paso 2 — Quita tu dirección IP de la lista de bloqueados de DSM

Estos pasos siguen la página de ayuda de Synology para DSM 7:

1. Desde el segundo dispositivo, inicia sesión en DSM como administrador.
2. Ve a **Control Panel** > **Security** > **Protection**.
3. Haz clic en **Allow/Block List** y abre la pestaña **Block List**.
4. Selecciona la dirección IP de tu ordenador y haz clic en **Remove**.

Ahora deberías ver la lista sin tu dirección. Fíjate también en **Enable block expiration**: con un valor en **Unblock after (days)**, un bloqueo futuro se elimina por sí solo tras ese número de días.

Si tu dirección no estaba en la lista, el bloqueo automático no es la causa. Consulta en su lugar [Solucionar errores de conexión rechazada y tiempo de espera en SFTP](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## Paso 3 — Encuentra el remoto con la contraseña rechazada

1. En RcloneView, haz clic en **Remote Manager** en la pestaña **Remote**.
2. Busca una tarjeta que diga **Sign-in failed** donde debería estar el gráfico de almacenamiento.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager de RcloneView con tres remotos que funcionan y muestran gráficos de almacenamiento, y el remoto SFTP Office NAS con un icono de candado y Sign-in failed" class="img-large img-center" />

3. Haz clic en **Open** en esa tarjeta para leer el motivo. El panel del Explorer muestra el mensaje de rclone, con **Edit Remote** y **Retry** debajo.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Panel del Explorer de RcloneView para Office NAS con Sign-in failed, el mensaje ssh: unable to authenticate, attempted methods none password y los botones Edit Remote y Retry" class="img-large img-center" />

Este es un ejemplo de SFTP; el texto varía según el protocolo y el servidor. "Unable to authenticate" significa que el NAS respondió y rechazó la contraseña. Un tiempo de espera agotado significa que no respondió en absoluto, y así puede verse una dirección bloqueada: un usuario del foro de rclone [informó solo de errores de tiempo de espera](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) después de que su proveedor bloqueara su IP.

No hagas clic en **Retry** todavía. Con la misma contraseña incorrecta, es un inicio de sesión fallido más.

## Paso 4 — Corrige la contraseña

1. Haz clic en **Edit Remote** (o en **Edit** en la tarjeta de **Remote Manager**).
2. Comprueba **user**. Debe ser el nombre de la cuenta del NAS, no el nombre de usuario de tu ordenador.
3. Escribe la nueva contraseña en **pass**.
4. Compara **host** y **port** con la tabla siguiente y haz clic en **Save**.

| Conexión | Qué introducir | Puerto habitual |
|---|---|---|
| SFTP | **host**: la dirección del NAS, como `192.168.1.20` | 22 |
| SMB / CIFS | **host**: la dirección del NAS; **domain**: `WORKGROUP`, salvo que tu oficina use otro | 445 |
| WebDAV | **url**: la dirección completa con su puerto, como `https://abc.synology.me:5006` | En la URL |

Si DSM usa otro puerto, introduce ese. El formulario **Add SFTP** tiene los mismos campos:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formulario Add SFTP de RcloneView con Remote name Synology SFTP, host 192.168.1.20, port 22, user demo y el campo pass vacío" class="img-large img-center" />

Abre de nuevo el remoto, o haz clic en **Retry** si el mensaje sigue ahí. Ahora deberías ver las carpetas del NAS. Repite esto con cada remoto que tenga el aviso **Sign-in failed**: un mismo NAS suele tener un remoto SFTP y otro SMB, cada uno con su propia contraseña guardada. Detalles de los campos: [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp), [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav).

## Paso 5 — Evita que el ordenador de copias vuelva a bloquearse

Elige lo que encaje con tu oficina:

- **Añade el ordenador a la lista de permitidos.** En la misma ventana de DSM, abre la pestaña **Allow List**, haz clic en **Create** > **Add IP address** e introduce su dirección. Hazlo solo con un ordenador de confianza que tenga una dirección fija.
- **Usa SMB dentro de la oficina.** Según Synology, los clientes SMB hacen intentos de inicio de sesión por su cuenta, por lo que el bloqueo automático pasa por alto los primeros fallos de SMB de cada dirección y solo bloquea direcciones públicas ([la misma página](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection)). Para añadirlo, haz clic en **New Remote**, elige **SMB / CIFS**, rellena el formulario y haz clic en **Add Remote**:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formulario Add SMB / CIFS de RcloneView con Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, el campo pass vacío y domain WORKGROUP" class="img-large img-center" />

- **Asigna a las copias su propia cuenta del NAS,** para que el cambio de contraseña de un compañero no las afecte.

Deja activado el bloqueo automático: impide que extraños adivinen contraseñas.

## Comprueba que funcionó

1. Abre el remoto en el Explorer y entra en una carpeta compartida. Los archivos deberían aparecer en la lista.
2. En **Remote Manager**, la tarjeta ya no debería decir **Sign-in failed**.
3. Haz clic en **Job Manager**, selecciona tu trabajo de copia de seguridad y haz clic en **Run**. Después haz clic en su icono **History**: la última ejecución debería indicar **Completed**.
4. Vuelve a activar tus scripts y demás herramientas de sincronización de uno en uno, con la nueva contraseña. Revisa otra vez la lista de bloqueados de DSM al día siguiente.

<RvCta title="Que una contraseña antigua no te deje fuera" subtitle="RcloneView comprueba una vez la contraseña del NAS, se detiene si la rechaza y te muestra qué remoto corregir." bullets={["Funciona con SFTP, FTP, WebDAV y SMB", "Aviso Sign-in failed en Remote Manager", "Copias nocturnas del NAS: Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

Una copia nocturna fallida puede pasar desapercibida durante días. Para enterarte antes:

- Ejecuta la copia del NAS con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días), para que cada ejecución quede registrada en Job History. RcloneView debe estar en ejecución en ese momento; consulta [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- Recibe los resultados de los trabajos en el teléfono o en el correo. El correo mediante tu propio servidor SMTP es gratis; Remote Control (PLUS) informa del estado de los trabajos en Slack, Discord o Telegram.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Sign-in failed** de nuevo tras escribir la nueva contraseña | El nombre de usuario es incorrecto o la cuenta no tiene acceso a ese servicio | Comprueba **user** y pregunta al administrador si la cuenta puede usar SFTP, SMB o WebDAV |
| Bloqueado otra vez en cuestión de minutos | Otro programa o dispositivo sigue enviando la contraseña antigua | Repite el paso 1, incluidos los dispositivos que comparten una dirección pública |
| Tiempos de espera agotados, pero tu dirección no está en la lista de bloqueados | El servicio está desactivado, o lo impide un cortafuegos o un puerto incorrecto | Consulta [Solucionar errores de detección y conexión de Synology NAS](https://rcloneview.com/support/blog/fix-synology-nas-detection-connection-errors-rcloneview) |
| La dirección está permitida, pero se rechaza la cuenta | La Protección de cuentas de DSM, que es independiente, bloquea a los clientes que no son de confianza tras inicios de sesión fallidos ([Synology](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account)) | Un administrador puede quitarla en **Manage Protected Accounts**, en la pestaña **Account** |
| Un servidor distinto de tu NAS te bloquea aunque la contraseña es correcta | Demasiadas solicitudes, no inicios de sesión fallidos | Añade `--tpslimit 1` a **Global Rclone Flags** en Settings → **Embedded Rclone**. El [usuario del foro mencionado](https://forum.rclone.org/t/how-to-make-rclone-slow-ftp/26905) no informó de más bloqueos con esa opción, pero también ralentiza otros remotos |

## FAQ

**¿La protección abarca los comandos de rclone que ejecuto en un script?** No. Forma parte de RcloneView, así que actualiza la contraseña del script antes de volver a activarlo.

**¿Una clave SSH evitaría el problema?** En SFTP, una clave sustituye a la contraseña, por lo que un cambio de contraseña ya no deja inservible el remoto. Las opciones de clave están en **Show advanced options**; [Solucionar errores de autenticación con clave pública en SFTP](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview) trata los errores habituales.

## Qué es gratis y qué necesita PLUS

- Remotos SFTP, SMB y WebDAV: gratis.
- Protección ante fallos de inicio de sesión con **Edit Remote** y **Retry**: gratis.
- Ejecutar trabajos a mano, Job History y correo mediante tu propio servidor SMTP: gratis.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Ahora revisa la propia copia de seguridad: [Integración con Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) abarca desde conectar el NAS hasta copiar sus carpetas a una nube.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Synology: Protección (bloqueo automático)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [Synology: Cuenta](https://kb.synology.com/en-global/DSM/help/DSM/AdminCenter/connection_security_account) · [Synology: especificaciones de seguridad y protección de inicio de sesión](https://www.synology.com/en-us/dsm/7.4/software_spec/signin_protection) · [rclone: opciones globales y reintentos](https://rclone.org/docs/)

---

**Guías relacionadas:**

- [Synology NAS Integration with RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [SFTP remote setup](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Haz copias de seguridad de tu NAS en varias nubes](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)
- [Notificaciones de trabajos por correo SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
