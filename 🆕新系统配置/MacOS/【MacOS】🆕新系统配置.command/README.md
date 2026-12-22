# `macOS 新系统配置`

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#jobs-toc-heading-1)
- [一、运行方式](#run)
- [二、Homebrew 健康体检与安装](#brew)
- [三、CodeGraph 安装与建图](#codegraph)
- [四、Jobs 配置与已有工作区](#jobs)
- [五、日志与排查](#logs)
- [六、验证与影响范围](#validation)
- [七、组件面板、REA 与反安装](#manager)
- [八、Skills CLI（npm）](#skills-cli)

</details>
<!-- jobs-toc:end -->

---

## <span id="jobs-toc-heading-1" data-jobs-toc="v2">🔥 <font id=前言>前言</font></span><!-- jobs-toc:heading-end -->

> 当前总行数：78（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

这个入口用于按需准备新 Mac 的开发环境。脚本展示内置自述后，按顺序询问十一个可选阶段。直接回车跳过当前阶段，输入任意字符后回车执行。

## 一、<span id="run">运行方式</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

| 阶段 | 主要行为 | 关键边界 |
| --- | --- | --- |
| 1、Command Line Tools | 检查 CLT；缺失时打开系统安装窗口 | CLT 安装尚未完成时报告失败，完整 Xcode 可用时才处理协议 |
| 2、Xcode 模拟器配件 | 下载 iOS 平台；可选删除 Xcode 与 CoreSimulator 缓存 | 缓存删除必须额外输入 `YES` |
| 3、oh-my-zsh | 缺失时执行官方安装器 | 已有目录保持原样，不启动新 Shell 或自动切换默认 Shell |
| 4、Homebrew | 安装或复用，执行健康体检，可选更新软件列表 | `doctor` 失败会阻止后续 Brew / CodeGraph 安装；不执行全量升级或清理 |
| 5、Homebrew 开发工具 | 补装 formula / cask，含 `python@3.13`，配置 Git LFS | 使用前再次体检；Python 3.13 不可用时只重装一次并复检；会写入原有 Git 全局传输配置 |
| 6、CodeGraph 代码地图 CLI | 调用相邻仓库中的独立安装器 | 安装 CLI 与建立代码地图分开，不会隐式创建 `.codegraph/` 或修改 Codex 配置 |
| 7、npm / quicktype | 体检 Node.js / npm 后安装 quicktype | 沿用管理员授权的全局 npm 安装方式 |
| 8、[Skills CLI（npm）](#skills-cli) | 安装或复用 `skills` 命令，检查 Node.js 与 npm | 默认跳过；通过受管后端执行 |
| 9、gem / CocoaPods | 体检 RubyGems 后安装 CocoaPods | 沿用管理员授权的 gem 安装方式 |
| 10、Jobs 环境配置 | 准备 Jobs 软件仓，运行当前仓库的环境配置安装器 | 本地软件仓有未提交改动时保留原样，不执行 pull |
| 11、REA 逆向分析工具 | 通过受管后端安装官方 rea-agents npm 包 | 用户独立前缀；严格检查 Node/npm 与包 engines；MCP、Skill 和分析引擎另按需接入 |

手动下载页面在各阶段之后单独询问。失败阶段会列入最后的摘要，并使脚本返回非零退出码。

在 Xcode 模拟器配件的缓存确认按 `←` 返回当前阶段的执行选择。

在当前目录双击 `./【MacOS】🆕新系统配置.command`，或在终端执行：

```shell
zsh './【MacOS】🆕新系统配置.command'
```

目录结构为：

```text
【MacOS】🆕新系统配置.command/
├── 【MacOS】🆕新系统配置.command
├── 【MacOS】环境管理后端.command/
│   ├── 【MacOS】环境管理后端.command
│   └── README.md
└── README.md
```

脚本必须在支持交互输入的 macOS 终端中运行。按 `Ctrl+C` 取消；不支持通过管道输入一串答案来跳过人工确认。

## 二、<span id="brew">Homebrew 健康体检与安装</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[**Homebrew**](https://brew.sh/) 按候选发现、命令验证、激活当前进程、健康诊断的顺序准备。兼容 Apple Silicon 的系统目录、Intel 的系统目录以及用户目录中的既有安装。不会把共享安装目录不可写误判为 Homebrew 未安装。

在执行后续 Brew 安装前，会检查 `brew --version`、真实 `brew --prefix`、`brew config` 和 `brew doctor`。诊断失败时停止该依赖链，并输出排查信息。已有安装只在主动确认后执行 `brew update`，不执行全量 `brew upgrade` 或 `brew cleanup`。

缺少可用 Homebrew 时，会单独询问安装路径：精确输入 `YES` 选择系统标准目录，其它输入或直接回车选择用户目录。系统安装器可能请求管理员密码；用户目录安装不使用 `sudo`。选定路径失败后停止，不自动换到另一路径。只有新安装才写入带边界标记、可重复运行的 shellenv 配置块，并立即激活当前进程。

视频播放器使用 [**IINA**](https://iina.io/download/)。只安装播放器时可运行 `brew install iina`。 [播放器资产盘点](../../../.项目相关报告/新系统配置播放器资产盘点.md)

开发工具清单保留原有 `python` / `python3`，同时安装固定 3.13 系列的 [`python@3.13`](https://formulae.brew.sh/formula/python@3.13)。脚本通过 `brew --prefix python@3.13` 定位 `bin/python3.13`，检查命令可执行且实际版本为 3.13；已有健康安装直接复用，缺失时安装，已有安装损坏时只重装一次，复检失败就停止该阶段。不会将 3.13 强制设为默认 `python` / `python3`。

需要指定版本时使用：

```shell
python3.13 --version
python3.13 -m venv .venv
```

## 三、<span id="codegraph">CodeGraph 安装与建图</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[**CodeGraph**](https://github.com/colbymchenry/codegraph) 阶段调用以下本地安装器：

```text
../../../../JobsCommand@iOS/配置相关/
└── 【MacOS】⚙️安装代码地图CodeGraph.command/
    ├── 【MacOS】⚙️安装代码地图CodeGraph.command
    └── README.md
```

`JobsConfigOS` 与 `JobsCommand@iOS` 需要位于同一父目录。路径基于当前脚本位置计算，与启动时所在目录无关。文件缺失时明确报告目标路径，不会猜测远端地址或临时下载替代安装器。

独立安装器负责从基础工具到 [**Homebrew**](https://brew.sh/)、[**Node.js**](https://nodejs.org/)、[**npm**](https://www.npmjs.com/) 和 [**CodeGraph**](https://github.com/colbymchenry/codegraph) 的依赖体检、安装及复检；详细行为见[安装器 README](../../../../JobsCommand@iOS/配置相关/【MacOS】⚙️安装代码地图CodeGraph.command/README.md)。

需要建图时，使用已注册的 `codemap`：

```shell
# 对当前目录建图。
codemap

# 对手动输入或拖入的目录建图；路径包含空格时保留引号或终端生成的转义。
codemap '../目标项目'
```

代码地图保存在目标目录的 `.codegraph/` 中。新系统入口只负责调用 CLI 安装阶段；命令注册由[环境配置仓库](../../../【MacOS】🌍JobsMacEnvVarConfigs/README.md)维护。执行 Jobs 环境配置阶段会运行该仓库的安装入口；若仅需注册或更新终端命令，也可以单独运行它。

## 四、<span id="jobs">Jobs 配置与已有工作区</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

Jobs 阶段使用当前仓库内的 `../../../【MacOS】🌍JobsMacEnvVarConfigs/【MacOS】install.command/【MacOS】install.command`。旧版本子模块仍可通过其 `install.command/install.command` 入口运行。安装入口缺失时提示先准备子模块。

软件仓库仍准备在当前用户桌面的 `JobsKits` 工作目录下：缺失时克隆 [**JobsSoftware.MacOS**](https://github.com/JobsKits/JobsSoftware.MacOS)，干净工作区只执行快进更新；已有未提交改动时保留并跳过更新。目标已存在但不是有效仓库时报告错误，不覆盖。

## 五、<span id="logs">日志与排查</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

入口日志位于系统临时目录，文件名为 `【MacOS】🆕新系统配置.log`；运行时会显示实际位置，每次确认运行后重新初始化。业务命令的输出和阶段结果同步记录，非彩色终端自动使用纯文本。

CodeGraph 和 Jobs 环境配置安装器直接使用当前终端，保留它们自身的交互与独立日志；父入口记录调用目标及返回结果，子步骤详情查看各自提示的日志。

| 情况 | 处理方式 |
| --- | --- |
| 没有可交互输入 | 在终端中直接运行，不使用管道输入答案 |
| CLT 安装窗口已经弹出 | 先完成系统安装，再重跑需要 CLT 的阶段 |
| Homebrew 体检失败 | 查看 `doctor` 输出，修复后重新运行；失败期间不会继续 Brew / CodeGraph 安装 |
| CodeGraph 安装器缺失 | 按相邻仓库布局准备 `JobsCommand@iOS`，核对终端显示的完整路径 |
| Jobs 环境配置入口缺失 | 准备当前 `JobsConfigOS` 的 `【MacOS】🌍JobsMacEnvVarConfigs` 子模块 |
| 已有软件仓存在本地改动 | 脚本保留工作区；自行处理改动后按需重新运行 Jobs 阶段 |
| 最后摘要包含失败项 | 查看对应命令输出与日志，处理后仅选择失败的阶段重试 |

## 六、<span id="validation">验证与影响范围</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

该入口会根据阶段选择安装软件、下载平台组件、修改用户终端配置和 Git 全局参数。删除缓存另需 `YES`；未选中的阶段不会执行。脚本不创建提交或推送。

脚本经过 `zsh -n` 静态检查，并以隔离假命令检查 Homebrew 健康与失败门禁、Python 3.13 复用 / 安装 / 修复及失败停止、CodeGraph 子安装器调用和失败传播。未通过验证流程真实安装软件、接受系统协议、删除缓存或修改用户工具链。

**终端配色保护：** 独立运行时，在支持完整保存与恢复配色的交互终端中临时使用黑底白字及统一强调色；正常结束、失败或可捕获中断后恢复进入前的配色，不修改终端全局偏好或 Shell 启动配置。不支持完整保护、无交互终端、`NO_COLOR`、既有纯文本模式和 Sourcetree 场景不切换配色，并沿用纯文本输出约定。强制终止（如 `kill -9`）无法由脚本自身保证恢复，请使用运行时显示的独立恢复入口。

## 七、<span id="manager">组件面板、REA 与反安装</span>

原有终端流程保留；需要多选安装与卸载时使用上一层 MacOS 目录的[新系统管理 App](../【MacOS】🧰新系统配置管理.app)，或使用[终端反安装入口](../【MacOS】↩️卸载新系统配置.command/README.md)。源码与构建入口见[安装面板说明](../安装面板/README.md)。面板通过[组件后端](./【MacOS】环境管理后端.command/README.md)提供 43 项基础可选能力，包含 Homebrew formula/cask、Skills CLI、REA 和其它独立工具。安装按清单顺序，反安装逆序；支持只读计划、实际状态、逐项事件和独立日志。缺少 Homebrew 时必须明确选择安装路径；用户目录也须确认，系统目录安装交给原终端入口。

[**REA**](https://github.com/morluto/rea) 使用官方 rea-agents 包，无需源码编译。第十一阶段委托同一受管后端执行，使用用户独立 npm 前缀，不调用 sudo；新终端生效后运行 rea setup 再选择具体客户端和分析引擎。本阶段只安装包，未自动修改 Codex 或其它客户端的 MCP/Skill。

面板受管安装、终端 Skills CLI 和 REA 阶段都会为新增受管组件保存收据。卸载只撤回有可靠归属且内容未变的对象；历史或其它安装器部署的环境没有本后端收据时保留并报告。系统 CLT、iOS 平台和共享 Brew 依赖也保留。详细前缀、恢复策略、日志和失败行为见后端说明。

受管安装会沿所选组件的必要依赖链自动发现、补齐或修复，刷新当前进程并复检后续行；健康依赖直接复用。网络与同一依赖的暂时占用可等待重试，终端可中断，面板可停止后续安装；确定的权限、认证或本地配置冲突会明确报告。只读目录、计划预览和卸载不触发修复。自动新建的依赖记录归属与消费者，修复既有共享环境不据此认领卸载权。

隔离回归与本机 Node/npm 定向修复分开记录。当前入口和面板路径验证见[资产盘点表](../../../.项目相关报告/新系统配置卸载入口资产盘点.md)；历史整机验证不由当前路径检查替代。不以模拟命令通过代替真实工具执行，也不以真实安装验证作为自动卸载共享环境的依据。

必需 Homebrew 的获取沿用本入口已有授权和安装路径选择：系统安装器按出口选择候选，镜像脚本需与官方内容逐字节一致。用户目录安装从官方元数据解析目标版本，镜像获取仅使用已核对的提交，保留官方远端。用户目录只获取固定官方 release tag，在本轮私有暂存仓复用已收 Git 对象。临时网络错误持续退避（上限 30 秒），按 Ctrl+C 取消；本地、权限、认证、证书、版本及日志写入确定错误停止。获取成功后安装或业务只执行一次，不重放整个入口；终端显示真实进度，日志保持纯文本。

## 八、<span id="skills-cli">Skills CLI（npm）</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

选中第八阶段，或在管理面板中搜索 `skills` 并勾选 `Skills CLI (npm / npx)`，即可通过同一后端安装 Vercel 的 [`skills` npm 包](https://www.npmjs.com/package/skills)。安装到当前用户的独立前缀，打开新的 zsh 终端即可使用。

```shell
skills --version
skills --help
npx skills --help
```

安装完成后可自行使用 CLI 查找、安装或管理智能体技能。需要卸载该工具时，在管理面板切换到卸载并选择同一组件。 [Skills CLI 命令参考](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)

Homebrew 下载按当前公网出口选源。仅中国大陆出口优先测试清华和中科大镜像。境外和地区未知时只测官方线路，低速或失败重试也不访问大陆镜像。跳过更新且无需下载时不探测。保留用户显式源，不改全局配置。 RubyGems 只为本次命令选择公共源，不改用户源列表。 交互终端的退出码零绿、非零红，日志为纯文本。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
