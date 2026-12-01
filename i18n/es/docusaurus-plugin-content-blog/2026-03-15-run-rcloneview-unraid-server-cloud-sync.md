---
slug: run-rcloneview-unraid-server-cloud-sync
title: "Usa RcloneView con Unraid — Copia de seguridad en la nube y sincronización multi-nube para tu servidor"
authors:
  - tayson
description: "Unraid simplifica los servidores domésticos y de pequeñas empresas. Conecta RcloneView a tus recursos compartidos de Unraid para sincronizarlos con el almacenamiento en la nube, con copias de seguridad externas y gestión multi-nube."
keywords:
  - unraid cloud backup
  - unraid rclone
  - unraid cloud sync
  - unraid rcloneview
  - unraid s3 backup
  - unraid google drive
  - unraid offsite backup
  - unraid docker cloud sync
  - unraid backup solution
  - unraid multi cloud
tags:
  - RcloneView
  - nas
  - docker
  - platform
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Usa RcloneView con Unraid — Copia de seguridad en la nube y sincronización multi-nube para tu servidor

> Unraid es excelente para almacenamiento local. Pero los discos de paridad no protegen contra incendios, robos o ransomware. Añade RcloneView para hacer copias de seguridad de tus recursos compartidos en la nube con un gestor de archivos visual.

Unraid es una de las plataformas de servidor doméstico y de pequeña empresa más populares. Su almacenamiento basado en paridad protege contra fallos de disco, pero la protección local no es suficiente. Para una verdadera seguridad de los datos, necesitas copias de seguridad externas. RcloneView, una aplicación de escritorio que se conecta a tu servidor Unraid, le añade gestión visual en la nube y copias de seguridad programadas.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## ¿Por qué Unraid + RcloneView?

Las Community Apps de Unraid incluyen complementos básicos de rclone, pero a menudo son solo de línea de comandos o de alcance limitado. RcloneView proporciona:

- **Explorador de archivos visual** — ve tus recursos compartidos de Unraid junto al almacenamiento en la nube
- **Más de 70 proveedores de nube** — conéctate a cualquier nube desde tu servidor Unraid
- **Copias de seguridad programadas** — automatiza la protección externa
- **Comparación de carpetas** — verifica la integridad de las copias de seguridad
- **Copias de seguridad cifradas** — los remotos crypt mantienen los datos privados

## Cómo se conecta RcloneView a Unraid

RcloneView es una aplicación de escritorio para Windows, macOS y Linux. No se distribuye como imagen de Docker ni como app de Unraid y no puede ejecutarse sin interfaz (headless) en el servidor, así que conéctala a Unraid de una de estas dos formas:

- **Recursos compartidos como remotos (lo más sencillo)** — ejecuta RcloneView en tu equipo y añade tus recursos compartidos de Unraid como remoto SMB o SFTP. No se instala nada en el servidor.
- **rclone en Unraid** — ejecuta rclone a secas en un contenedor Docker en Unraid (por ejemplo, con la imagen oficial `rclone/rclone`), mapea tus recursos compartidos como volúmenes e inícialo con `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. En RcloneView, abre **Settings > Rclone Connections > New Connection**, introduce `http://<unraid-ip>:5572` con el mismo usuario y contraseña, pulsa **Test Connection** y guarda. Así las transferencias se ejecutan en el servidor. Mantén el puerto 5572 accesible solo desde tu red local.

RcloneView inicia por sí mismo los trabajos programados, así que mantenlo abierto en un equipo que permanezca encendido (puede quedarse en la bandeja del sistema).

## Flujos de trabajo clave

### Copia de seguridad de recursos compartidos en la nube

Abre tus recursos compartidos de Unraid en un panel y el almacenamiento en la nube en el otro. Crea trabajos de copia de seguridad para datos críticos:

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Unraid to cloud backup" class="img-large img-center" />

### Programar copias de seguridad nocturnas externas

Configura copias de seguridad automatizadas que se ejecuten cada noche mientras tu servidor está inactivo:

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule Unraid backups" class="img-large img-center" />

### Verificar la integridad de la copia de seguridad

La paridad protege los datos locales. Usa la Comparación de carpetas para verificar las copias de seguridad en la nube:

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify Unraid backup" class="img-large img-center" />

### Cifrar datos sensibles

Usa remotos crypt para cifrar las copias de seguridad antes de que salgan de tu servidor. Tu proveedor de nube nunca ve datos sin cifrar.

### Estrategia de copia de seguridad multi-nube

Haz copias de seguridad en dos proveedores para una protección máxima:

| Recurso compartido | Copia de seguridad principal | Copia de seguridad secundaria |
|-------|---------------|-----------------|
| Documents | Google Drive | Backblaze B2 |
| Media | Backblaze B2 | Wasabi |
| Photos | Google Drive | S3 |
| Appdata | B2 | S3 Glacier |

## Supervisa tus copias de seguridad

Revisa el historial de trabajos para asegurarte de que las copias de seguridad se completan correctamente:

<img src="/support/images/en/howto/rcloneview-basic/job-history.png" alt="Monitor backup jobs" class="img-large img-center" />

## Primeros pasos

1. **Instala RcloneView** en tu equipo con Windows, macOS o Linux.
2. **Conecta tus recursos compartidos** como remotos SMB o SFTP, o conéctate a `rclone rcd` en Unraid mediante Rclone Connections.
3. **Añade cuentas en la nube** en el gestor de remotos.
4. **Crea trabajos de copia de seguridad** para los recursos compartidos críticos.
5. **Programa y verifica** con la Comparación de carpetas.

La paridad protege contra fallos de disco. Las copias de seguridad en la nube protegen contra todo lo demás.

---

**Guías relacionadas:**

- [Ejecuta Rclone en Docker con la configuración de RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Combina RcloneView con TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Haz copias de seguridad de tu NAS en múltiples nubes](https://rcloneview.com/support/blog/backup-nas-to-multiple-clouds-rcloneview)

<CloudSupportGrid />
