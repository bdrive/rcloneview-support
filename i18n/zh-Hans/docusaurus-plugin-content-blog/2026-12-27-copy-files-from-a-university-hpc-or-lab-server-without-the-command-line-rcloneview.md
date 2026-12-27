---
slug: copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview
title: "不用命令行，从大学 HPC 集群或实验室服务器复制文件 — 使用 RcloneView"
authors:
  - morgan
description: "使用 RcloneView 把大学 HPC 集群或实验室服务器上的文件复制到笔记本电脑或 OneDrive：SFTP 或 SMB 设置、SSH 密钥登录，以及拖放操作。"
keywords:
  - 不用命令行从大学 HPC 集群或实验室服务器复制文件
  - 从 HPC 集群下载文件到笔记本电脑
  - HPC 文件传输 GUI
  - 适合研究人员的 SFTP 客户端
  - 把实验室服务器文件复制到 OneDrive
  - SSH 密钥 SFTP 登录 GUI
  - 集群数据传输节点 SFTP
  - SMB 实验室共享文件复制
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

# 不用命令行，从大学 HPC 集群或实验室服务器复制文件 — 使用 RcloneView

:::tip[快速解答]

- 把集群的文件传输节点作为 SFTP 远程添加到 RcloneView（实验室文件共享则用 SMB），与你自己的磁盘或 OneDrive 并排打开，然后把结果拖过去。
- 共四步。请准备好：传输主机名、端口、用户名，以及已在集群注册的 SSH 密钥。复制本身不需要终端。
- 连接、浏览、预览和拖放全部免费。要按计划重复复制，需要 Job Scheduling（PLUS）。

:::

你的作业在夜里跑完了，集群的一个文件夹里有 40 GB 的结果。组会之前你需要把图表放到笔记本电脑上，原始输出则要放进大学的 OneDrive。集群指南给出的答案是 `scp` 和 `rsync`，而你更想同时看到两个文件夹，直接拖过去。

<!-- truncate -->

## 开始之前

- **传输主机，而不是登录节点。** 许多集群有专门用于移动文件的机器。例如，USC 的研究计算中心让用户连接 `hpc-transfer1.usc.edu` 或 `hpc-transfer2.usc.edu`（[CARC 指南](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui)，截至 2026 年 12 月）。请在你所用集群的指南中查找"transferring data"，记下主机和端口。
- **集群接受的 SSH 密钥。** 集群指南会说明如何创建和注册密钥。这通常只需做一次，可能要用到一条命令。
- **VPN 访问** — 如果从校外无法访问服务器，就需要它。
- **移动数据的许可。** USC 的指南要求用户尽可能不传输机密信息。在把任何内容放到笔记本电脑或云端之前，请先查看你自己的数据规定。
- **RcloneView 1.7 或更高版本** — 安装在你的 Windows、macOS 或 Linux 电脑上。它是从外部连接集群的桌面应用，所以不会在集群上安装任何东西。

### 密码、密钥还是 Duo？

如果可以，请使用密钥。有些集群每次连接都要求 Duo 之类的第二因素。传输工具可能会打开多个连接，而交互式提示也许根本不会显示给你。USC 的指南说明那里必须使用 Duo，所以请确认你的集群是否为 SFTP 提供密钥登录，以及之后是否仍会提示。

## 第 1 步 — 把服务器添加为远程

**对于集群或 Linux 实验室服务器（SFTP）：**

1. 在 **Remote** 标签页点击 **+ New Remote**，然后选择 **SFTP**。
2. **Remote name:** 输入一个容易辨认的名称，例如 `Cluster`。
3. **host:** 传输节点，例如 `transfer.hpc.example.edu`。 **port:** `22`，除非指南给出了其他值。
4. **user:** 你的集群用户名。它可能与你的邮箱地址不同。
5. 将 **pass** 留空。点击 **Show advanced options**，在 `key_file` 中输入私钥的路径，例如 `C:\Users\you\.ssh\id_ed25519` 或 `~/.ssh/id_ed25519`。请选择私钥，而不是 `.pub` 文件。
6. 点击 **Add Remote**。

如果你的密钥有密码短语：截至 2026 年 12 月，[rclone 的 SFTP 页面](https://rclone.org/sftp/)说明，较新 OpenSSH 格式且受密码短语保护的密钥只能通过 ssh-agent 加载。这种情况下，请把密钥加载到电脑的代理中，并将 `key_file` 和 **pass** 都留空。

**对于 Windows 类型的实验室共享（SMB）：**

1. 点击 **+ New Remote**，然后选择 **SMB / CIFS**。
2. 输入 **host**、**user** 和 **pass**。**port** 保持为 `445`。
3. 如果 IT 部门给了你域名，请把 **domain** 中的 `WORKGROUP` 换成大学的域。
4. 点击 **Add Remote**。

现在你应该看到服务器在 Explorer 窗格中打开。SFTP 远程从你的主目录开始；SMB 远程从共享列表开始。[SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)介绍了基本字段。

## 第 2 步 — 打开文件要存放的位置

1. 让服务器保持在右侧窗格，进入你的结果文件夹。
2. **到你的电脑：** 在左侧窗格打开 **Local Disk** 标签页并选择一个文件夹。
3. **到 OneDrive：** 在左侧窗格点击 **+**，再点击 **New Remote**，然后选择 **Microsoft OneDrive**。输入名称并点击 **Add Remote**。浏览器窗口会打开，请用你的大学账户登录。
4. 为这次运行创建一个文件夹：右键点击并选择 **New Folder**。

现在你应该看到两个位置并排显示；如果存储提供该信息，窗格顶部还会显示可用空间。

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-01.png" alt="Windows 上的 RcloneView 有两个 Explorer 窗格：左侧是含 12 张照片的 Google Drive 文件夹，右侧是含 6 张照片的 SFTP 服务器文件夹，各自带有文件夹树和可用空间" class="img-large img-center" />

截图使用的是演示用 SFTP 服务器和 Google Drive。集群和 OneDrive 也会同样位于这两个窗格中。

如果 OneDrive 显示审批消息而不是让你登录，说明你的大学限制了外部应用：请参阅[连接 OneDrive for Business 时出现"Need admin approval"](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)。

## 第 3 步 — 预览并选择需要的内容

1. 在服务器窗格中点击一张图片或一个 PDF。对于不超过 50 MB 的文件，列表旁会打开预览。
2. 选择要复制的文件。**Ctrl + Click** 逐个选择，**Shift + Click** 选择一个范围。
3. 如果要复制整个文件夹，请先右键点击它并选择 **Get Size**，再决定是否占用笔记本电脑的磁盘。

现在你应该看到列表中所选的内容已打勾。

<img src="/support/images/en/captures/windows/file-preview-win-dark-01.png" alt="RcloneView 中选中了 SFTP 服务器上的一张图片，其预览在窗口右侧边缘打开" class="img-large img-center" />

## 第 4 步 — 把文件拖过去

1. 把所选内容从服务器窗格拖到目标窗格。
2. 如果弹出窗口询问，请确认复制。
3. 在底部的 **Transfer** 标签页中查看进度。

在两个不同的远程之间拖动是 **复制**，原件会留在服务器上。在同一个远程内拖动是 **移动**，所以当两个窗格都显示集群时要小心。

现在你应该在 **Transfer** 标签页看到一个 **Copy** 条目，每个文件一行。

<img src="/support/images/en/captures/windows/drag-drop-copy-win-dark-02.png" alt="拖放复制后的 RcloneView：两个窗格都显示 12 个文件，Transfer 标签页列出一个标为 Success、100% 的 Copy 任务，每个文件一行" class="img-large img-center" />

截图显示的是相反方向，即从 Google Drive 复制到演示服务器。操作方法相同：把输入文件或脚本从你的电脑拖到服务器窗格。

从集群复制到 OneDrive 时，由你的电脑完成工作。在复制结束之前，请不要让电脑休眠；如果需要 VPN，也请保持连接。

## 确认是否成功

1. **Transfer** 标签页应显示 **Success** 和 100%。**Failed/Canceled** 筛选器应为空。
2. 比较两个窗格页脚中的文件数量和总大小。
3. 对于大文件夹，请在两侧打开同一个文件夹，然后点击 **Home** 标签页上的 **Compare**。**Show left-only files** 和 **Show right-only files** 会列出某一侧缺少的内容（[比较文件夹内容](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)）。
4. 请在清理集群的临时（scratch）空间之前完成这些检查。

<RvCta title="集群与笔记本电脑并排显示" subtitle="通过 SFTP 连接传输节点，预览结果，再拖到你自己的磁盘或 OneDrive。" bullets={["在表单中设置 SSH 密钥登录", "在服务器与云端之间拖放", "在 Windows、macOS 和 Linux 上免费"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

如果每天都有新结果写入同一个文件夹，请把这次复制保存为任务。打开两个文件夹，点击 **Home** 标签页上的 **Copy**，为任务命名，然后点击 **Save to Jobs**。手动运行是免费的，已存在且未更改的文件会被跳过。

要让它无需你操作就能运行，请在任务的计划步骤中添加 **Job Scheduling**（PLUS — 包含在 14 天免费试用中）。届时 RcloneView 必须正在运行，并且登录不能需要提示，这也是使用密钥的另一个理由。如果你的脚本会覆盖同名文件，**Keep old versions**（PLUS）会把之前的副本移到带日期的文件夹，而不是直接替换。

在计划任何任务之前，请确认你的集群允许无人值守的传输。

## 出现问题时

| 现象 | 原因 | 解决方法 |
|---|---|---|
| **Sign-in failed**，并显示"ssh: unable to authenticate"和"no supported methods remain" | 用户名或密码错误、密钥未注册，或服务器强制要求第二因素 | 点击 **Edit Remote**，检查 `user` 和 `key_file`。如果集群需要 Duo，请向其支持团队咨询基于密钥的 SFTP（[更多密钥解决方法](https://rcloneview.com/support/blog/fix-sftp-public-key-authentication-errors-rcloneview)） |
| 连接超时 | 你在校外且未连接 VPN，或主机或端口不正确 | 连接 VPN，并使用文档中的传输节点（[超时解决方法](https://rcloneview.com/support/blog/fix-sftp-connection-refused-timeout-rcloneview)） |
| 密钥在别处可用，在这里不行 | 它有密码短语，并使用较新的 OpenSSH 格式 | 把它加载到 ssh-agent，并将 `key_file` 留空 |
| 能看到主文件夹，但看不到项目文件夹 | 项目存储和临时存储通常位于主目录之外 | 询问完整路径并在 Path Bar 中输入；如果打不开，请支持团队在你的主文件夹中创建指向它的链接 |
| 少数文件失败，其余都已到达 | 你的账户在服务器上无权读取它们 | 向所有者申请读取权限，然后重新复制这些文件 |

RcloneView 1.6 及更高版本只检查一次密码，服务器拒绝后就会停止。它不会反复重试，所以一次输错不会用完你的尝试次数并锁定账户。请先修正条目，再点击 **Retry**。

## 常见问题

**可以改为在集群上安装 RcloneView 吗？** 不可以。它是需要屏幕的桌面应用。请在你自己的电脑上运行并进行连接。

**它会检查我连接的是真正的服务器吗？** 默认不会。正如[其文档](https://rclone.org/sftp/)所述，除非设置 `known_hosts_file` 选项，否则 rclone 不会验证服务器的主机密钥。如果你的安全策略有此要求，请进行设置。

**可以从一台服务器直接复制到另一台吗？** 可以。把每台服务器都作为远程打开，然后在窗格之间拖动。数据会经过你的电脑。

## 哪些免费，哪些需要 PLUS

- SFTP、SMB 和 OneDrive 远程：免费
- Explorer、文件预览和拖放：免费
- Folder Compare，以及手动运行的 Copy 任务：免费
- Job Scheduling：PLUS
- Keep old versions：PLUS

PLUS 功能包含在 14 天免费试用中。请参阅[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

结果已从集群取出，现在给它们安排第二个存放处：[将研究数据异地备份并用校验和验证](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [USC CARC：使用图形用户界面传输数据](https://www.carc.usc.edu/user-guides/research-data-management/transferring-data/transferring-data-gui) · [rclone SFTP 后端](https://rclone.org/sftp/) · [rclone SMB 后端](https://rclone.org/smb/)

---

**相关指南：**

- [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)
- [使用 RcloneView 管理文件](https://rcloneview.com/support/howto/rcloneview-basic/browse-and-manage-remote-storage)
- [将研究数据异地备份到 S3 或 Backblaze B2，并用校验和验证每个文件](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copy、Sync 与 Move：哪一个会删除文件？](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
