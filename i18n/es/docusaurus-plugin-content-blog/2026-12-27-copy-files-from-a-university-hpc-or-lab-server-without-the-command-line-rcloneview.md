---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "Copia archivos del clúster HPC de tu universidad o del servidor del laboratorio sin la línea de comandos — con RcloneView"
authors:
  - morgan
description: "Copia archivos de un clúster HPC universitario o un servidor de laboratorio a tu portátil u OneDrive con RcloneView: SFTP o SMB, clave SSH y arrastrar y soltar."
keywords:
  - copiar archivos del clúster HPC de la universidad o del servidor del laboratorio sin la línea de comandos
  - descargar archivos de un clúster HPC al portátil
  - transferencia de archivos HPC con GUI
  - cliente SFTP para investigadores
  - copiar archivos del servidor del laboratorio a OneDrive
  - inicio de sesión SFTP con clave SSH GUI
  - nodo de transferencia de datos del clúster SFTP
  - copiar archivos de un recurso compartido SMB del laboratorio
  - RcloneView SFTP
tags:
  - RcloneView
  - sftp
  - smb
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Copia archivos del clúster HPC de tu universidad o del servidor del laboratorio sin la línea de comandos — con RcloneView

:::tip[Respuesta rápida]

- Añade el nodo de transferencia de archivos del clúster a RcloneView como remoto SFTP (o un recurso compartido del laboratorio como SMB), ábrelo junto a tu disco u OneDrive y arrastra los resultados.
- Cuatro pasos. Ten a mano: el nombre del host de transferencia, el puerto, tu nombre de usuario y una clave SSH registrada en el clúster. La copia en sí no necesita terminal.
- Conectar, explorar, previsualizar y arrastrar y soltar es gratis. Para repetir la copia de forma programada se necesita Job Scheduling (PLUS).

:::

Tu trabajo terminó durante la noche y hay 40 GB de resultados en una carpeta del clúster. Necesitas las gráficas en el portátil antes de la reunión de grupo y la salida sin procesar en el OneDrive de la universidad. La guía del clúster responde con `scp` y `rsync`, y tú prefieres ver las dos carpetas y arrastrar.

<!-- truncate -->

## Antes de empezar

- **El host de transferencia, no el nodo de acceso.** Muchos clústeres tienen máquinas aparte para mover archivos. El centro de computación para investigación de la USC, por ejemplo, indica a sus usuarios que se conecten a `hpc-transfer1.usc.edu` o `hpc-transfer2.usc.edu` ([guía de CARC](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui), a fecha de diciembre de 2026). Busca «transferring data» en la guía de tu clúster y anota el host y el puerto.
- **Una clave SSH que el clúster acepte.** La guía de tu clúster explica cómo crearla y registrarla. Suele hacerse una sola vez y puede requerir algún comando.
- **Acceso VPN,** si no se puede llegar al servidor desde fuera del campus.
- **Permiso para mover los datos.** La guía de la USC pide omitir la información confidencial siempre que sea posible. Revisa las normas de tus datos antes de llevar nada a un portátil o a una nube.
- **RcloneView 1.7 o posterior** en tu ordenador con Windows, macOS o Linux. Es una app de escritorio que se conecta al clúster desde fuera, así que no se instala nada en el clúster.

### ¿Contraseña, clave o Duo?

Usa una clave si puedes. Algunos clústeres piden un segundo factor como Duo en cada conexión. Una herramienta de transferencia puede abrir varias conexiones, y puede que nunca te llegue una petición interactiva. La guía de la USC dice que allí Duo es obligatorio, así que comprueba si tu clúster ofrece inicio de sesión con clave para SFTP y si aun así sigue pidiendo confirmación.

## Paso 1 — Añade el servidor como remoto

**Para un clúster o un servidor Linux de laboratorio (SFTP):**

1. En la pestaña **Remote**, haz clic en **+ New Remote** y elige **SFTP**.
2. **Remote name:** un nombre que reconozcas, como `Cluster`.
3. **host:** el nodo de transferencia, por ejemplo `transfer.hpc.example.edu`. **port:** `22`, salvo que tu guía indique otro.
4. **user:** tu nombre de usuario en el clúster. Puede ser distinto de tu dirección de correo.
5. Deja **pass** vacío. Haz clic en **Show advanced options** e introduce la ruta de tu clave privada en `key_file`, por ejemplo `C:\Users\you\.ssh\id_ed25519` o `~/.ssh/id_ed25519`. Elige la clave privada, no el archivo `.pub`.
6. Haz clic en **Add Remote**.

Si tu clave tiene frase de contraseña: a fecha de diciembre de 2026, la [página de SFTP de rclone](https://rclone.org/sftp/) indica que una clave con frase de contraseña en el formato OpenSSH más reciente solo se puede cargar mediante un ssh-agent. En ese caso, carga la clave en el agente de tu ordenador y deja vacíos `key_file` y **pass**.

**Para un recurso compartido de tipo Windows (SMB):**

1. Haz clic en **+ New Remote** y elige **SMB / CIFS**.
2. Introduce **host**, **user** y **pass**. Deja **port** en `445`.
3. Sustituye `WORKGROUP` en **domain** por el dominio de tu universidad si el equipo de TI te dio uno.
4. Haz clic en **Add Remote**.

Ahora deberías ver el servidor abierto en un panel del Explorer. Un remoto SFTP empieza en tu directorio personal; un remoto SMB empieza en su lista de recursos compartidos. La [guía de SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) explica los campos básicos.

## Paso 2 — Abre el lugar donde irán los archivos

1. Deja el servidor en el panel derecho y ve a tu carpeta de resultados.
2. **A tu ordenador:** en el panel izquierdo, abre la pestaña **Local Disk** y elige una carpeta.
3. **A OneDrive:** en el panel izquierdo, haz clic en **+**, luego en **New Remote**, y elige **Microsoft OneDrive**. Escribe un nombre y haz clic en **Add Remote**. Se abre una ventana del navegador; inicia sesión con tu cuenta de la universidad.
4. Crea una carpeta para esta ejecución: haz clic derecho y elige **New Folder**.

Ahora deberías ver las dos ubicaciones una junto a otra, con el espacio libre en la parte superior del panel cuando el almacenamiento lo indica.

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="RcloneView en Windows con dos paneles de Explorer: una carpeta de Google Drive con 12 fotos a la izquierda y una carpeta de un servidor SFTP con 6 fotos a la derecha, cada una con árbol de carpetas y espacio libre" class="img-large img-center" />

La captura usa un servidor SFTP de demostración y Google Drive. Un clúster y OneDrive ocupan los mismos dos paneles.

Si OneDrive muestra un mensaje de aprobación en lugar de iniciar sesión, tu universidad restringe las apps externas: consulta [«Need admin approval» al conectar OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview).

## Paso 3 — Previsualiza y selecciona lo que necesitas

1. Haz clic en una imagen o un PDF en el panel del servidor. Se abre una vista previa junto a la lista, para archivos de hasta 50 MB.
2. Selecciona los archivos que quieres copiar. **Ctrl + Click** elige archivos sueltos y **Shift + Click** elige un rango.
3. Para una carpeta entera, haz clic derecho en ella y elige **Get Size** antes de comprometer el disco del portátil.

Ahora deberías ver tu selección marcada en la lista.

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="RcloneView con una imagen seleccionada en un servidor SFTP y su vista previa abierta en el borde derecho de la ventana" class="img-large img-center" />

## Paso 4 — Arrastra los archivos

1. Arrastra la selección del panel del servidor al panel de destino.
2. Confirma la copia si aparece una ventana emergente.
3. Síguela en la pestaña **Transfer**, en la parte inferior.

Entre dos remotos distintos, arrastrar **copia** y los originales se quedan en el servidor. Dentro del mismo remoto, arrastrar **mueve** los archivos, así que ten cuidado cuando ambos paneles muestren el clúster.

Ahora deberías ver una entrada **Copy** en la pestaña **Transfer** con una fila por archivo.

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="RcloneView tras una copia con arrastrar y soltar: ambos paneles muestran 12 archivos y la pestaña Transfer contiene un trabajo Copy marcado como Success al 100 % con una fila por archivo" class="img-large img-center" />

La captura muestra el sentido contrario, de Google Drive al servidor de demostración. Funciona igual: arrastra archivos de entrada o scripts desde tu ordenador al panel del servidor.

Cuando copias del clúster a OneDrive, tu ordenador hace el trabajo. Mantenlo activo, y conectado a la VPN si la necesitas, hasta que termine la copia.

## Comprueba que funcionó

1. La pestaña **Transfer** debería mostrar **Success** y 100 %. El filtro **Failed/Canceled** debería estar vacío.
2. Compara el número de archivos y el tamaño total en el pie de ambos paneles.
3. Para una carpeta grande, abre la misma carpeta en ambos lados y haz clic en **Compare** en la pestaña **Home**. **Show left-only files** y **Show right-only files** muestran lo que falta en un lado ([Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)).
4. Hazlo antes de limpiar el espacio temporal (scratch) del clúster.

<RvCta title="Tu clúster y tu portátil, lado a lado" subtitle="Conecta un nodo de transferencia por SFTP, previsualiza los resultados y arrástralos a tu disco u OneDrive." bullets={["Inicio de sesión con clave SSH desde un formulario", "Arrastrar y soltar entre servidores y nubes", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ve más allá

Si cada día llegan resultados nuevos a la misma carpeta, guarda la copia como trabajo. Abre ambas carpetas, haz clic en **Copy** en la pestaña **Home**, pon nombre al trabajo y haz clic en **Save to Jobs**. Puedes ejecutarlo a mano gratis, y los archivos que ya están allí sin cambios se omiten.

Para que se ejecute sin ti, añade **Job Scheduling** (PLUS — incluido en la prueba gratuita de 14 días) en el paso de programación del trabajo. RcloneView tiene que estar en ejecución a esa hora y el inicio de sesión tiene que funcionar sin peticiones, otra razón para usar una clave. Si tus scripts sobrescriben archivos con el mismo nombre, **Keep old versions** (PLUS) mueve la copia anterior a una carpeta con fecha en lugar de reemplazarla.

Comprueba que tu clúster permite transferencias desatendidas antes de programar nada.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| **Sign-in failed**, con «ssh: unable to authenticate» y «no supported methods remain» | Usuario o contraseña incorrectos, una clave no registrada o un servidor que exige un segundo factor | Haz clic en **Edit Remote** y revisa `user` y `key_file`. Si el clúster necesita Duo, pregunta a su equipo de soporte por SFTP con clave ([más soluciones para claves](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)) |
| La conexión agota el tiempo de espera | Estás fuera del campus sin la VPN, o usas un host o puerto incorrecto | Conecta la VPN y usa el nodo de transferencia documentado ([soluciones para el tiempo de espera](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)) |
| La clave funciona en otros sitios, pero aquí no | Tiene frase de contraseña y usa el formato OpenSSH más reciente | Cárgala en un ssh-agent y deja `key_file` vacío |
| Ves tu carpeta personal, pero no la del proyecto | El almacenamiento de proyectos y el temporal suelen estar fuera de tu directorio personal | Pide la ruta completa e introdúcela en la Path Bar; si no se abre, pide a soporte un enlace en tu carpeta personal |
| Fallan algunos archivos y el resto llega | Tu cuenta no puede leerlos en el servidor | Pide acceso de lectura al propietario y vuelve a copiar esos archivos |

RcloneView 1.6 y posteriores comprueba la contraseña una vez y se detiene cuando el servidor la rechaza. No sigue reintentando, así que un error al teclear no agota tus intentos ni bloquea la cuenta. Corrige la entrada antes de hacer clic en **Retry**.

## Preguntas frecuentes

**¿Puedo instalar RcloneView en el clúster?** No. Es una app de escritorio que necesita una pantalla. Ejecútala en tu propio ordenador y conéctate.

**¿Comprueba que hablo con el servidor auténtico?** No de forma predeterminada. rclone no valida la clave de host del servidor a menos que definas su opción `known_hosts_file`, como explica [su documentación](https://rclone.org/sftp/). Defínela si tu política de seguridad lo exige.

**¿Puedo copiar directamente de un servidor a otro?** Sí. Abre cada uno como remoto y arrastra entre los paneles. Los datos pasan por tu ordenador.

## Qué es gratis y qué necesita PLUS

- Remotos SFTP, SMB y OneDrive: gratis
- Explorer, vista previa de archivos y arrastrar y soltar: gratis
- Folder Compare y los trabajos Copy que ejecutas a mano: gratis
- Job Scheduling: PLUS
- Keep old versions: PLUS

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con los resultados fuera del clúster, dales un segundo hogar: [haz una copia de seguridad externa de los datos de investigación y verifícala con sumas de comprobación](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [USC CARC: transferencia de datos con una interfaz gráfica](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [Backend SFTP de rclone](https://rclone.org/sftp/) · [Backend SMB de rclone](https://rclone.org/smb/)

---

**Guías relacionadas:**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [Gestión de archivos con RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [Copia de seguridad externa de datos de investigación en S3 o Backblaze B2 y verificación de cada archivo con sumas de comprobación](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy, Sync y Move: ¿cuál elimina archivos?](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
