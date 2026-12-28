---
slug: smb-attempted-logon-is-invalid-nas-fix-rcloneview
title: "SMB \"The attempted logon is invalid\" al conectar con un NAS — Corrige el usuario, la contraseña o el dominio"
authors:
  - robin
description: "SMB \"The attempted logon is invalid\" en un NAS significa que el servidor rechazó el usuario, la contraseña o el dominio. Encuentra el campo erróneo y corrígelo en RcloneView."
keywords:
  - 'SMB "The attempted logon is invalid" al conectar con un NAS'
  - 'couldn''t connect SMB response error'
  - 'error de autenticación SMB en rclone'
  - 'rclone SMB bad username or authentication information'
  - 'STATUS_LOGON_FAILURE NAS'
  - 'dominio WORKGROUP en rclone SMB'
  - 'fallo de inicio de sesión SMB en Synology'
  - 'el recurso SMB funciona en Windows pero no en rclone'
  - 'remoto SMB en RcloneView'
tags:
  - RcloneView
  - smb
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SMB "The attempted logon is invalid" al conectar con un NAS — Corrige el usuario, la contraseña o el dominio

:::tip[Respuesta rápida]

- El NAS respondió y rechazó el inicio de sesión. Abre **Edit Remote**, introduce la cuenta del NAS en **user**, vuelve a escribir su contraseña real en **pass** y deja **domain** de nuevo en `WORKGROUP`, salvo que tu NAS se haya unido a un dominio de Windows.
- Cuatro pasos. Ten a mano el nombre de usuario y la contraseña del NAS, y un acceso de administrador por si hay que cambiar la propia cuenta.
- Todo en esta solución es gratis, incluida la protección que impide que RcloneView repita una contraseña rechazada.

:::

Estás añadiendo tu NAS a RcloneView para que sus carpetas tengan una segunda copia en la nube. La dirección es correcta, el recurso compartido se abre bien en Windows o en Finder y, aun así, la conexión termina en un error de inicio de sesión. Eso acota el problema: la red funciona, y uno de los tres campos de acceso no coincide con lo que espera el NAS.

<!-- truncate -->

## Qué significa "The attempted logon is invalid"

El mensaje completo de rclone, el motor que hay dentro de RcloneView, es este:

```
couldn't connect SMB: response error: The attempted logon is invalid. This is either due to a bad username or authentication information.
```

La segunda mitad es la respuesta del propio servidor. Microsoft recoge ese texto como el estado `0xC000006D`, `STATUS_LOGON_FAILURE` ([valores NTSTATUS de Microsoft](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55), a diciembre de 2026). Por tanto, puedes dejar de revisar cables, cortafuegos y el puerto 445: un equipo en esa dirección recibió tu inicio de sesión y lo rechazó.

Aparece cuando abres el remoto o cuando un montaje o un trabajo intenta usarlo. En RcloneView 1.6 o posterior, el panel muestra entonces **Sign-in failed**, el motivo y los botones **Edit Remote** y **Retry**.

Hay dos mensajes parecidos con otra solución:

- "The user account has been automatically locked because too many invalid logon attempts…" significa que la cuenta está bloqueada. Desbloquéala primero en el NAS.
- "The specified share name cannot be found on the remote server" significa que el inicio de sesión funcionó y que el nombre del recurso compartido en la ruta es incorrecto.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| Contraseña incorrecta o antigua | Inicia sesión en la página web del NAS con la misma cuenta | Vuelve a escribirla en **pass** (Paso 2) |
| **user** está vacío o contiene el nombre de usuario de tu ordenador | Mira el campo **user**; si está en blanco, rclone usa el nombre de usuario actual ([rclone SMB](https://rclone.org/smb/)) | Introduce el nombre de la cuenta del NAS |
| **domain** no coincide | Busca `localhost`, el nombre de un PC o un dominio de empresa antiguo | Pon `WORKGROUP`, el valor predeterminado de rclone, o tu dominio de Windows real |
| La contraseña de `rclone.conf` se escribió a mano | Tú o un script editasteis el archivo | Vuelve a escribir la contraseña en el formulario, no en el archivo |
| La cuenta no tiene permitido usar SMB | El mismo acceso falla también desde Windows o Finder | Permite SMB para la cuenta en el NAS (Paso 4) |
| Intentaste conectar sin credenciales | **user** y **pass** están vacíos | Usa una cuenta; para acceso de invitado, introduce `guest` con la contraseña vacía |

## Solución paso a paso

RcloneView es una aplicación de escritorio que accede al NAS por la red. Estos pasos se hacen en tu ordenador, no en el NAS.

### Paso 1 — Abre el remoto rechazado

1. En la pestaña **Remote**, haz clic en **Remote Manager**.
2. Busca la tarjeta con el aviso **Sign-in failed**. Si tienes varios remotos del NAS, aquí verás qué acceso se rechazó.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager de RcloneView con las tarjetas de MEGA, Google Drive y Home NAS con anillos de uso, y Office NAS con un icono de candado y Sign-in failed" class="img-large img-center" />

3. Haz clic en **Open** para leer el motivo en el panel del Explorer y después en **Edit Remote**.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Panel del Explorer de RcloneView con un icono de candado, Sign-in failed, el motivo del rechazo y los botones Edit Remote y Retry" class="img-large img-center" />

Las capturas muestran un remoto SFTP. Un remoto SMB muestra la misma pantalla, con el mensaje de inicio de sesión anterior en lugar del texto de SSH.

Ahora deberías ver la configuración del remoto. Hay más formas de llegar a ella en [Añadir y gestionar almacenamientos remotos](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager).

### Paso 2 — Corrige user, pass y domain

Estos son los campos de un remoto SMB, aquí en el formulario de uno nuevo:

<img src="/support/images/en/captures/macos/new-remote-smb-mac-dark-01.png" alt="Formulario Add SMB / CIFS de RcloneView con Remote name Office NAS SMB, host 192.168.1.20, port 445, user demo, el campo pass vacío, domain WORKGROUP y el botón Add Remote" class="img-large img-center" />

1. **host**: solo la dirección o el nombre del NAS, como `192.168.1.20`. No incluyas `smb://`, barras invertidas ni el nombre del recurso compartido.
2. **port**: `445`, salvo que lo hayas cambiado en el NAS.
3. **user**: la cuenta creada en el NAS, como `backup`. Un nombre de usuario de Windows o Mac solo sirve si el NAS tiene una cuenta con el mismo nombre y la misma contraseña.
4. **pass**: bórralo y escribe la contraseña real. No pegues el valor ofuscado de `rclone.conf`.
5. **domain**: `WORKGROUP` para un NAS doméstico o de oficina pequeña con cuentas locales. Si el NAS se ha unido a un dominio de Windows, introduce el nombre de ese dominio.
6. Haz clic en **Save**.

Ahora deberías estar de vuelta en RcloneView con el acceso actualizado.

Dos casos del foro de rclone se debieron a la contraseña y al dominio. Un usuario descubrió que su contraseña [no se había ofuscado con obscure en el archivo de configuración](https://forum.rclone.org/t/authentication-error-if-i-try-to-connect-an-smb-server/43061), que es la forma en que rclone la necesita. Otro, que había empezado con `domain = localhost`, podía abrir el recurso compartido en Windows pero no en rclone, y al final [informó de un problema de dominio](https://forum.rclone.org/t/smb-share-working-in-windows-but-not-rclone/47320) como causa.

### Paso 3 — Prueba el mismo acceso fuera de RcloneView

Si el inicio de sesión se sigue rechazando, averigua si el fallo está en la cuenta o en el remoto.

- **Windows:** abre el Símbolo del sistema y ejecuta la línea siguiente con tu propia dirección, recurso compartido y cuenta. El `*` hace que Windows pida la contraseña ([Microsoft: net use](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/gg651155%28v=ws.11%29), a diciembre de 2026).

```
net use \\192.168.1.20\backup * /user:backup
```

- **macOS:** en Finder, elige **Go** > **Connect to Server**, introduce `smb://192.168.1.20` e inicia sesión con la misma cuenta ([Apple: conectarse a servidores](https://support.apple.com/guide/mac-help/connect-mac-shared-computers-servers-mchlp1140/mac), a diciembre de 2026).

Escribe las credenciales en lugar de fiarte de un recurso compartido que ya está abierto: esa ventana puede estar usando otra cuenta guardada.

Si este acceso funciona, vuelve al Paso 2 y compara **user** y **domain** letra por letra. Si también falla, continúa con el Paso 4.

### Paso 4 — Comprueba la cuenta en el NAS

En un Synology con DSM 7 (menús a diciembre de 2026), como administrador:

1. Ve a **Control Panel** > **File Services** y comprueba que **Enable SMB service** está marcado ([Synology: ajustes de SMB](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings)).
2. Ve a **Control Panel** > **Application Privileges**, selecciona SMB y haz clic en **Edit**. La cuenta debe tener **Allow**; un **Deny** en el usuario o en un grupo prevalece ([Synology: privilegios de aplicaciones](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)).
3. Si no estás seguro de la contraseña, define una nueva para esta cuenta y repite el Paso 2.

En un NAS de otra marca, busca las mismas tres cosas: servicio SMB activado, cuenta activa y cuenta con permiso para usar SMB.

## Confirma que está solucionado

1. Abre de nuevo el remoto, o haz clic en **Retry** si el mensaje sigue en pantalla.
2. El nivel superior debería mostrar los recursos compartidos del NAS como carpetas. Entra en uno y comprueba que ves archivos.
3. En **Remote Manager**, el aviso **Sign-in failed** debería haber desaparecido.
4. Copia un archivo pequeño del NAS a una carpeta local. Si el acceso funciona pero un recurso compartido sigue cerrado, a la cuenta le falta permiso sobre él.

<RvCta title="Descubre qué acceso al NAS se rechazó" subtitle="RcloneView muestra por qué el NAS rechazó tu contraseña y te lleva a los campos que debes corregir." bullets={["Una comprobación y deja de reconectar", "Remotos SMB, SFTP, FTP y WebDAV", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Crea una cuenta del NAS solo para las copias de seguridad.** Así, cambiar tu propia contraseña ya no rompe el remoto.
- **Actualiza todos los remotos tras cambiar una contraseña.** Un mismo NAS puede tener un remoto SMB y otro SFTP, cada uno con su propia contraseña guardada.
- **Recibe un aviso cuando falle una ejecución.** Si copias el NAS a una nube con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días), a las 2 de la madrugada nadie está mirando. Activa las notificaciones por correo: tu propio servidor SMTP es gratis, y RcloneView Email Relay (PLUS) no requiere configurar SMTP.

Si el NAS dejó de responder tras muchos intentos fallidos, es otro problema: consulta [¿Synology bloqueó tu IP?](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)

## ¿Sigue sin funcionar?

1. Ve a Settings > **Embedded Rclone** y marca **Enable rclone Logging**.
2. Pon el nivel de registro en **DEBUG** y haz clic en **Restart Embedded Rclone**. Esto detiene los montajes y las transferencias en curso.
3. Abre una vez el remoto SMB para reproducir el error.
4. Haz clic en **Open log folder** y busca la línea con `couldn't connect SMB`.

Publica esa línea, el modelo de tu NAS y el valor de **domain** en el [foro de RcloneView](https://forum.rcloneview.com). Elimina antes los nombres de usuario y las direcciones.

## FAQ

**El recurso compartido se abre en Windows. ¿Por qué aquí no?** Es posible que Windows inicie sesión con credenciales guardadas o con otro dominio. Compara la cuenta que usa con **user** y **domain** en el remoto.

**¿Puedo usar SFTP o WebDAV en su lugar?** Sí, si el NAS los ofrece. Ambos son gratis en RcloneView y no tienen un campo **domain** en el que equivocarse: [configuración de SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

## Qué es gratis y qué necesita PLUS

- Remotos SMB, SFTP y WebDAV: gratis.
- Protección ante fallos de inicio de sesión con **Edit Remote** y **Retry**: gratis.
- Notificaciones por correo mediante tu propio servidor SMTP: gratis.
- Job Scheduling y RcloneView Email Relay: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con los recursos compartidos abiertos, dales esa segunda copia: [Copia de seguridad 3-2-1 en casa](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) va desde el remoto del NAS hasta una copia en la nube.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Microsoft: valores NTSTATUS](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/596a1078-e883-4972-9bbc-49e60bebca55) · [rclone: SMB](https://rclone.org/smb/) · [Synology: ajustes de SMB](https://kb.synology.com/en-us/DSM/help/SMBService/smbservice_smb_settings) · [Synology: privilegios de aplicaciones](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/application_appprivilege)

---

**Guías relacionadas:**

- [Integración con Synology NAS: detección automática, configuración y transferencia de archivos](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Añadir y gestionar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Copia de seguridad 3-2-1 en casa: un NAS más una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Montar SFTP y SMB como unidades locales](https://rcloneview.com/support/blog/mount-sftp-smb-local-drive-rcloneview)

<CloudSupportGrid />
