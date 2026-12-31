# MiniMax M4 拆解 · 从 MSA 到 MSA2

**[打开交互讲解](https://xuminhan.github.io/minimax-m4-explained/)**　·　[单文件离线版](https://github.com/XuMinhan/minimax-m4-explained/raw/refs/heads/main/index.html)　·　[Flash 模型图谱](https://github.com/XuMinhan/minimax-flash-atlas)

同样给一个查询头 2,048 个历史位置，选 16 个大块和选 128 个小块有什么区别？这份中文交互讲解从同一段 16,384 token 的模拟上下文出发，对照 MiniMax M3.1 Flash 与 M4 的注意力、缓存和专家路由。

![切换三种选块策略，观察线索覆盖情况](docs/preview.png)

## 可以动手做的实验

- [稀疏选块](https://xuminhan.github.io/minimax-m4-explained/#blocks)　切换全量 GQA、Flash MSA 和 M4 MSA2，观察线索集中与分散时的覆盖差异。
- [共享 KV](https://xuminhan.github.io/minimax-m4-explained/#shared)　拆开 K 的 256 维和 V 复用的 192 维，估算不同长度与精度下的主缓存。
- [压缩索引](https://xuminhan.github.io/minimax-m4-explained/#index)　改变键的分数，查看四个索引键怎样合成一个代表键。
- [两层前瞻](https://xuminhan.github.io/minimax-m4-explained/#ahead)　改变目标层和 SSD 读取耗时，观察预取与计算如何重叠。
- [专家路由](https://xuminhan.github.io/minimax-m4-explained/#experts)　在同一张亲和度表上，比较按 token 和按专家选择。
- [架构对照](https://xuminhan.github.io/minimax-m4-explained/#more)　回查两代模型的参数、精度、视觉路径和草稿模型。

## 本地使用

在浏览器中打开 `index.html` 即可离线使用，公式与字体已内嵌。无需模型权重、API 密钥或本地服务器。

修改 `src/lesson.html` 后，在安装了 Node.js 22+ 和 Chrome 的环境运行以下命令。

```sh
npm ci
npm run build
npm test
```

构建脚本通过 KaTeX 预渲染公式，输出仓库根目录的 `index.html`。测试使用 Playwright 驱动本地 Chrome，验证离线交互与四种视口宽度。更新页面时将源文件和生成的 HTML 一并提交。GitHub Pages 从 main 分支根目录发布。

## 资料与边界

主要依据 [MiniMax M4 技术报告](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)、[MFlashKV 官方说明](https://www.minimax.io/blog/mflashkv-open)、[Flash 固定版本配置](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash/blob/262ae6830934f3512211081b8a3f16425b93a239/config.json) 和 [Flash Atlas 架构笔记](https://github.com/XuMinhan/minimax-flash-atlas/blob/a1e3be81acfb68f040b265964e213c89212b82cd/docs/models/minimax-m31-flash/architecture.md)。

全量 GQA 是教学对照。Flash 的 60 层都使用 MSA。选块、亲和度与时间轴使用合成示例，命中率和等待时间不能当作模型实测结果。缓存按主 KV 逻辑载荷估算。项目仅提供独立的教学可视化，未运行模型。KaTeX 的许可声明随 HTML 一同保留。
