---
slug: rcloneview-asustor-nas-cloud-backup
title: "Usa RcloneView con un NAS ASUSTOR para copias de seguridad automáticas en la nube"
authors:
  - tayson
description: "Los NAS ASUSTOR pueden ejecutar rclone en Docker. Conecta a él RcloneView desde tu equipo para configurar copias de seguridad programadas en la nube y supervisar transferencias que se ejecutan en el NAS."
keywords:
  - rcloneview asustor nas
  - asustor nas cloud backup
  - asustor docker rclone
  - asustor cloud sync alternative
  - asustor nas rclone gui
  - asustor automated backup cloud
  - asustor mount cloud storage
  - asustor nas s3 backup
  - asustor cloud file manager
  - rcloneview nas setup
tags:
  - RcloneView
  - nas
  - platform
  - backup
  - cloud-backup
  - guide
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Usa RcloneView con un NAS ASUSTOR para copias de seguridad automáticas en la nube

> Tu NAS ASUSTOR funciona 24/7: deja que se encargue del trabajo pesado de las copias de seguridad en la nube. Ejecuta rclone en el NAS y gestiónalo desde RcloneView en tu equipo, con copias de seguridad programadas y supervisión de transferencias en tiempo real.

Los NAS ASUSTOR incluyen procesadores Intel o ARM, ejecutan el sistema operativo ADM (ASUSTOR Data Master) y admiten Docker mediante la aplicación Portainer o la línea de comandos. RcloneView en sí es una aplicación de escritorio para Windows, macOS y Linux, no una imagen de Docker, así que no se ejecuta en el NAS. Lo que se ejecuta en el NAS es rclone a secas: inicia el demonio de control remoto de rclone en un contenedor, conecta RcloneView a él y tus copias de seguridad a Backblaze B2, Google Drive o S3 se ejecutarán en el NAS mientras las gestionas desde una interfaz gráfica familiar de dos paneles.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Por qué ejecutar la copia de seguridad en la nube en tu NAS

Ejecutar la copia de seguridad en la nube directamente en tu NAS tiene varias ventajas frente a hacerlo en una estación de trabajo:

- **Las transferencias se ejecutan en el NAS**: cuando un trabajo comienza, rclone en el NAS lee y sube los datos; tu equipo envía los comandos y muestra el progreso.
- **Acceso a velocidad LAN a los datos del NAS**: no hace falta traer los archivos a un PC por la red antes de subirlos. El NAS lee directamente de sus propios discos.
- **Remotos guardados en el NAS**: los remotos en la nube que añadas mientras estés conectado se guardan en la configuración de rclone del NAS.
- **Sin consumo de recursos de la estación de trabajo**: traslada al NAS el coste de CPU y ancho de banda de las transferencias grandes.

Solo una cosa permanece en tu equipo: el propio RcloneView. Es la interfaz desde la que gestionas los trabajos y el que inicia los trabajos programados, así que mantenlo abierto en un equipo que permanezca encendido.

## Compatibilidad de NAS ASUSTOR

Ejecutar rclone en Docker requiere un modelo ASUSTOR con:

- Procesadores **basados en Intel** (x86_64): series AS31, AS32, AS33, AS52, AS54, AS61, AS62, AS63, AS64, AS65, AS67, Lockerstor, Lockerstor Pro y Flashstor.
- Procesadores **basados en ARM**: series Drivestor y Drivestor Pro (variantes ARM de AS11, AS33) — verifica el soporte de Docker para tu modelo específico.
- **ADM 4.0 o posterior** con Docker (Portainer) instalado desde App Central.
- **Al menos 2 GB de RAM** recomendados (4 GB+ para transferencias grandes simultáneas).
- **Un equipo con Windows, macOS o Linux** que ejecute RcloneView para gestionar el NAS.

## Ejecutar rclone en ASUSTOR mediante Docker

RcloneView es una aplicación de escritorio para Windows, macOS y Linux. No se distribuye como imagen de Docker, así que el contenedor que ejecutas en el NAS es rclone a secas, y RcloneView en tu equipo se conecta a él.

### Paso 1 — Instalar Docker desde App Central

1. Abre **App Central** en tu interfaz web de ADM.
2. Busca **Portainer** (o Docker-CE si está disponible).
3. Instala y abre la app Portainer.

### Paso 2: Despliega el contenedor de rclone

Crea un nuevo contenedor en Portainer o usa SSH para desplegarlo desde la línea de comandos con la imagen oficial de rclone `rclone/rclone`, iniciada en modo de control remoto:

```bash
docker run -d \
  --name rclone-rcd \
  -p 5572:5572 \
  -v /volume1/Docker/rclone/config:/config/rclone \
  -v /volume1:/data/volume1 \
  --restart unless-stopped \
  rclone/rclone:latest \
  rcd --rc-user=<user> --rc-pass=<pass> --rc-addr=0.0.0.0:5572
```

Asignaciones de volúmenes clave:

- `/volume1/Docker/rclone/config`: almacena de forma persistente tus configuraciones de remotos de rclone.
- `/volume1`: expone tu volumen principal del NAS a rclone en `/data/volume1` para las operaciones de copia de seguridad.

Usa una contraseña segura y mantén el puerto 5572 accesible solo desde tu red local.

### Paso 3: Conecta RcloneView al NAS

En tu equipo, abre RcloneView y ve a **Settings > Rclone Connections > New Connection**. Introduce un nombre para mostrar, `http://your-nas-ip:5572` como dirección remota y el usuario y la contraseña del comando anterior. Pulsa **Test Connection**, guarda y conéctate.

<img src="/support/images/en/blog/new-remote.png" alt="RcloneView new remote setup while connected to an ASUSTOR NAS" class="img-large img-center" />

## Conexión de remotos en la nube

Con RcloneView conectado al NAS, añade tus proveedores de almacenamiento en la nube:

### Configuraciones comunes para copias de seguridad de NAS

- **Backblaze B2** — rentable para copias de seguridad de NAS de gran tamaño a $6/TB/mes.
- **Wasabi** — almacenamiento compatible con S3 de tarifa plana sin cargos por salida de datos.
- **Google Drive** — sincroniza carpetas importantes entre el NAS y Drive.
- **Amazon S3** — durabilidad de nivel empresarial con clases de almacenamiento flexibles.
- **SFTP** — realiza copias de seguridad en un servidor remoto o un segundo NAS.

Cada remoto se guarda en la configuración de rclone del NAS. Los servicios compatibles con S3 solo necesitan claves de API. Para proveedores OAuth como Google Drive y OneDrive, el NAS no tiene navegador para el inicio de sesión, así que sigue [Añadir Google Drive a un Rclone externo sin navegador](https://rcloneview.com/support/howto/remote-storage-connection-settings/ec2-google-drive-connection) y añade un token.

## Programación de copias de seguridad automatizadas

Ejecutar rclone en tu NAS significa que las propias copias de seguridad se ejecutan allí, junto a los datos. Así se configuran:

### Creación de un trabajo de copia de seguridad

1. Abre el explorador de dos paneles en RcloneView.
2. Establece el panel izquierdo en la carpeta del NAS tal como la ve el contenedor de rclone (por ejemplo, `/data/volume1/Photos`).
3. Configura el panel derecho con tu remoto en la nube (por ejemplo, `backblaze-b2:nas-backup/photos/`).
4. Elige **Sync** (Sincronizar) para reflejar la carpeta del NAS en la nube, o **Copy** (Copiar) para agregar archivos nuevos sin eliminar los que se hayan borrado.
5. Guarda la operación como un trabajo con nombre.

<img src="/support/images/en/howto/rcloneview-basic/job-run-click.png" alt="Run a backup job on ASUSTOR NAS with RcloneView" class="img-large img-center" />

### Programación del trabajo

Configura el trabajo para que se ejecute automáticamente (la programación de trabajos es una función PLUS y RcloneView inicia por sí mismo los trabajos programados, así que mantenlo abierto, por ejemplo en la bandeja del sistema):

- **Diariamente a las 2:00 AM** — realiza la copia de seguridad en horas de bajo uso para evitar afectar el rendimiento del NAS.
- **Sincronización completa semanal** — una sincronización exhaustiva los fines de semana, cuando la demanda de ancho de banda es menor.
- **Bajo demanda** — activa una copia de seguridad manualmente antes de hacer cambios importantes.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Schedule automated cloud backups on ASUSTOR NAS" class="img-large img-center" />

## Montar almacenamiento en la nube

El montaje funciona en el equipo donde se ejecuta RcloneView: con el rclone integrado, Mount Manager monta un remoto como unidad o carpeta local en ese equipo. Esto es útil para:

- **Acceder a archivos archivados** sin descargarlos manualmente.
- **Transmitir contenido multimedia** desde el almacenamiento en la nube con el tipo de montaje Media streaming.
- **Abrir archivos en la nube** directamente en tus aplicaciones de escritorio.

Esta guía no cubre el montaje de almacenamiento en la nube en el sistema de archivos del NAS para las aplicaciones del NAS.

## Supervisión de transferencias

Mientras se ejecutan los trabajos de copia de seguridad, la supervisión de transferencias de RcloneView muestra el progreso en tiempo real:

- Archivos que se están transfiriendo actualmente
- Velocidad de transferencia y tiempo estimado
- Errores y reintentos
- Recuento de archivos completados

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitor NAS cloud backup progress in RcloneView" class="img-large img-center" />

Revisa el historial de trabajos para confirmar que las copias de seguridad programadas se completaron correctamente. Si un trabajo falla (corte de red, credenciales caducadas), RcloneView registra el error para su resolución.

## Buenas prácticas para copias de seguridad en NAS ASUSTOR

- **Empieza con tus datos más críticos** — fotos, documentos y bases de datos primero. Las bibliotecas multimedia pueden venir después.
- **Usa límites de ancho de banda** durante el horario laboral para evitar saturar tu conexión a internet: configura `--bwlimit 10M` en las opciones del trabajo.
- **Habilita el versionado** en tu almacenamiento en la nube para protegerte contra ransomware o sobrescrituras accidentales.
- **Haz una copia de seguridad de tu configuración de rclone**: la carpeta `/volume1/Docker/rclone/config` del NAS contiene tus credenciales en la nube. Cópiala en una segunda ubicación.
- **Supervisa el estado del disco** — la copia de seguridad en la nube no sirve de nada si el disco del NAS falla antes de que se ejecute la copia. Usa las alertas del Storage Manager de ADM.

## Cómo empezar

1. **Instala Portainer** desde ASUSTOR App Central.
2. **Despliega el contenedor de rclone** (`rclone/rclone` ejecutando `rclone rcd`) con las asignaciones de volúmenes mostradas arriba.
3. **Conecta RcloneView** en tu equipo mediante Settings > Rclone Connections.
4. **Añade tus remotos en la nube**: Backblaze B2, S3, Google Drive o cualquier proveedor compatible.
5. **Crea y programa trabajos de copia de seguridad** para tus recursos compartidos más importantes del NAS.
6. **Revisa el historial de trabajos cada semana** para confirmar que todo funciona correctamente.

Tu NAS ASUSTOR ya protege tus datos localmente con RAID. Ejecutar rclone en el NAS con RcloneView como panel de control añade una verdadera protección externa, con las transferencias ejecutándose en el propio NAS.

---

**Guías relacionadas:**

- [Puente de la nube al NAS: copia de seguridad en Synology](https://rcloneview.com/support/blog/cloud-to-synology-nas-with-rcloneview)
- [Usa RcloneView con TrueNAS](https://rcloneview.com/support/blog/rcloneview-truenas-cloud-backup)
- [Automatiza copias de seguridad diarias en la nube](https://rcloneview.com/support/blog/automate-daily-cloud-backups-with-rcloneview)

<CloudSupportGrid />
