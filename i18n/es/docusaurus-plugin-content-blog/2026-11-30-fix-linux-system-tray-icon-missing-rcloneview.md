---
slug: fix-linux-system-tray-icon-missing-rcloneview
title: "Solucionar el icono de la bandeja del sistema que falta en Linux — Recupera el acceso en segundo plano en RcloneView"
authors:
  - alex
description: "¿No aparece el icono de bandeja de RcloneView en Linux? Revisa la biblioteca AppIndicator, la compatibilidad de tu escritorio con la bandeja y el ajuste Start minimized para recuperar la bandeja y los montajes."
keywords:
  - icono de bandeja de rcloneview no aparece linux
  - icono de la bandeja del sistema no se muestra linux
  - libayatana-appindicator3
  - libappindicator3 linux
  - rcloneview start minimized linux
  - rclone gui bandeja del sistema linux
  - solución icono de bandeja appindicator
  - solución de problemas de rcloneview en linux
  - sincronización en la nube en segundo plano linux
tags:
  - RcloneView
  - troubleshooting
  - tips
  - linux
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Solucionar el icono de la bandeja del sistema que falta en Linux — Recupera el acceso en segundo plano en RcloneView

> Cuando el icono de bandeja de RcloneView no aparece en Linux, la causa casi siempre es una biblioteca de indicadores ausente, un escritorio sin compatibilidad con la bandeja o una combinación de ajustes que oculta la ventana.

El icono de la bandeja del sistema de RcloneView hace mucho trabajo. Desde él puedes revisar las unidades montadas, activar o desactivar montajes, iniciar un montaje nuevo y volver a abrir la ventana principal mientras los trabajos siguen ejecutándose en segundo plano. En Linux, los iconos de bandeja dependen de la pila AppIndicator y de D-Bus en lugar de una API universal, por lo que una instalación nueva en un escritorio mínimo a veces no muestra ningún icono. Las soluciones siguientes llevan unos minutos y no tocan tus remotos ni tus trabajos.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Instala la biblioteca AppIndicator que necesita RcloneView

RcloneView es una aplicación de escritorio hecha con Flutter. En Linux requiere GTK+ 3.0, un servidor de pantalla X11 o Wayland en ejecución y una biblioteca de indicadores para la bandeja: **libayatana-appindicator3-1** o **libappindicator3-1**. Sin una de ellas, la ventana principal puede abrirse, pero el icono de bandeja no tiene dónde registrarse.

Instala uno de esos paquetes con el gestor de paquetes de tu distribución, luego cierra RcloneView por completo y vuelve a iniciarlo. Los paquetes .deb y .rpm de [rcloneview.com](https://rcloneview.com/src/download.html) se instalan directamente, no a través de un repositorio de paquetes, así que puede faltar una dependencia en un sistema reducido aunque la aplicación se haya instalado sin problemas. La base probada de RcloneView es Ubuntu 22.04 LTS. En otras distribuciones, consulta el nombre del paquete de indicadores en los repositorios de tu distribución.

<img src="/support/images/en/blog/new-remote.png" alt="Ventana principal de RcloneView ejecutándose en un escritorio Linux" class="img-large img-center" />

## Confirma que tu escritorio realmente muestra iconos de bandeja

Algunos entornos de escritorio y gestores de ventanas no muestran iconos de AppIndicator de forma predeterminada y necesitan que primero actives una extensión de bandeja, un applet de panel o un módulo de barra de estado. Si los iconos de bandeja de otras aplicaciones también faltan, el problema es la sesión de escritorio, no RcloneView. Activa la compatibilidad con indicadores o status-notifier de tu entorno, cierra sesión, vuelve a iniciarla y abre RcloneView de nuevo.

Una prueba rápida: si la ventana principal se abre y puedes usar los montajes desde **Mount Manager**, la aplicación está bien y solo falta la bandeja.

<img src="/support/images/en/howto/rcloneview-basic/mount-from-mount-manager.png" alt="Gestionar montajes desde Mount Manager mientras el icono de bandeja no está disponible" class="img-large img-center" />

## Cuidado con la trampa de "Start minimized"

En Settings > General, **Start minimized** inicia RcloneView directamente en la bandeja y **Launch at login** lo inicia automáticamente al iniciar sesión. Si el icono de bandeja no puede aparecer, esos dos ajustes juntos hacen que parezca que la aplicación nunca se inició, porque se está ejecutando sin ventana y sin icono. Inicia RcloneView desde el menú de aplicaciones. Si aun así no aparece ninguna ventana, desactiva **Start minimized** hasta que la bandeja funcione. Del mismo modo, mientras falte la bandeja, activa **Quit on close** para que el botón de cerrar salga realmente de la aplicación en lugar de ocultarla donde no puedes alcanzarla.

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Revisar Job History para confirmar que los trabajos en segundo plano se ejecutaron en RcloneView" class="img-large img-center" />

## Verifica que los trabajos en segundo plano siguen ejecutándose

Los trabajos siguen ejecutándose tanto si el icono de bandeja aparece como si no. Abre **Job History** para confirmar que las ejecuciones recientes terminaron con el estado Completed. Si necesitas registros para una solicitud de soporte, activa el registro de rclone en Settings > Embedded Rclone y establece el nivel de registro en DEBUG.

## Primeros pasos

1. **Descarga RcloneView** desde [rcloneview.com](https://rcloneview.com/src/download.html).
2. Instala libayatana-appindicator3-1 o libappindicator3-1 y confirma que hay una sesión de escritorio GTK+ 3 en ejecución.
3. Activa la compatibilidad con la bandeja o los indicadores de tu escritorio y vuelve a iniciar RcloneView.
4. Vuelve a activar **Start minimized** solo después de que aparezca el icono de bandeja.

RcloneView monta y sincroniza más de 90 proveedores desde una sola ventana en Windows, macOS y Linux, y la bandeja mantiene todo eso a un clic de distancia.

---

**Guías relacionadas:**

- [Bandeja del sistema y sincronización en segundo plano — Mantén los trabajos en la nube en marcha en RcloneView](https://rcloneview.com/support/blog/system-tray-background-sync-rcloneview)
- [RcloneView en Debian Linux — Sincronización y copia de seguridad del almacenamiento en la nube](https://rcloneview.com/support/blog/rcloneview-debian-linux-cloud-sync)
- [Instalar y usar RcloneView en Linux Mint para la sincronización en la nube](https://rcloneview.com/support/blog/rcloneview-linux-mint-cloud-sync)

<CloudSupportGrid />
