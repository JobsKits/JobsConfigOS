# Git 父／子仓管理资产盘点

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、资产与入口](#inventory)
- [二、隐藏与生命周期](#behavior)
- [三、验证状态](#validation)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：23（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

本报告记录 JobsConfigOS 的 Git 父／子仓管理面板及其隐藏源码目录的当前入口、行为和验证边界。日常使用只需运行仓根可见的两个平台启动器；源码保留用于溯源、构建和维护。

## 一、<span id="inventory">资产与入口</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 资产 | 入口／位置 | 当前行为 | 默认值与持久化 | 代码位置 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 源码目录 | [<code>.Git仓库管理/</code>](<../.Git仓库管理/README.md>) | 保存 GUI 源码、构建入口、产物与旧版归档，不作为日常入口 | 点号目录可随 Git 跟踪；本机 MacOS 另设 Finder 隐藏标志 | <code>../.Git仓库管理/</code> | 源码已实现；本机已验证隐藏 |
| MacOS 启动器 | [【MacOS】🧩Git仓库管理.command](<../【MacOS】🧩Git仓库管理.command>) | 按启动器自身位置进入隐藏源码目录并传入当前父仓 | 文件保持可见；不依赖启动工作目录 | 仓根启动器 → <code>.Git仓库管理/MacOS/launch.command</code> | 源码已实现；静态验证通过 |
| Windows 启动器 | [【Windows】🧩Git仓库管理.cmd](<../【Windows】🧩Git仓库管理.cmd>) | 确认本地 PowerShell 辅助存在后补设源码目录的 Windows 隐藏属性，并转交仓库参数及其他应用参数 | 文件保持可见；目录属性由每次启动补设 | 仓根启动器 → <code>.Git仓库管理/WindowsOS/launch.ps1</code> | 源码已实现；静态验证通过，Windows 实机待验 |
| GUI | [JobsGitManager](<../.Git仓库管理/JobsGitManager/README.md>) | 只读扫描、预览后再确认执行下载子模块、对齐 gitlink、补齐 <code>.gitmodules</code> | 语言、主题以用户级 QSettings 保存；不写入仓库偏好 | <code>.Git仓库管理/JobsGitManager/src/</code> | 本轮未改业务代码 |

## 二、<span id="behavior">隐藏与生命周期</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

- 目录从 <code>Git仓库管理/</code> 收口为 <code>.Git仓库管理/</code>，避免在 MacOS Finder 的常规浏览中分散注意力；外层两个启动器不改名、不隐藏。
- MacOS 当前工作区同时设置 <code>hidden</code> 文件标志；即使这个文件系统标志未随 Git 传输，点号目录仍提供可迁移的默认隐藏语义。
- Windows Explorer 不会仅因点号目录名自动隐藏。可见的 <code>.cmd</code> 启动器每次运行前调用 <code>attrib +h</code>；新的克隆在首次运行该启动器前仍可能显示源码目录。
- Windows 辅助读取本地构建清单，校验实际 EXE 路径，失败时输出诊断。构建入口先确认 Python 可运行且符合构建工程所需版本，再转交同一 Python 构建流程。两端面板仍由用户预览后确认 Git 写入。

## 三、<span id="validation">验证状态</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 检查项 | 结果 | 边界 |
| --- | --- | --- |
| 目录迁移 | 已完成 | Git 追踪路径已改为 <code>.Git仓库管理/</code>，未修改 GUI 业务源码。 |
| MacOS 隐藏属性 | 已验证 | <code>stat</code> 显示目录 <code>flags=hidden</code>；Finder 视觉刷新未单独操作。 |
| MacOS 启动器路径 | 已验证 | <code>zsh -n</code>、相对目标存在与启动链静态检查通过；未为本次目录调整执行 GUI 写入。 |
| Windows 启动器路径与属性命令 | 静态验证通过 | CMD 核对相对路径、<code>attrib +h</code>、退出码透传及代码页恢复。PowerShell 启动辅助经隔离夹具验证清单与启动参数。Windows 原生 CMD／资源管理器和 EXE 构建待验。 |
| GUI 后端回归 | 已验证 | 隐藏目录内原有隔离后端回归 24 项通过；本轮未重建成品、未启动 GUI、未执行真实子模块下载或写入。 |

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
