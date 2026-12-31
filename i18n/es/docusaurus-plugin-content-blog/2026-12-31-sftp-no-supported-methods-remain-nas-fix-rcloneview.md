---
slug: sftp-no-supported-methods-remain-nas-fix-rcloneview
title: "SFTP \"unable to authenticate ... no supported methods remain\" — Solución para NAS y servidores"
authors:
  - morgan
description: "¿SFTP muestra unable to authenticate, no supported methods remain? Lee los corchetes del error y corrige la contraseña o la clave SSH de tu NAS en RcloneView."
keywords:
  - 'SFTP "unable to authenticate ... no supported methods remain"'
  - 'ssh handshake failed unable to authenticate'
  - 'attempted methods none password'
  - 'attempted methods none publickey'
  - 'rclone SFTP no supported methods remain'
  - 'error de inicio de sesión SFTP en Synology'
  - 'rclone SFTP key_file'
  - 'contraseña o clave SSH para SFTP en NAS'
  - 'RcloneView SFTP inicio de sesión fallido'
tags:
  - RcloneView
  - sftp
  - nas
  - synology
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# SFTP "unable to authenticate ... no supported methods remain" — Solución para NAS y servidores

:::tip[Respuesta rápida]

- El servidor respondió, pero rechazó tu inicio de sesión. Mira la palabra entre corchetes después de "attempted methods": `password` significa que rechazó la contraseña, `publickey` que rechazó la clave, y `none` sin nada más, que no acepta el tipo de inicio de sesión que configuraste.
- Abre **Edit Remote** en RcloneView, corrige **user** y **pass** o cambia a un archivo de clave, y vuelve a abrir el remoto. Para corregir la contraseña no hace falta el terminal.
- Los remotos SFTP y la protección ante fallos de inicio de sesión son gratis.

:::

Estás conectando tu ordenador al NAS por SFTP para copiar sus carpetas a una nube. La dirección es correcta, el NAS está encendido y aun así aparece una línea larga que termina en "no supported methods remain". Volver a intentarlo con los mismos datos no sirve, y en un NAS puede hacer que bloqueen tu ordenador.

<!-- truncate -->

## Qué significa "unable to authenticate ... no supported methods remain"

El mensaje completo es así:

```text
NewFs: couldn't connect SSH: ssh: handshake failed: ssh: unable to authenticate, attempted methods [none password], no supported methods remain
```

SFTP funciona sobre SSH, y esta línea viene de rclone, el motor que lleva dentro RcloneView. Tu ordenador llegó al servidor, así que el host y el puerto conducen a un servicio SSH. Lo que falló es el inicio de sesión: se agotaron todos los métodos que tu remoto podía ofrecer.

rclone puede iniciar sesión con una contraseña, un archivo de clave o un ssh-agent ([documentación de SFTP de rclone](https://rclone.org/sftp/), a diciembre de 2026). Los corchetes muestran lo que intentó. Comprobamos cada caso con rclone 1.76 en servidores de prueba:

| Entre corchetes | Qué pasó | Ve a |
|---|---|---|
| `[none password]`, a veces seguido de `keyboard-interactive` | Se envió una contraseña y fue rechazada | Pasos 2 y 3 |
| `[none publickey]` | Se ofreció una clave y fue rechazada | Paso 4 |
| `[none]` | El servidor no acepta el tipo que configuraste, por ejemplo una contraseña en un servidor que solo admite claves | Paso 4 |

`none` siempre aparece. Es la petición inicial que pregunta al servidor qué acepta.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| Contraseña incorrecta o antigua | Inicia sesión en la página web del NAS con la misma cuenta | Escríbela de nuevo en **pass** (paso 2) |
| Nombre de usuario incorrecto | **user** muestra el nombre de usuario de tu ordenador | Introduce el nombre de la cuenta del NAS (paso 2) |
| La cuenta no puede usar SFTP | Otras cuentas sí se conectan | Permítelo en el NAS (paso 3) |
| El servidor solo acepta claves | Los corchetes muestran `[none]` | Añade un archivo de clave (paso 4) |
| El servidor no conoce tu clave | Los corchetes muestran `[none publickey]` | Registra la clave pública para esa cuenta (paso 4) |
| Contraseña pegada directamente en `rclone.conf` o en un archivo de Docker | El remoto no se creó en un formulario | Introdúcela en **Edit Remote** o pásala antes por `rclone obscure` |
| El servidor solo permite ciertas redes | Funciona desde una red y no desde otra | Pide al administrador que permita tu dirección |

Las dos últimas vienen de casos reales. El dueño de un Synology había [codificado la contraseña en base64](https://forum.rclone.org/t/cannot-mount-sftp-volume-with-docker-compose/53016) para un volumen de Docker, y le indicaron que usara `rclone obscure` en su lugar. En otro hilo, un usuario del foro de rclone contó que [permitir su red en el lado del servidor SFTP](https://forum.rclone.org/t/unable-to-connect-to-sftp-no-supported-methods-remain/52976) eliminó el error, aunque el registro apuntaba a la contraseña.

## Solución paso a paso

Necesitas el nombre de la cuenta del NAS o del servidor, su contraseña o clave privada y RcloneView 1.7 o posterior en tu propio ordenador. RcloneView es una aplicación de escritorio que se conecta por la red; no la instales en el NAS.

### Paso 1 — Lee el mensaje y no hagas clic todavía en Retry

1. Abre el remoto SFTP en un panel del Explorer. Si la contraseña fue rechazada, verás **Sign-in failed** y debajo el mensaje de rclone.
2. Fíjate en la palabra entre corchetes.

Ahora deberías ver **Edit Remote** y **Retry** debajo del mensaje.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-01.png" alt="Panel del Explorer de RcloneView para el remoto SFTP Office NAS con Sign-in failed, el mensaje ssh: unable to authenticate, attempted methods none password, no supported methods remain, y los botones Edit Remote y Retry" class="img-large img-center" />

Cada reintento con la misma contraseña es otro inicio de sesión fallido. La función de bloqueo automático (Auto Block) de Synology bloquea una dirección IP cuando hay demasiados ([Synology](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection), a diciembre de 2026). RcloneView 1.6 y posteriores comprueba la contraseña una vez y se detiene si es rechazada. Otras herramientas del mismo ordenador pueden seguir intentándolo, así que ponlas en pausa.

### Paso 2 — Corrige el nombre de usuario y la contraseña

1. Haz clic en **Edit Remote**.
2. Revisa **user**. rclone pone por defecto el nombre de usuario de tu ordenador, que a menudo no es la cuenta del NAS.
3. Vacía **pass** y escribe la contraseña a mano. Una contraseña copiada puede llevar un espacio al final.
4. Revisa **host** y **port**. El valor predeterminado de SFTP es `22`, pero el NAS puede usar otro.
5. Guarda el cambio y vuelve a abrir el remoto.

Ahora deberías ver las carpetas del NAS. Los campos son los mismos que en el formulario **Add SFTP**:

<img src="/support/images/en/captures/macos/new-remote-sftp-mac-dark-01.png" alt="Formulario Add SFTP de RcloneView con Remote name Synology SFTP, host 192.168.1.20, port 22, user demo, un campo pass vacío descrito como SSH password, leave blank to use ssh-agent, y el enlace Show advanced options" class="img-large img-center" />

Para una conexión nueva, sigue la [guía de configuración de SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp).

### Paso 3 — Permite que la cuenta use SFTP en el NAS

Si la contraseña funciona en la página web del NAS pero no aquí, revisa los permisos de la cuenta. En Synology DSM 7:

1. Ve a **Control Panel** > **File Services** > **FTP** y busca la sección SFTP. **Enable SFTP service** debe estar marcado y el puerto debe coincidir con el de tu remoto.
2. Ve a **Control Panel** > **User & Group**, selecciona la cuenta y haz clic en **Edit**.
3. Comprueba que la cuenta no esté desactivada y que sus permisos de aplicaciones permitan SFTP. Si la cuenta pertenece a varios grupos, busca una denegación (Deny): [en Synology, denegar tiene prioridad sobre permitir](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_user_create).

Ahora deberías poder abrir el remoto con **Retry**. En un servidor Linux, pregunta al administrador por `PasswordAuthentication` y `AllowUsers`. La primera activa o desactiva el acceso con contraseña y la segunda limita quién puede iniciar sesión ([manual de sshd_config](https://man.openbsd.org/sshd_config)).

### Paso 4 — Otra vía: inicia sesión con una clave

Úsala cuando los corchetes muestren `[none]` o `[none publickey]`.

1. Asegúrate de que la clave **pública** (el archivo `.pub`) esté registrada en el servidor para la cuenta de **user**. El [tutorial de pares de claves](https://kb.synology.com/en-us/DSM/tutorial/How_to_log_in_to_DSM_with_key_pairs_as_admin_or_root_permission_via_SSH_on_computers) de Synology lo muestra para una cuenta de administrador. En ese proceso sí se usa el terminal.
2. En **Edit Remote**, vacía **pass** y haz clic en **Show advanced options**.
3. En `key_file`, introduce la ruta completa de la clave **privada**, por ejemplo `C:\Users\you\.ssh\id_rsa` o `~/.ssh/id_rsa`.
4. Guarda el cambio y vuelve a abrir el remoto.

Ahora deberías ver tus carpetas. Si el mensaje cambia a "no key found", la ruta apunta al archivo `.pub` o a un archivo que no es una clave.

Si tu clave tiene una frase de contraseña, introdúcela en `key_file_pass`. La [documentación de rclone](https://rclone.org/sftp/) (a diciembre de 2026) dice que las claves protegidas con frase de contraseña en el formato OpenSSH más nuevo no se pueden usar, aunque una sí se abrió en nuestra prueba con rclone 1.76. Si la tuya es rechazada, cárgala en el ssh-agent de tu ordenador y deja vacíos **pass** y `key_file`. En Windows, el único agente que admite rclone es Pageant, de PuTTY.

## Confirma que está solucionado

1. Abre el remoto y entra en una carpeta compartida. Los archivos deberían aparecer en la lista.
2. En la pestaña **Remote**, abre **Remote Manager**. Un remoto con la contraseña rechazada lleva el aviso **Sign-in failed** donde los demás muestran su almacenamiento. El tuyo ya no debería tenerlo.

<img src="/support/images/en/captures/macos/signin-protection-mac-dark-02.png" alt="Remote Manager de RcloneView, donde MEGA, Google Drive y Home NAS muestran anillos de uso del almacenamiento y el remoto SFTP Office NAS muestra un candado y Sign-in failed, el aviso que hay que buscar" class="img-large img-center" />

3. Copia un archivo pequeño al NAS y de vuelta. Así demuestras que la cuenta puede escribir además de leer.

<RvCta title="Descubre por qué tu NAS rechazó el inicio de sesión" subtitle="RcloneView muestra el mensaje de rclone junto a un botón Edit Remote y se detiene tras una contraseña rechazada." bullets={["Remotos SFTP, FTP, WebDAV y SMB", "Archivo de clave o contraseña en un formulario", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Crea una cuenta del NAS solo para copiar.** Así, cambiar tu propia contraseña no rompe el remoto.
- **Actualiza todos los remotos tras cambiar la contraseña.** Un remoto SFTP y otro SMB del mismo NAS guardan cada uno su propia copia.
- **Recibe un aviso cuando algo falle.** Si copias el NAS por la noche con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días), activa también las notificaciones por correo. Son gratis con tu propio servidor SMTP. Remote Control (PLUS) envía el estado de las tareas a Slack, Discord o Telegram.

## ¿Sigue sin funcionar?

1. En los ajustes, abre **Embedded Rclone** y marca **Enable rclone Logging**.
2. Pon **Log level** en **DEBUG** y reinicia el rclone integrado.
3. Abre el remoto una vez y haz clic en **Open log folder**.
4. Quita los nombres de host y de usuario, y publica las líneas cercanas a "handshake failed" en [forum.rcloneview.com](https://forum.rcloneview.com).

Pide también el registro del propio servidor. Suele indicar por qué rechazó el inicio de sesión, algo que el cliente nunca ve.

## FAQ

**El mismo inicio de sesión funciona en WinSCP. ¿Por qué aquí no?** Compara lo que envía cada aplicación: el nombre de usuario, el puerto y si WinSCP usa una clave guardada. Comprueba también que ambas se ejecuten en el mismo ordenador, porque un servidor que solo permite ciertas direcciones trata de forma distinta a dos equipos.

**Ya estoy conectado, pero los comandos de rclone fallan de forma rara en mi Synology. ¿Por qué?** Empieza la ruta con una barra, como en `rclone lsd "Synology SFTP:/"`. La [documentación de rclone](https://rclone.org/sftp/) cita a Synology como un servidor que necesita la `/` inicial.

**¿"connection refused" es el mismo problema?** No. En ese caso, el inicio de sesión ni siquiera empezó. Consulta [Solucionar errores de conexión rechazada y tiempo de espera en SFTP](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview).

## Qué es gratis y qué necesita PLUS

- Remotos SFTP con contraseña o clave: gratis.
- Protección ante fallos de inicio de sesión, **Edit Remote** y **Retry**: gratis.
- Notificaciones por correo mediante tu propio servidor SMTP: gratis.
- Job Scheduling: PLUS.
- Remote Control (Slack, Discord, Telegram): PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con el NAS conectado, aprovéchalo: [Integración con Synology NAS](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer) muestra cómo copiar sus carpetas a una nube.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes (a diciembre de 2026):** [rclone: SFTP](https://rclone.org/sftp/) · [Synology: SFTP](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_ftp_sftp) · [Synology: Protección (bloqueo automático)](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/connection_security_protection) · [OpenSSH: sshd_config](https://man.openbsd.org/sshd_config)

---

**Guías relacionadas:**

- [Configuración de un remoto SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [¿Synology bloqueó tu IP? Desbloquea, corrige y reconecta](https://rcloneview.com/support/blog/synology-auto-block-ip-rclone-sign-in-failures-rcloneview)
- [Copia de seguridad 3-2-1 en casa: un NAS y una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
