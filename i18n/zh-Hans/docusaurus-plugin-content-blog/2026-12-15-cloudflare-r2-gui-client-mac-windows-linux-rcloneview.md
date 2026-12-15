---
slug: cloudflare-r2-gui-client-mac-windows-linux-rcloneview
title: "适用于 Mac、Windows 和 Linux 的 Cloudflare R2 GUI 客户端 — 浏览、挂载和上传存储桶"
authors:
  - casey
description: "将 RcloneView 用作 Mac、Windows 和 Linux 上的 Cloudflare R2 GUI 客户端：用 API 令牌连接、浏览存储桶、将其挂载为驱动器，并调整大文件上传。"
keywords:
  - 适用于 Mac、Windows 和 Linux 的 Cloudflare R2 GUI 客户端
  - Cloudflare R2 GUI 客户端
  - Cloudflare R2 桌面应用
  - 浏览 Cloudflare R2 存储桶
  - 将 Cloudflare R2 挂载为驱动器
  - Cloudflare R2 文件管理器
  - rclone Cloudflare R2 GUI
  - Cloudflare R2 SignatureDoesNotMatch rclone
  - 向 Cloudflare R2 上传大文件
tags:
  - RcloneView
  - cloudflare-r2
  - object-storage
  - s3-compatible
  - mount
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 适用于 Mac、Windows 和 Linux 的 Cloudflare R2 GUI 客户端 — 浏览、挂载和上传存储桶

:::tip[快速解答]

- RcloneView 通过 rclone 的 S3 后端连接 Cloudflare R2：在表单中填入 R2 API 令牌的 Access Key ID、Secret Access Key 和你的账户端点，存储桶就会在文件浏览器中打开。
- 在 Windows、macOS 或 Linux 上共五步，约 10 分钟。你需要一个启用了 R2 的 Cloudflare 账户、一个 API 令牌和你的 Account ID。无需终端，也无需 `rclone config` 提示。
- 浏览、上传、挂载存储桶以及按任务调整上传均免费。启动时自动挂载（PLUS）和使用 Job Scheduling（PLUS）的定时上传是付费附加功能。

:::

你把静态资源、模型检查点或每晚的数据库转储发送到 R2，Cloudflare 控制台处理单个文件还行，但处理一个有 4,000 个文件的文件夹就很慢。CLI 也能用，但你只想看到存储桶、拖入拖出文件、打开对象，而不必写参数。

<!-- truncate -->

## 开始之前

- **一个启用了 R2 的 Cloudflare 账户**，以及至少一个存储桶。
- **你的 Account ID**，显示在 Cloudflare 控制台中存储桶的 **Settings** 选项卡的 **S3 API** 下。
- **RcloneView 1.7 或更高版本。** Windows：x64 安装程序。macOS：12.7 或更高版本，支持 Intel 和 Apple Silicon。Linux：带桌面环境（X11 或 Wayland）和 GTK 3 的 x86_64 或 aarch64。在 Linux 上挂载需要 FUSE（推荐 fuse3）。
- **约 10 分钟。** 大部分时间用于第 1 步创建令牌。

## 第 1 步 — 创建 R2 API 令牌

1. 在 Cloudflare 控制台中打开 **R2 Object Storage** → **Overview**，点击 **API Tokens** 旁边的 **Manage**。
2. 点击 **Create API Token**，并为其命名，例如 `rcloneview-laptop`。
3. 选择权限。**Admin Read & Write** 可以列出和创建存储桶。**Object Read & Write** 将令牌限制为在你选择的存储桶中读取、写入和列出对象（[Cloudflare R2 文档](https://developers.cloudflare.com/r2/api/tokens/)，截至 2026 年 12 月）。
4. 点击 **Create API Token**，然后复制 **Access Key ID** 和 **Secret Access Key**。密钥只显示一次。

现在你应该有三个值：Access Key ID、Secret Access Key，以及端点 `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`。在 EU 管辖区创建的存储桶改用 `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com`（[Cloudflare R2 数据位置](https://developers.cloudflare.com/r2/reference/data-location/)，截至 2026 年 12 月）。[Cloudflare R2 凭据指南](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)展示了每个控制台界面。

## 第 2 步 — 在 RcloneView 中添加 R2 远程

1. 在 **Remote** 选项卡中点击 **New Remote**，选择 **Cloudflare R2**。**Add Cloudflare R2** 表单会打开，**provider** 已设为 **Cloudflare**。
2. 输入 **Remote name**，例如 `R2`。
3. 将密钥 ID 粘贴到 **access_key_id**，将密钥粘贴到 **secret_access_key**。
4. 在 **endpoint** 中输入你的账户端点。

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-01.png" alt="macOS 版 RcloneView 中的 Add Cloudflare R2 表单：Remote name 为 Cloudflare R2，provider 为 Cloudflare，空的 access_key_id 和 secret_access_key 字段、endpoint 下拉菜单、Show advanced options，以及 Cancel 和 Add Remote 按钮" class="img-large img-center" />

5. 如果你的令牌使用 **Object Read & Write**，请点击 **Show advanced options**，并将 rclone 的 `no_check_bucket` 选项设为 `true`。rclone 文档指出，对象级令牌可能需要此设置才能正常上传（[rclone S3 文档](https://rclone.org/s3/)）。高级列表中还包含 rclone 的其他 S3 后端选项，例如 `upload_concurrency`（默认 4）和 `force_path_style`：

<img src="/support/images/en/captures/macos/new-remote-s3-r2-mac-dark-02.png" alt="显示高级选项的 Add Cloudflare R2 表单，滚动到默认值为 4 的 upload_concurrency，位于 role_external_id 和设为 true 的 force_path_style 之间" class="img-large img-center" />

6. 点击 **Add Remote**。

现在你应该能看到新远程在 Explorer 窗格中打开并列出你的存储桶。RcloneView 将远程写入 rclone CLI 读取的同一个 `rclone.conf`，因此在终端中运行 `rclone lsf R2:` 也能看到它。关于通用 S3 表单，请参阅 [AWS S3 和 S3 兼容存储](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)。

## 第 3 步 — 浏览存储桶并移动文件

1. 在左侧窗格打开 `R2`，在右侧窗格打开本地文件夹（或另一个云）。
2. 双击存储桶将其打开。使用 **Object Read & Write** 令牌时，存储桶列表可能为空，因为该令牌无法列出存储桶；请在路径栏中输入 `R2:your-bucket` 并按 Enter。
3. 将文件从右侧窗格拖入存储桶。在不同远程之间拖放是复制，因此源文件会保留在原处。
4. 右键点击任意对象可使用 **Download**、**Rename**、**Delete** 或 **Get Size**。右键点击路径栏并选择 **Copy Full Path (with Remote)**，即可复制供 CLI 使用的 `R2:bucket/path`。

双窗格布局如下所示；这里左侧是 Google Drive，右侧是 MEGA alias 远程，换成 R2 和本地磁盘也是一样：

<img src="/support/images/en/captures/macos/explorer-two-pane-mac-dark-02.png" alt="深色模式下 macOS 版 RcloneView 的两个 Explorer 窗格：左侧为 Google Drive 的 Clients 文件夹，右侧为 MEGA 的 Clients 文件夹，各有三个客户文件夹" class="img-large img-center" />

现在你应该能在存储桶列表中看到已上传的对象及其大小和修改日期。选中单个图片或 PDF 会打开预览面板。[文件管理指南](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)介绍了每个右键操作。

## 第 4 步 — 将存储桶挂载为驱动器

1. 在 Explorer 中打开存储桶，点击窗格工具栏中的 **Mount** 图标。
2. 选择 **Standard**（"For opening and saving files, such as documents and photos"）。
3. 设置 **Mount location**：在 Windows 上选择 **Auto** 或盘符；在 macOS 和 Linux 上选择文件夹路径（使用 **Browse**）。
4. 点击 **Save and mount**。

现在你应该能在文件资源管理器、Finder 或 Linux 文件管理器中看到该存储桶，**Mount Manager** 会将其显示为 **Mounted**。默认缓存模式 **writes** 让编辑器可以正常保存文件。手动挂载是免费的；[挂载指南](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)解释了每个选项。

<RvCta title="在文件浏览器中管理你的 R2 存储桶" subtitle="通过令牌表单连接 Cloudflare R2，拖入拖出文件，并在 Windows、macOS 或 Linux 上将存储桶挂载为驱动器。" bullets={["与 rclone CLI 使用同一个 rclone.conf", "手动挂载免费", "启动时自动挂载（PLUS）"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 第 5 步 — 用 Copy 任务上传大文件夹

少量文件用拖放就够了。对于发布文件夹或 40 GB 的备份，请使用任务，这样你可以获得预览、重试和记录。

1. 在 **Home** 选项卡中点击 **Copy**。
2. 在 **Configure Storage** 中，选择本地文件夹作为源，`R2:your-bucket/backups` 作为目标。
3. 如有需要，在 **Advanced Settings** 中设置 **Upload concurrency**。它只为此任务设置 rclone 的 `upload_concurrency`，因此你可以在网络不稳定时调低它，而无需更改远程。**Retry the entire operation if it fails this many times** 默认为 3。
4. 点击 **Dry run**，检查列表，然后点击 **Run**。

现在你应该能在 **Transfer** 选项卡中看到任务的进度、速度和文件数，结束时会显示 **Completed at** 时间。

## 检查是否成功

1. 将本地源文件夹放在左侧窗格，R2 目标放在右侧窗格。
2. 在 **Home** 选项卡中点击 **Compare**，然后打开 **Show left-only files** 和 **Show different files**。
3. 列表为空表示所有文件都以相同大小到达。在 **Job Manager** 中，该任务的历史记录也会显示 **Completed** 以及总大小和文件数。

## 进一步操作

使用 Job Scheduling（PLUS — 包含在 14 天免费试用中）让上传每晚运行：用 **Save to Jobs** 保存任务，然后在任务对话框第 4 步中选择 **Simple** 模式 → **Every day**（[任务计划与自动执行](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)）。在挂载设置中开启 Auto mount（PLUS），每次 RcloneView 启动时都会挂载该存储桶。

## 失败时

| 症状 | 原因 | 解决方法 |
|---|---|---|
| 小文件上传正常，但大文件出现 `SignatureDoesNotMatch ... status code: 403` | 分段上传在传输途中失败 | 降低任务中的 **Upload concurrency** 并重新运行。在 rclone 论坛上，[有用户报告](https://forum.rclone.org/t/still-getting-the-signaturedoesnotmatch-problem-with-cloudflare-r2/41778)从 Wi-Fi 切换到有线连接后问题解决。更多内容见[修复 Cloudflare R2 上传错误](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview) |
| 远程能打开但看不到存储桶，或出现访问错误 | 令牌为 **Object Read & Write**，无法列出存储桶 | 在路径栏中输入 `R2:your-bucket`（第 3 步） |
| 能浏览但上传因访问错误失败 | 对象级令牌未设置 `no_check_bucket` | 编辑远程，打开 **Show advanced options**，将 `no_check_bucket` 设为 `true` |
| 控制台中能看到的存储桶找不到 | 存储桶位于 EU 管辖区 | 将 **endpoint** 改为 `.eu.r2.cloudflarestorage.com` 地址 |
| 在 Linux 上挂载失败 | 缺少 FUSE | 从发行版安装 fuse3，然后重新挂载 |

## 常见问题

**可以在无头服务器上运行吗？** 不可以。RcloneView 是桌面 GUI。在服务器上运行 rclone 本身，然后从桌面上的 RcloneView 通过 **Rclone Connections** 连接它。

**它也适用于 Amazon S3 或 Backblaze B2 吗？** 是的。将它们分别添加为独立的远程，然后在窗格之间复制，如[集中管理 S3、Wasabi 和 Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview) 所示。

## 哪些免费，哪些需要 PLUS

- R2 远程、Explorer、拖放、预览：免费。
- 手动挂载和 Mount Manager：免费。
- 包含 Dry run、**Upload concurrency** 和 Folder Compare 的 Copy 任务：免费。
- 启动时自动挂载：PLUS。
- Job Scheduling：PLUS。

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

要从其他对象存储迁移过来？[将 Amazon S3 迁移到 Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview) 会把你刚添加的远程用作目标。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [Cloudflare R2：API 令牌](https://developers.cloudflare.com/r2/api/tokens/) · [Cloudflare R2：数据位置](https://developers.cloudflare.com/r2/reference/data-location/) · [Cloudflare R2：rclone](https://developers.cloudflare.com/r2/examples/rclone/) · [rclone：Amazon S3（Cloudflare R2 部分）](https://rclone.org/s3/)

---

**相关指南：**

- [如何获取 Cloudflare R2 凭据和端点](https://rcloneview.com/support/howto/cloud-storage-setting/cloudflare-r2-credential)
- [将云存储挂载为本地驱动器](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [修复 Cloudflare R2 上传错误](https://rcloneview.com/support/blog/fix-cloudflare-r2-upload-errors-rcloneview)
- [将 Amazon S3 迁移到 Cloudflare R2](https://rcloneview.com/support/blog/migrate-amazon-s3-to-cloudflare-r2-rcloneview)
- [集中管理 S3、Wasabi 和 Cloudflare R2](https://rcloneview.com/support/blog/centralize-s3-wasabi-cloudflare-r2-with-rcloneview)

<CloudSupportGrid />
