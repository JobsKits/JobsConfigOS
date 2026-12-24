# Jobs 新系统配置官网

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、预览配置](#preview)
- [二、维护场景与资源](#sources)
- [三、发布与核验](#publish)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：18（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

为八个平台预览开发工具配置，提供对应管理面板与受管卸载入口。网站本身不执行安装。

## 一、<span id="preview">预览配置</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

双击[首页](./index.html)即可断网使用。选择系统后，工作站屏幕显示对应终端、包管理器和预览组件。拖动鼠标、横向滑动或用左右键可旋转模型，按 Home 复位。缺少 WebGL 2 时使用[静态预览图](./Preview.png)。

1. 在[配置预览](./index.html#plan)选择平台，勾选所需的 Git LFS、Node.js、Python 或 fzf。这是八个平台共有的四项示例，完整清单见[平台说明](../README.md#gui-entrypoints)。管理面板的默认空选不受网页影响。
2. 复制只读命令，在页面标出的平台目录执行。MacOS 使用管理后端的 `--dry-run`，WindowsOS 使用 `-Mode Plan`，Linux 和 FreeBSD 使用 `--plan`。浏览器不允许复制时，手动复制已选中的命令。空选时没有可执行命令。
3. 参阅[使用指南](./index.html#guide)，按平台说明保留依赖和共享资源。在本机确认安装。卸载前核对归属、收据和共享依赖。
4. [数据库与版本](./index.html#storage)列出收据格式和存储位置。顶栏主题默认跟随系统，也可固定为白天或黑夜。浏览器只尝试保存主题和语言，无法识别的旧主题按跟随系统处理。项目源码、平台指南和卸载目录等站外页面需联网，在新标签页打开。

顶栏始终可见。向下阅读时，当前组名停在顶栏下方，读完该组后随内容移出。右下角的箭头可立即跳到页首或页尾。到达一端时只显示另一个方向，整页可见时隐藏两键。

## 二、<span id="sources">维护场景与资源</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

[首页](./index.html)是唯一入口，[界面逻辑](./app.js)、[译文](./Words.js)和[样式](./style.css)直接加载。按 HTML 入口计 1 页、1 条路径，页内锚点和选择器不单独计页。

[三维场景](./Scene.js)用代码绘制工作站和终端纹理。沿用同级环境站点的 [**Three.js**](https://threejs.org/) 0.180.0 原始模块与圆角几何体，保留 [MIT 许可](./Vendor/LICENSE)。修改场景后在本目录重新生成[离线脚本](./Scene.runtime.js)，并用同一场景的通用画面刷新静态预览图。

```sh
npm exec --yes --package=esbuild@0.27.3 -- esbuild Scene.js --bundle --alias:three=./Vendor/three.module.min.js --format=iife --target=es2020 --minify --legal-comments=inline --outfile=Scene.runtime.js
```

## 三、<span id="publish">发布与核验</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

在 [JobsConfigOS 的 Pages 设置](https://github.com/JobsKits/JobsConfigOS/settings/pages)中选择 GitHub Actions。推送 `main` 或在该分支上手动运行[网站工作流](../../.github/workflows/website-pages.yml)，部署成功后访问[新系统配置官网](https://jobskits.github.io/JobsConfigOS/)。[官方流程说明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)列出了制品和部署权限。

新增公开文件时同步[属性表](../../.gitattributes)的 `jobs-pages` 与[导出清单](../../.github/Pages/Build.mjs)。导出只读取 Git 索引中登记的普通文件，忽略工作区临时文件。仅部署任务取得 Pages 写权限。停用工作流只停止后续构建，已发布页面需另在 Pages 中撤销发布。

本地和发布后都应复查平台切换、计划与脚本路径、键盘和触控、三维降级、分组导航和外链。线上另核对同一次提交的部署记录与实际网址。当前验收范围见[资产盘点](../../.项目相关报告/新系统配置安装管理资产盘点.md#setup-website)。

<a id="🔚" href="#前言" style="font-size:17px; color:green; font-weight:bold;">我是有底线的➤点我回到首页</a>
