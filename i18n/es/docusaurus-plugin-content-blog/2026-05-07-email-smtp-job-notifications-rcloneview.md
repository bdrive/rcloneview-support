---
slug: email-smtp-job-notifications-rcloneview
title: "Notificaciones de trabajos por correo electrónico SMTP: mantente informado del estado de sincronización en RcloneView"
authors:
  - tayson
description: "Configura notificaciones por correo electrónico gratuitas en RcloneView con tu propio servidor SMTP para recibir alertas de finalización de trabajos de sincronización, avisar a múltiples destinatarios y monitorear trabajos de copia de seguridad desatendidos por correo electrónico."
keywords:
  - notificaciones por correo electrónico de RcloneView
  - notificación de sincronización SMTP
  - alerta por correo electrónico de sincronización en la nube
  - notificación de trabajos SMTP
  - correo electrónico de monitoreo de copias de seguridad
  - notificaciones por correo gratuitas de RcloneView
  - alerta de finalización de sincronización
  - notificación por correo electrónico de rclone
tags:
  - RcloneView
  - feature
  - automation
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Notificaciones de trabajos por correo electrónico SMTP: mantente informado del estado de sincronización en RcloneView

> RcloneView puede enviarte por correo electrónico el resultado de cada trabajo de sincronización a través de tu propio servidor SMTP —gratis con cualquier licencia—, de modo que tu equipo siempre sepa cuándo termina —o falla— una copia de seguridad, sin necesidad de comprobarlo manualmente.

Ejecutar trabajos de sincronización y copia de seguridad en la nube según una programación es solo la mitad de la ecuación de automatización. La otra mitad es conocer el resultado sin tener que abrir la aplicación y revisar el Historial de trabajos manualmente. RcloneView envía notificaciones por correo electrónico a través de tu propio servidor SMTP sin coste alguno, entregando mensajes de estado de sincronización directamente a tu bandeja de entrada en el momento en que se completa un trabajo; los usuarios PLUS pueden usar en su lugar el servicio RcloneView Email Relay, que no requiere configurar SMTP. Esto hace que el monitoreo de copias de seguridad desatendidas sea práctico tanto para individuos como para equipos.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Configurar SMTP en RcloneView

Para configurar las notificaciones por correo electrónico, abre **Settings**, selecciona la pestaña **Interfaces & Notifications** y desplázate hasta **Email notifications**. Activa **Send email when job completes** y elige un **Email Service Type**: **Own SMTP Server** (la opción predeterminada, gratuita para todos los usuarios) o **RcloneView Email Relay Service** (solo PLUS, sin configuración SMTP). Para tu propio servidor, completa los **SMTP Settings**:

- **SMTP host**: El servidor de correo saliente de tu proveedor de correo electrónico (por ejemplo, `smtp.gmail.com` para Gmail o el servidor Exchange/SMTP de tu organización).
- **Port**: Normalmente el puerto **587** para STARTTLS (recomendado) o el puerto 465 para SSL. Evita el puerto 25 en la mayoría de los entornos de consumo y de nube, ya que suele estar bloqueado.
- **Username** y **Password / App key**: El usuario de tu correo y su contraseña o una contraseña específica de aplicación. Para Gmail, utiliza una App Password si la autenticación en dos pasos (2FA) está habilitada en tu cuenta.
- **From email address**: La dirección del remitente que aparecerá en los correos de notificación.

Después de ingresar los detalles, haz clic en **Send test email** para enviar un correo de prueba y confirmar que la conexión SMTP funciona antes de depender de ella para notificaciones en producción.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-01.png" alt="Email notifications in RcloneView Settings with Send email when job completes turned on and Own SMTP Server selected" class="img-large img-center" />

## Agregar destinatarios y un umbral de tamaño

Debajo de la configuración SMTP, agrega a las personas que deben recibir avisos en **Notification recipients**. Puedes agregar varias direcciones: escribe una y pulsa Enter o haz clic en Add. La lista de destinatarios es global, no por trabajo: cada vez que termina un trabajo, todas las direcciones de la lista reciben el correo con el resultado, con un asunto como "[RcloneView] SUCCESS — …" (o FAILED, PARTIAL o CANCELLED).

También puedes establecer **Only send email for jobs larger than** con un tamaño en MB o GB; los trabajos más pequeños que ese tamaño no enviarán correo. Al igual que la lista de destinatarios, este umbral se aplica a todos los trabajos. Esto es útil para trabajos que se ejecutan con frecuencia y suelen completarse sin cambios: solo recibes una notificación cuando realmente ocurrió algo significativo, reduciendo la fatiga por alertas.

<img src="/support/images/en/captures/macos/email-notifications-mac-dark-02.png" alt="SMTP settings, notification recipients, and the Only send email for jobs larger than threshold in RcloneView Settings" class="img-large img-center" />

## Casos de uso de las notificaciones por correo electrónico

**El monitoreo de copias de seguridad desatendidas** es el caso de uso principal. Si programas una copia de seguridad nocturna de tus archivos locales en Backblaze B2, configura una notificación por correo electrónico a tu dirección personal. Si el trabajo falla —debido a un corte de red, un problema de credenciales o un disco lleno—, recibirás un correo de fallo por la mañana en lugar de descubrir el problema semanas después durante un intento de recuperación.

**La conciencia del equipo** es igualmente valiosa. Cuando se completa un trabajo de sincronización en la nube compartido —por ejemplo, una sincronización semanal de una carpeta de proyecto compartida a Amazon S3—, notificar a todo el equipo confirma que la sincronización está al día sin que nadie tenga que iniciar sesión en RcloneView. Agrega la dirección de cada miembro del equipo, o un buzón compartido del equipo, a la lista de destinatarios para que todos vean los mismos resultados.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Job history in RcloneView listing completed sync jobs" class="img-large img-center" />

## Cómo empezar

1. **Descarga RcloneView** desde [rcloneview.com](https://rcloneview.com/src/download.html). Las notificaciones por correo con tu propio servidor SMTP funcionan con la licencia Free; el servicio Email Relay y la programación de trabajos requieren PLUS (incluido en la prueba gratuita de 14 días).
2. Abre **Settings** → **Interfaces & Notifications**, activa **Send email when job completes** y deja seleccionado **Own SMTP Server**.
3. Ingresa tu host SMTP, el puerto 587, el usuario, la dirección de remitente y la contraseña o clave de aplicación, y haz clic en **Send test email** para verificar la conexión.
4. Agrega las direcciones a notificar en **Notification recipients**.
5. Opcionalmente, establece **Only send email for jobs larger than** para que las notificaciones se activen solo cuando se mueva una cantidad significativa de datos.

Las notificaciones por correo electrónico en RcloneView —gratuitas con tu propio servidor SMTP— cierran el ciclo del monitoreo automatizado de copias de seguridad, dándote la tranquilidad de saber que tus trabajos de sincronización en la nube se están ejecutando correctamente, o alertándote de inmediato cuando no es así.

---

**Guías relacionadas:**

- [Alertas de notificación para la finalización de sincronización con RcloneView](https://rcloneview.com/support/blog/notification-alerts-sync-complete-rcloneview)
- [Automatiza copias de seguridad diarias en la nube con RcloneView](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)
- [Control remoto de RcloneView por Telegram](https://rcloneview.com/support/blog/rcloneview-telegram-remote-control)

<CloudSupportGrid />
