---
slug: back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview
title: "把研究数据异地备份到 S3 或 Backblaze B2，并用校验和验证每个文件 — 无需命令行"
authors:
  - alex
description: "用 RcloneView 把研究数据异地备份到 Amazon S3 或 Backblaze B2，再用 Enable checksum 和基于哈希的 Folder Compare 以校验和验证每个文件。"
keywords:
  - 把研究数据异地备份到 S3 或 Backblaze B2 并用校验和验证每个文件
  - 研究数据异地备份
  - 用校验和验证备份
  - 实验室数据备份到 Amazon S3
  - Backblaze B2 研究数据备份
  - MD5 SHA1 校验和验证云备份
  - 研究数据 3-2-1 规则
  - 文件夹比较使用哈希
  - rclone 校验和 GUI
  - RcloneView 研究数据
tags:
  - RcloneView
  - backup
  - amazon-s3
  - backblaze-b2
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# 把研究数据异地备份到 S3 或 Backblaze B2，并用校验和验证每个文件 — 无需命令行

:::tip[快速回答]

- 用开启 **Enable checksum** 的 Copy 作业把数据文件夹复制到 S3 或 B2 存储桶，然后在开启 **Use hashes for comparison** 的情况下运行 **Compare**，确认每个文件的哈希都一致。
- 四个步骤，无需终端。准备：存储桶及其访问密钥、本地磁盘上或可通过 SFTP 访问的实验室服务器上的数据，以及 RcloneView 1.7 或更高版本。
- Copy 作业、Enable checksum、使用哈希的 Folder Compare、Dry Run 和 Job History 均免费。每晚运行需要 Job Scheduling（PLUS）；保留被覆盖的版本需要 Keep old versions（PLUS）。

:::

实验室的仪器输出、分析脚本以及明年论文所依据的数据集，都放在一台工作站或一台实验室服务器上。两所大学的数据管理指南给出了相同的建议：在两种存储介质上保留三份副本，其中一份放在异地（[Indiana University](https://rdc.iu.edu/faqs/storage-compute-analysis/best-practices-for-backing-up-research-data/)、[University of Cambridge](https://data.cam.ac.uk/data-management-guide/looking-after-your-data)）。Indiana University 还补充：定期测试数据能否恢复。本文将建立异地副本以及"是否真的全部都在"的检查。

<!-- truncate -->

## 开始之前

- **存储审批。** 异地位置必须符合数据的安全等级，并且是你所在机构批准的服务。上传敏感数据之前，请咨询研究数据办公室或 IT 安全部门。本文不对 S3 或 B2 作任何合规性声明。
- **存储桶和密钥。** Amazon S3：Access Key ID、Secret Access Key 和存储桶所在区域（[AWS 密钥指南](https://rcloneview.com/support/howto/cloud-storage-setting/aws-account-info)）。Backblaze B2：Application Key ID 和 Application Key（[B2 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)）。
- **源。** 工作站上的文件夹、外置硬盘，或通过 **SFTP** 连接的实验室服务器（[SFTP 指南](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp)）。
- Windows、macOS 或 Linux 上的 **RcloneView 1.7 或更高版本**。作业重试和从 Dry Run 运行自 1.7 起可用。
- **时间。** 设置约 15 分钟。大型数据集的首次上传可能需要数小时到数天；之后的哈希检查会再次读取每个文件。

## 为什么校验和需要两侧有相同的哈希

只有当两端都能报告**同一种**哈希时，校验和检查才有效。rclone 文档指出，要在两个存储系统之间验证校验和，"they must support a common hash type"（[rclone overview](https://rclone.org/overview/)）。截至 2026 年 12 月，该表列出：

| 存储 | rclone 可读取的哈希 |
|---|---|
| 本地磁盘 | 所有类型 |
| SFTP 服务器 | MD5、SHA-1（服务器允许时） |
| Amazon S3 | MD5 |
| Backblaze B2 | SHA-1 |
| SMB 共享 | 无 |

本地磁盘或 SFTP 与 S3 共享 MD5；本地磁盘或 SFTP 与 B2 共享 SHA-1。SMB 共享没有哈希，因此从 SMB 做的哈希比较无法证明任何事；请改为通过 SFTP 从实验室服务器复制，或从本地磁盘复制。对于大文件，rclone 在上传时把哈希作为额外元数据保存：S3 上为 `X-Amz-Meta-Md5chksum`（[rclone S3](https://rclone.org/s3/)），B2 上为 `large_file_sha1`（[rclone B2](https://rclone.org/b2/)）。用其他工具上传的对象可能没有它，所以请用验证时所用的同一工具进行备份。

## 第 1 步 — 把存储桶添加为远程

1. 点击 **+ New Remote**。
2. 在 **Provider** 标签中选择 **Amazon S3**（或 **Backblaze B2**）。
3. 在 **Options** 标签中输入密钥（S3 还需区域），为远程命名，例如 `lab-offsite`，然后点击 **Save**。
4. 如果数据在实验室服务器上，用同样的方法把它添加为 **SFTP** 远程。

现在你应该在 Explorer 窗格中看到 `lab-offsite`，并列出你的存储桶。在其中创建一个文件夹，例如 `lab-backup/2026`。

## 第 2 步 — 创建开启 Enable checksum 的 Copy 作业

1. 在左侧窗格中打开数据文件夹，在右侧窗格中打开 `lab-backup/2026`。
2. 点击 **Home** 标签中的 **Copy**。Copy 永远不会删除存储桶中的任何内容。
3. **Configure Storage：** 把作业命名为 `lab-offsite-copy`（仅限字母、数字、`-` 和 `_`）。
4. **Advanced Settings：** 勾选 **Enable checksum**。rclone 将按哈希和大小而不是修改时间和大小来比较文件。**Retry the entire operation if it fails this many times** 保持默认值 3。

<img src="/support/images/en/howto/rcloneview-basic/sync-advanced-settings-details.png" alt="RcloneView 作业的 Advanced Settings 步骤：传输数量、Enable checksum 选项和重试次数" class="img-large img-center" />

5. **Filtering Settings：** 排除不需要异地保存的临时数据，例如 `tmp/` 文件夹。留空则备份全部内容（[Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)）。
6. 点击 **Save to Jobs**。

现在你应该在 **Job Manager** 中看到 `lab-offsite-copy`。

## 第 3 步 — 先 Dry run，再运行

1. 在 **Job Manager** 中选中作业并点击 **Dry run**。检查文件数和大小是否与数据文件夹一致。
2. 在预览中点击 **Run** 开始实际复制。

现在你应该在 **Transfer** 标签中看到进度、速度和文件数。在完成之前请保持电脑不休眠。

## 第 4 步 — 用哈希比较验证每个文件

复制完成后，独立于作业进行检查：

1. 左侧保持数据文件夹，右侧保持 `lab-backup/2026`。
2. 在开启 **Use hashes for comparison** 的情况下点击 **Home** 标签中的 **Compare**，按哈希而不是大小比较文件（[Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)）。
3. 阅读 **Comparison Completed** 摘要。

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Windows 上 RcloneView 的 Comparison Completed 摘要：Left Only 10、Right Only 0、Different 0、Identical 27" class="img-large img-center" />

你想要的结果是 **Left Only 0** 和 **Different 0**，所有文件都计为相同。上例中有 10 个文件只在左侧，说明它们尚未到达目标。

4. 如果有仅在左侧或不同的文件，点击 **Show left-only files** 和 **Show different files** 列出它们，然后重新运行作业。

## 检查是否成功

1. 打开 **Job Manager**，点击 `lab-offsite-copy` 旁边的 **History** 图标。
2. 最近一次运行应显示 **Completed**。打开详情：**Changed Items** 把每个文件列为 Transferred，任何 Failed 行都是需要排查的文件（[Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)）。
3. 再运行一次作业。如果没有变化，本次传输 0 个文件。

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="RcloneView 备份作业的 Job history 窗口：一次 Manual 运行显示为 completed、0 B、0 files，并带有日期筛选按钮" class="img-large img-center" />

4. 做一次恢复测试：把存储桶中的一个子文件夹复制到空的本地文件夹，并打开几个文件。

<RvCta title="用哈希核对的研究数据异地备份" subtitle="把实验室数据复制到 S3 或 Backblaze B2，并用基于哈希的 Folder Compare 确认每个文件，无需编写 rclone 命令。" bullets={["每个作业的 Enable checksum 都免费", "按哈希比较，而不只是大小", "用 Job Scheduling（PLUS）每晚运行"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## 更进一步

依赖你记得点 Run 的备份，在忙碌的学期里难免被搁置。**Job Scheduling**（PLUS — 包含在 14 天免费试用中）可在作业对话框的第 4 步中设置每晚运行 `lab-offsite-copy`，**Simulate** 会显示接下来的运行时间。如果你改用单向 Sync，让存储桶同步重命名和清理，请开启 **Keep old versions**（PLUS）：将被覆盖或删除的文件会移到带时间戳的备份文件夹，**Versions to keep** 会清理旧版本。若想在每次运行后无人值守地进行哈希检查，可以用 **Batch Jobs**（PLUS，7 天试用）工作流把 Copy Folder 步骤与 **Check** 步骤串联起来，文件不一致时 Check 会失败。

## 出现问题时

| 现象 | 原因 | 解决 |
|---|---|---|
| 复制后 Compare 显示文件不同 | 复制期间源发生了变化，或两侧没有共同的哈希类型 | 重新运行作业后再次比较；从 SFTP 或本地磁盘而不是 SMB 复制 |
| 哈希比较能运行但无法证明任何事 | 源是 SMB 共享（无哈希） | 把实验室服务器添加为 SFTP，或从本地磁盘复制 |
| 列出或写入存储桶时访问被拒绝 | 密钥没有该存储桶的权限，或区域错误 | 修正密钥权限或区域并编辑远程（[S3 访问错误](https://rcloneview.com/support/blog/fix-s3-access-denied-permission-errors-rcloneview)） |
| Job History 显示 **Errored** | 长时间上传中网络中断 | 作业会把整个运行最多重试 3 次；再次运行只会发送缺失的文件 |
| Changed Items 中部分文件显示 **Failed** | 源上的权限问题或无法读取的文件 | 确认你的账户能在源上读取这些文件，然后重新运行作业（[B2 错误](https://rcloneview.com/support/blog/fix-backblaze-b2-sync-errors-rcloneview)） |

## 常见问题

**Enable checksum 会让备份变慢吗？** 它要读取并比较每个文件的哈希，因此在大型数据集上，检查阶段会比只比较大小的运行耗时更长。

**哈希一致就保证完整性吗？** 在两侧共享同一哈希类型的前提下，它确认在检查时存储桶副本按该哈希与源一致。它不能替代恢复测试或机构的保存规定。

**可以改用 OneDrive 吗？** 如果你的机构批准 OneDrive，同样的步骤也适用。在依赖比较结果之前，请查看 rclone 的 overview 表，确认两侧共享的哈希类型。

## 哪些免费，哪些需要 PLUS

- 手动运行的 Copy 和 Sync 作业，含 Enable checksum：免费
- 使用 Use hashes for comparison 的 Folder Compare：免费
- Dry Run 和带 Changed Items 的 Job History：免费
- Job Scheduling 和 Keep old versions：PLUS
- Batch Jobs（含 Check 步骤）：PLUS，提供 7 天试用

PLUS 功能包含在 14 天免费试用中。参见[价格](https://rcloneview.com/src/pricing.html)。

## 下一步

首次哈希比较结果干净后，为作业设置计划，让异地副本保持最新；[Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) 逐步介绍了调度器。

**[下载 RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — 在 Windows、macOS 和 Linux 上免费。

**来源：** [rclone overview（哈希类型）](https://rclone.org/overview/) · [rclone Amazon S3 后端](https://rclone.org/s3/) · [rclone Backblaze B2 后端](https://rclone.org/b2/)

---

**相关指南：**

- [Compare folder contents](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [AWS S3 及 S3 兼容存储](https://rcloneview.com/support/howto/remote-storage-connection-settings/s3)
- [家庭 3-2-1 备份：一台 NAS 加一个云](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [在 RcloneView 中修复云同步校验和不匹配错误](https://rcloneview.com/support/blog/fix-cloud-sync-checksum-mismatch-rcloneview)
- [用 RcloneView 的 Check 和 Compare 功能验证云文件完整性](https://rcloneview.com/support/blog/check-verify-cloud-file-integrity-rcloneview)

<CloudSupportGrid />
