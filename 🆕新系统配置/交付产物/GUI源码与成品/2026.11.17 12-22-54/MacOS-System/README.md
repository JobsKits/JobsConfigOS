# MacOS 新系统配置管理｜源码与成品运行包

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、源码、构建与启动](#entries)
- [二、运行依赖与范围](#runtime)
- [三、已验与未验](#verification)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：21（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

平台：MacOS。交付类型：`native-app`。`source.zip` 包含当前源码及必要构建/运行资源，`product.zip` 包含最终运行内容；两者分开交付。每个ZIP旁有独立SHA256，`manifest.json`保存逐文件来源快照摘要，解压后不得拆散原有相对结构。

## 一、<span id="entries">源码、构建与启动</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

- 源码入口（解压source.zip后）：`JobsConfigOS/安装面板/Sources/EnvironmentManager.swift`。
- 成品启动文件（解压product.zip后）：`【MacOS】🧰新系统配置管理.app`。

构建入口：

- `JobsConfigOS/【MacOS】🆕新系统配置/MacOS/【MacOS】🧰新系统配置管理.xcodeproj`
- `JobsConfigOS/安装面板/【MacOS】构建安装面板.command/【MacOS】构建安装面板.command`

Mac产品直接打开App；Windows打开真实EXE并保留相邻运行资源；Unix在目标桌面使用`sh`调用上述启动文件。生产包不要求打包器的Python环境。

## 二、<span id="runtime">运行依赖与范围</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

- macOS 13+；App自带GUI二进制、后端和运行资源
- 执行所选安装任务所需工具/权限仍由后端检查；重建源码需要Xcode/Swift命令行工具

本包不附带用户配置、账户凭据、密钥、运行日志或系统缓存。源码包的默认配置/模板仍保留原文件内容；本轮没有运行其中的安装/卸载动作。Unix包为解释型GUI运行包，不冒充ELF/AppImage；Windows EXE是启动器，不代表PowerShell GUI已经编译到二进制里。

## 三、<span id="verification">已验与未验</span> <a href="#前言">🔼</a> <a href="#🔚">🔽</a>

本次打包实际核验：

- 打包器复核归档逐文件SHA-256与ZIP完整性；此项不是目标系统GUI运行结论
- Mac构建收据Swift源码SHA、完整Payload及package资源与当前源树逐项SHA校验

目标平台待验边界：

- 另一台Mac/AirDrop、全部安装卸载与真实权限完整验收未由打包器执行

包的生成时间是归档时间，不冒充App/EXE编译时间；原生构建回执单独保存在运行内容或manifest。SHA256能核对完整性，不代表开发者签名或目标机器运行验收。

<a id="🔚" href="#前言">我是有底线的➤点我回到首页</a>
