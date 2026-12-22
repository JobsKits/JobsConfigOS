# RunBackend.sh

![Jobs出品，必属精品](https://picsum.photos/1500/400)

<!-- jobs-toc:start -->
<!-- jobs-toc:source {"v":2,"token":"[toc]"} -->
<details>
<summary>📚 目录（点击展开 / 收起）</summary>

- [🔥 前言](#%E5%89%8D%E8%A8%80)
- [一、运行方式与输出](#%E8%BF%90%E8%A1%8C%E6%96%B9%E5%BC%8F%E4%B8%8E%E8%BE%93%E5%87%BA)

</details>
<!-- jobs-toc:end -->

---

## 🔥 <span id="前言">前言</span>

> 当前总行数：7（有效行，不计空行、以 # 开头的行和代码围栏行，代码正文计入）

管理面板专用内部执行器，不是用户安装入口。由 Tcl 模型传入已建立的私有状态文件和完整命令参数；原样执行一次，等待命令结束，将0至255的真实退出码写回，并以同码退出。没有提权、网络、包管理器、重试或强杀逻辑。

## 一、<span id="运行方式与输出">运行方式与输出</span> <a href="#前言" style="font-size:17px; color:green;"><b>🔼</b></a> <a href="#🔚" style="font-size:17px; color:green;"><b>🔽</b></a>

标准输出与错误由 GUI 管道收集，完整后台输出写到本次 `session-*`；后端保留自己的业务日志。模型在输出 EOF 后核对状态并回收直接子进程；状态缺失/异常一律未完成，不当成功。运行依赖系统 `/bin/sh`，单独执行参数不足即退出2。

<a id="🔚" href="#前言">我是有底线的➤点我回到首页</a>
