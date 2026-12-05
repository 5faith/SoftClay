# SoftClay · 拟态组件库 v2.1

## 在线预览

**[https://5faith.github.io/SoftClay/](https://5faith.github.io/SoftClay/)** — 组件官网（含调参台）

**[https://5faith.github.io/SoftClay/spec.html](https://5faith.github.io/SoftClay/spec.html)** — 规格拆解文档

仓库：[github.com/5faith/SoftClay](https://github.com/5faith/SoftClay)

本地直接双击 `index.html` 也能看，不需要起服务器。

## 组件

SoftClay 是一套纯 CSS 的拟态（Neumorphism）组件库，共 **24 个冻结组件**。它们不是各自画出来的 24 套皮肤，而是同一块「软陶底板」被光推出来的 24 种形态：**抬起**代表可点，**凹陷**代表可写，**沟槽**代表可调。切换光源方向时，偏移、两个渐变角度、按压镜像会一起翻转，24 个组件因此始终像同一个模具里的东西。

下面按用途分组，每个组件后面写的是它在材质上如何表达自己。

### 动作

| # | 组件 | 材质表达 | 行为 |
|---|---|---|---|
| 01 | **Button** 按钮 | 整块抬起 + 柔影；按下压进材质，语义色按钮按下同样切回凹陷表面 | 纯 CSS |

### 输入

| # | 组件 | 材质表达 | 行为 |
|---|---|---|---|
| 02 | **Input** 输入框 | 凹陷表面 + 沟槽，与底板同色，只靠光的方向区分「可写」 | 纯 CSS |
| 03 | **Textarea** 多行输入 | 同 Input 的凹陷结构，纵向可拉伸 | 纯 CSS |
| 04 | **Select** 选择器 | 触发区保持凹陷，下拉面板抬升一级 + 重暗面 | 微 JS（开合 / 外点 / Esc） |

### 选择

| # | 组件 | 材质表达 | 行为 |
|---|---|---|---|
| 05 | **Checkbox** 勾选 | 凹陷方格；勾选后内部压入一枚主色方块 | 原生 `:checked` |
| 06 | **Radio** 单选 | 凹陷圆槽；选中时浮起一颗软珠 | 原生 `:checked` |
| 07 | **Switch** 开关 | 沟槽轨道 + 软珠；开蓝 / 关灰，按下时凹陷的是珠而不是轨道 | 原生 checkbox |
| 08 | **Slider** 滑块 | 沟槽 + 凸起珠，按下珠凹陷；填充比例由 `--sc-val` 驱动 | 纯 CSS 样式 |
| 09 | **Segmented** 分段控制器 | 槽内一块凸起，按下凹陷 | 原生 radio |

### 展示

| # | 组件 | 材质表达 | 行为 |
|---|---|---|---|
| 11 | **Card** 卡片 | 整块抬起，拟态最适配件 | 纯 CSS |
| 12 | **Tag** 标签 | 小尺度凸起，用等宽边框而非方向性阴影做轮廓 | 纯 CSS |
| 13 | **Avatar** 头像 | 凸起圆珠，可带在线状态点 | 纯 CSS |
| 14 | **Badge** 徽标 | 附着在宿主上，本身不参与浮雕 | 纯 CSS |
| 15 | **Progress** 进度 | 沟槽 + 填充，禁用渐变发光 | 纯 CSS |

### 浮层

| # | 组件 | 材质表达 | 行为 |
|---|---|---|---|
| 16 | **Dialog** 对话框 | 遮罩用半透明底板色压暗（非纯黑），主体抬升两级 | 微 JS（`showModal`） |
| 17 | **Tooltip** 提示 | 抬升一级 + 重暗面，`:hover` / `:focus-within` 显隐 | 纯 CSS |
| 21 | **Toast** 轻提示 | 抬升两级；语义色只染图标，不铺彩色底 | 微 JS + CSS 动画退场 |

### 结构

| # | 组件 | 材质表达 | 行为 |
|---|---|---|---|
| 10 | **Tabs** 页签 | 页签抬起、内容区凹陷，两者共用一条接缝 | 微 JS（切换 / 方向键） |
| 18 | **Pagination** 分页 | 页码小块，当前页抬起（`aria-current="page"`） | 纯 CSS |
| 19 | **Divider** 分割线 | 凹槽线，不是 1px 实线 | 纯 CSS |
| 20 | **Table** 表格 | 行级浮雕：表头抬起、选中行压入 + 左侧语义竖条 | 纯 CSS |
| 22 | **List** 列表 | 与表格共用行影，但行高随内容；当前项压入 | 纯 CSS |
| 23 | **App Bar** 顶部栏 | 通栏对称影 + 上下雕刻边，不跟光源方向 | 纯 CSS |
| 24 | **Bottom Nav** 底部导航 | 通栏对称影；选中项的图标底托压入 | 纯 CSS |

24 个组件里有 20 个是纯 CSS 的，不引任何 JS 也完整可用；只有 Select / Tabs / Dialog / Toast 四件由可选的 `softclay.js` 补上 CSS 表达不了的开合、切换、显隐与插入。

## 材质怎么来的

全部材质只由一组 token 推导，组件层不写死任何色值与阴影：

- **光源**：`data-sc-dir` 取 `tl` / `tr` / `bl` / `br`，派生暗面偏移方向与两个渐变角度。
- **光比**：`--sc-dk-a` 是对比强度（可调 5%–60%），暗面越重，浮雕越深。
- **形状**：`--sc-o` 暗面偏移、`--sc-bl` 暗面模糊、`--sc-radius` 圆角。
- **例外只有一处**：App Bar 与 Bottom Nav 这类通栏用上下对称影，因为方向性阴影在长条上只会堆出一条脏边。

改一个 token，全库同步重算——官网的调参台就是拿这四根滑杆做的。

## 引入

```html
<link rel="stylesheet" href="assets/softclay.css">
<script src="assets/softclay.js"></script> <!-- 可选 -->

<html data-sc-theme="light" data-sc-dir="br">
```

```html
<button class="sc-button sc-button--accent">保存</button>

<label class="sc-field">
  <span class="sc-field__label">邮箱</span>
  <input class="sc-input" type="email" placeholder="you@example.com">
</label>

<label class="sc-switch">
  <input type="checkbox" role="switch" checked>
  <span class="sc-switch__track"><span class="sc-switch__thumb"></span></span>
</label>
```

- `data-sc-theme`：`light` / `dark`，可挂在任意子树做局部反色
- `data-sc-dir`：`tl` / `tr` / `bl` / `br`，光源方向，按压镜像随之翻转
- 类名一律 `sc-` 前缀 BEM：块 `sc-button`、元素 `sc-button__spinner`、修饰 `sc-button--accent`
- 尺寸档 `lg 44 / md 36 / sm 28`，md 为默认无修饰；高度小于 30px 的元素一律走 `-sm` 尺度

## 改材质

在任意容器上写物理量，整个子树重算，不用改组件样式：

```css
.dark-panel {
  --sc-dk-a: .28;   /* 对比强度，5%–60% */
  --sc-radius: 16px;
  --sc-o: 3px;      /* 暗面偏移 */
  --sc-bl: 8px;     /* 暗面模糊 */
}
```

派生变量（渐变、阴影结构）由物理量算出，组件不得改写——这是这套库唯一的结构约束。

## 行为层（可选）

`softclay.js` 约 3KB gzip，零依赖，全部走 `document` 事件委托，动态插入的组件自动生效，不需要 `init()`：

```js
SoftClay.toast({ title: '已保存', text: '参数已写入。', type: 'success' });
SoftClay.openDialog('#myDialog');
SoftClay.activateTab('#tab-2');
```

也可以完全不用 JS，用声明式属性触发：

```html
<button data-sc-toast="已复制到剪贴板" data-sc-toast-title="复制成功" data-sc-toast-type="success">复制</button>
```

## 使用技能（Skill）

`skills/softclay/` 是随仓库提供的使用技能，供编码代理在引入或修改 SoftClay 时调用，也可以直接当文档读：

```
skills/softclay/
  SKILL.md                  Token 表、24 组件速查、行为层 API、硬约束与改动落点
  references/components.md  24 个组件的完整标记结构
```

安装到 Trae（项目级，仅当前仓库生效）：

```powershell
New-Item -ItemType Directory -Force .trae/skills | Out-Null
Copy-Item -Recurse skills/softclay .trae/skills/
```

安装到 Trae（用户级，所有项目生效）：

```powershell
Copy-Item -Recurse skills/softclay "$HOME/.trae-cn/skills/"
```

> Trae 国际版的用户级目录是 `~/.trae/skills/`；项目级目录固定为 `.trae/skills/`，不随版本变化。

其他代理：把整个 `skills/softclay/` 复制到其技能目录（如 Claude Code 的 `.claude/skills/`），保持目录名与 `SKILL.md` 里的 `name` 一致。

安装后，对话里提到 SoftClay、拟态 / neumorphism、`sc-` 类名或调参台即会触发；不装技能也可以直接读上述两个文件查 API 与标记结构。

## 目录

```
SoftClay/
├── index.html    官网（首页 / 组件总览 / 调参台，三视图单页切换）
├── spec.html     规格拆解文档（Token 矩阵、24 张规格卡、验收与门禁）
├── README.md     项目说明（本文件）
├── AGENTS.md     工程约定（改代码前先读）
├── GLOSSARY.md   领域词汇表 + 组件 API 速查
├── LICENSE       MIT 协议
├── .nojekyll     GitHub Pages 跳过 Jekyll，保证 assets/ 路径原样生效
├── assets/
│   ├── softclay.css  组件库本体 —— 引入这一份即可使用（约 11.6KB gzip）
│   ├── softclay.js   可选行为层（约 3.0KB gzip）
│   ├── site.css      官网外壳样式，仅官网使用
│   ├── site.js       官网外壳交互，仅官网使用
│   └── doc.css       规格文档皮肤，仅文档使用
├── docs/
│   └── requirements.md  需求基线，一切实现的依据
└── skills/
    └── softclay/     使用技能（SKILL.md + 组件标记参考）
```

## 三条约定

1. **组件层不写死色值与阴影**，全部引用 token；改 token 全库同步。
2. **按压统一为凹陷**，镜像随光源方向翻转，暗色下不出现发光圈。
3. **小件用对称轮廓**：30px 以下的元素不用带方向偏移的阴影，否则白面会被推到一角。

## 已知边界

- 只做拟态表达得住的组件。Bottom Sheet（需遮罩 + 滚动锁定）、Date Time Picker（需月切换逻辑）超出「微 JS 只补开合 / 切换 / 显隐」的边界，**不做**；Calendar / Cascader / Upload 等 14 项同样舍弃，不做平面降级版。
- 门禁脚本（stylelint / size-limit / Playwright / axe）**尚未落地**，当前只有人工目视核对。
- 首版不发布 npm（ADR-0002），无对外 API 稳定性承诺。

## 发布到 GitHub Pages

仓库已配置远程地址，日常更新只需：

```bash
git push origin main
```

Pages 从 `main` 分支根目录发布，仓库根目录的 `.nojekyll` 会跳过 Jekyll 处理，保证 `assets/` 路径原样生效。若预览地址打不开，先检查 **Settings → Pages** 里的 Source 是否为 `main` / `/ (root)`。

---

详细规格看 `spec.html`，用词以 `GLOSSARY.md` 为准，改代码前读 `AGENTS.md`。
