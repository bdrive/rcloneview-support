---
sidebar_position: 13
description: 在 Google Cloud 控制台中为 Google Drive 创建你自己的 OAuth 客户端 ID 并填入 RcloneView,这样你的 Google Drive 远程就不再使用 rclone 的共享客户端 ID。
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# 使用你自己的 Google Drive 客户端 ID

当 Google Drive 远程没有 `client_id` 时,rclone 会使用 **rclone 的共享客户端 ID** 登录。这个客户端 ID 的请求配额由众多 rclone 用户共同使用,因此使用它的远程可能会变慢,或因 **403** 错误而失败。rclone 文档还指出,共享客户端 ID 正在停用,将在 2026 年内停止工作。

当 `client_id` 为空时,RcloneView 会在 **Add Google Drive** 和 **Edit Remote** 对话框中显示以下提示:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

本指南介绍如何创建你自己的客户端 ID 和客户端密钥,将其填入 RcloneView,然后重新登录。

---

## 第 1 步:在 Google Cloud 控制台中创建客户端 ID

以下步骤依据 rclone 的指南 [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)(即 **How to create your own client ID** 链接打开的页面)。Google 会不时调整控制台界面;如果下面的名称与你看到的不一致,请查看 rclone 的指南。

1. 登录 [Google API Console](https://console.developers.google.com/)。任何 Google 账号都可以,不必与要连接的 Google Drive 账号相同。
2. 选择一个项目,或新建一个项目。
3. 在 **ENABLE APIS AND SERVICES** 中搜索"Drive",并启用 **Google Drive API**。
4. 点击左侧面板中的 **Credentials**(不要点 **Create credentials**,那会打开向导)。
5. 如果尚未配置 OAuth 同意屏幕,点击 **CONFIGURE CONSENT SCREEN**,然后点击 **Get started**:
   - 输入 **Application name**(例如 `rclone`)和 **User Support Email**(填你自己的邮箱即可)。
   - 在 **Audience** 下选择 **External**。(Google Workspace 用户也可以选择 **Internal**,这样只有你组织内的用户可以使用。)
   - 填写联系信息,同意条款,然后点击 **Create**。
6. 添加范围(scope)。点击左侧面板中的 **Data Access**,点击 **Add or remove scopes**,添加以下三个范围(或粘贴到 **Manually add scopes** 中),然后点击 **Save**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. 点击 **Audience**,点击 **+ Add users**,将自己添加为测试用户并保存。
8. 进入 **Overview**,点击 **Create OAuth client**,应用类型选择 **Desktop app**,然后点击 **Create**。名称保持默认即可。
9. Google 会显示 **客户端 ID** 和 **客户端密钥**。将两者复制并妥善保存。
10. 如果你选择了 **External**,请进入 **Audience** 并点击 **PUBLISH APP**。如果该按钮是灰色的,Google 要求先在 **Branding** 中填写应用主页和隐私政策链接;详情请参阅 rclone 的指南。如果你选择了 **Internal**,可以跳过此步。

:::tip 测试与发布
你可以让应用保持 **Testing** 状态,但这样 Google 的登录授权大约一周后就会过期,需要重新登录。发布应用可以避免这个问题。个人使用无需 Google 的应用验证(verification);登录时只会显示"unverified app"警告,接受即可。
:::

---

## 第 2 步:在 RcloneView 中填入客户端 ID

### 新建 Google Drive 远程

1. 在 **Remote** 菜单中点击 **`+ New Remote`**,然后选择 **Google Drive**。

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. 输入 **Remote name**。
3. 点击 **`Show advanced options`**。`client_id` 和 `client_secret` 字段位于高级选项中。
4. 将客户端 ID 粘贴到 **`client_id`**,将客户端密钥粘贴到 **`client_secret`**。
5. 点击 **`Add Remote`**。浏览器会打开 Google 登录页面。登录并允许访问后,远程即添加完成。

### 现有 Google Drive 远程

1. 打开该远程的 **Edit Remote** 对话框:点击显示该远程的 Explorer 窗格右上角的 **齿轮图标**,或在 **Remote Manager** 中点击该远程卡片上的 **Edit**。参见 [编辑远程设置](/howto/rcloneview-basic/remote-manager#编辑远程设置)。
2. 点击 **`Show advanced options`**。
3. 将客户端 ID 粘贴到 **`client_id`**,将客户端密钥粘贴到 **`client_secret`**。
4. 点击 **`Save`**。

---

## 第 3 步:重新登录

使用共享客户端 ID 完成的 Google 登录不会沿用到你自己的客户端 ID,因此远程需要用新 ID 重新登录。

- 保存现有 Google Drive 远程时,rclone 会更新登录,浏览器会像首次添加远程时一样打开 Google 登录页面。请使用拥有该 Google Drive 的账号登录并允许访问。
- 如果看到"unverified app"警告,它指的是你在第 1 步中创建的应用,接受即可。
- 如果保存后远程仍然失败,请使用相同的客户端 ID 和客户端密钥新建一个 Google Drive 远程(参见第 2 步的"新建 Google Drive 远程"),然后在 **Remote Manager** 中删除旧远程。

`client_id` 有值后,对话框中将不再显示共享客户端 ID 的提示。

:::note Google Photos
Google Photos 远程同样需要自己的客户端 ID,但步骤不同(需要 Photos Library API 及其范围)。请参阅 rclone 的指南 [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id)。
:::

:::info 外部 rclone
本指南以 RcloneView 内置的 rclone 为前提,它可以在你的电脑上打开浏览器进行登录。如果 rclone 运行在没有浏览器的服务器上,请参阅 [在 AWS EC2 上的外部 Rclone 中添加 Google Drive](/howto/remote-storage-connection-settings/ec2-google-drive-connection)。
:::

---

## 相关指南

- [自动登录(OneDrive、Box 等)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [编辑远程设置](/howto/rcloneview-basic/remote-manager#编辑远程设置)
- [Google 共享云端硬盘(CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
