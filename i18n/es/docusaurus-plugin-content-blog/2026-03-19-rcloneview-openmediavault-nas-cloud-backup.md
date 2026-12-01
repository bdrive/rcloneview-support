---
slug: rcloneview-openmediavault-nas-cloud-backup
title: "Usa RcloneView con OpenMediaVault — Copia de seguridad en la nube para tu NAS DIY"
authors:
  - tayson
description: "OpenMediaVault convierte cualquier PC en un NAS. Conecta RcloneView a tus recursos compartidos de OMV para sincronizarlos con el almacenamiento en la nube, con copias de seguridad externas y gestión multi-nube."
keywords:
  - copia de seguridad en la nube openmediavault
  - openmediavault rclone
  - sincronización en la nube omv
  - copia de seguridad s3 openmediavault
  - omv rcloneview
  - copia de seguridad externa openmediavault
  - omv google drive
  - openmediavault docker rclone
  - copia de seguridad en la nube nas diy
  - solución de copia de seguridad omv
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

# Usa RcloneView con OpenMediaVault — Copia de seguridad en la nube para tu NAS DIY

> OpenMediaVault (OMV) te ofrece un NAS potente con hardware económico. Pero el almacenamiento local por sí solo no es seguro. Añade RcloneView para enviar los datos de tu NAS a la nube y así tener recuperación ante desastres.

OpenMediaVault es el sistema operativo NAS de referencia para creadores DIY — ejecútalo en un PC antiguo, una Raspberry Pi o hardware específico. Ofrece RAID, uso compartido SMB/NFS y una interfaz web. Lo que no ofrece es copia de seguridad en la nube. RcloneView llena ese vacío desde tu escritorio, conectándose a tus recursos compartidos de OMV y sincronizándolos con cualquiera de más de 70 proveedores de la nube.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## ¿Por qué OMV + RcloneView?

Las funciones integradas de OMV gestionan bien el almacenamiento local, pero la integración con la nube es limitada. RcloneView añade:

- **Más de 70 proveedores de la nube** — Google Drive, S3, B2, Wasabi y más
- **Gestión visual de archivos** — explora el NAS junto al almacenamiento en la nube
- **Copias de seguridad programadas** — protección externa automatizada
- **Verificación** — la Comparación de Carpetas confirma la integridad de la copia de seguridad
- **Cifrado** — remotos crypt para copias de seguridad privadas

## Cómo conectar RcloneView a OMV

RcloneView es una aplicación de escritorio para Windows, macOS y Linux, no una imagen de Docker, así que no se ejecuta dentro de OMV. Elige una de estas dos configuraciones:

- **Recursos compartidos como remotos (lo más sencillo)** — ejecuta RcloneView en tu equipo y añade tus carpetas compartidas de OMV como remoto SMB o SFTP.
- **rclone en OMV** — OMV admite Docker a través del plugin omv-extras. Ejecuta la imagen oficial de rclone `rclone/rclone` con tus carpetas compartidas montadas como volúmenes e iníciala con `rclone rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572`. Después, añádela en RcloneView en **Settings > Rclone Connections > New Connection** con `http://<omv-ip>:5572` y el mismo usuario y contraseña, pulsa **Test Connection** y guarda. Así las transferencias se ejecutan en el NAS. Mantén el puerto 5572 accesible solo desde tu red local.

RcloneView inicia por sí mismo los trabajos programados, así que mantenlo abierto en un equipo que permanezca encendido.

## Flujos de Trabajo Clave

### Copia de seguridad de recursos compartidos en la nube

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="OMV to cloud backup" class="img-large img-center" />

### Programar copias de seguridad externas nocturnas

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule OMV backup" class="img-large img-center" />

### Verificar la integridad de la copia de seguridad

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Verify OMV backup" class="img-large img-center" />

### Cifrar datos sensibles

Usa remotos crypt para cifrar las copias de seguridad antes de que salgan de tu red.

## Configuración Recomendada

| Recurso Compartido OMV | Destino de la Copia de Seguridad | Programación |
|-----------|-------------------|----------|
| Documentos | Google Drive | Cada 6 horas |
| Fotos | Backblaze B2 | Cada noche |
| Multimedia | Wasabi | Cada noche |
| Configuración del sistema | B2 | Semanal |

## Primeros Pasos

1. **Instala RcloneView** en tu equipo con Windows, macOS o Linux.
2. **Conecta tus recursos compartidos de OMV** como remotos SMB o SFTP, o ejecuta `rclone rcd` con la imagen de Docker de rclone en OMV (Docker mediante omv-extras) y añádelo en Rclone Connections.
3. **Añade cuentas en la nube** y crea trabajos de copia de seguridad.
4. **Programa y verifica**.

NAS DIY, copia de seguridad en la nube de nivel profesional.

---

**Guías Relacionadas:**

- [Ejecuta Rclone en Docker con la configuración de RcloneView](https://rcloneview.com/support/blog/run-rcloneview-docker-container-cloud-sync)
- [Combina RcloneView con TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup-sync)
- [Usa RcloneView con Unraid](https://rcloneview.com/support/blog/run-rcloneview-unraid-server-cloud-sync)

<CloudSupportGrid />
