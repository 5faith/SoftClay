# SoftClay · 拟态组件库

纯 CSS、零依赖、框架无关的拟态（Neumorphism）组件库：**24 个冻结组件**，不是 24 套皮肤，而是同一块「软陶底板」被光推出来的 24 种形态。**抬起**代表可点，**凹陷**代表可写，**沟槽**代表可调；切换光源方向时，偏移、两个渐变角度与按压镜像一起翻转。

## 在线预览

- 组件官网（含调参台）：[5faith.github.io/SoftClay](https://5faith.github.io/SoftClay/)
- 规格拆解文档：[5faith.github.io/SoftClay/spec.html](https://5faith.github.io/SoftClay/spec.html)
- 仓库：[github.com/5faith/SoftClay](https://github.com/5faith/SoftClay)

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

- `data-sc-theme`：`light` / `dark`，可挂任意子树做局部反色。
- `data-sc-dir`：`tl` / `tr` / `bl` / `br`，光源方向；按压镜像随之翻转。
- 类名一律 `sc-` 前缀 BEM；尺寸档 `lg 44 / md 36 / sm 28`，高度小于 30px 一律走 `-sm` 尺度。
- 20 个组件纯 CSS 可用；只有 Select / Tabs / Dialog / Toast 由可选的 `softclay.js` 补开合、切换、显隐与插入。

## 组件

| # | 组件 | 分组 | 材质表达 | 行为 |
|---|---|---|---|---|
| 01 | **Button** 按钮 | 动作 | 整块抬起 + 柔影；按下压进材质，语义色按下同样切回凹陷表面 | 纯 CSS |
| 02 | **Input** 输入框 | 输入 | 凹陷表面 + 沟槽，只靠光的方向区分「可写」 | 纯 CSS |
| 03 | **Textarea** 多行输入 | 输入 | 同 Input 的凹陷结构，纵向可拉伸 | 纯 CSS |
| 04 | **Select** 选择器 | 输入 | 触发区保持凹陷，下拉面板抬升一级 + 重暗面 | 微 JS |
| 05 | **Checkbox** 勾选 | 选择 | 凹陷方格；勾选后内部压入主色方块 | 原生 `:checked` |
| 06 | **Radio** 单选 | 选择 | 凹陷圆槽；选中时浮起软珠 | 原生 `:checked` |
| 07 | **Switch** 开关 | 选择 | 沟槽轨道 + 软珠；开蓝 / 关灰，按下凹陷的是珠 | 原生 checkbox |
| 08 | **Slider** 滑块 | 选择 | 沟槽 + 凸起珠；比例由 `--sc-val` 驱动 | 纯 CSS |
| 09 | **Segmented** 分段控制器 | 选择 | 槽内凸起块，按下凹陷 | 原生 radio |
| 10 | **Tabs** 页签 | 结构 | 页签抬起、内容区凹陷，共用一条接缝 | 微 JS |
| 11 | **Card** 卡片 | 展示 | 整块抬起，拟态最适配件 | 纯 CSS |
| 12 | **Tag** 标签 | 展示 | 小尺度凸起，用等宽边框做轮廓 | 纯 CSS |
| 13 | **Avatar** 头像 | 展示 | 凸起圆珠，可带在线状态点 | 纯 CSS |
| 14 | **Badge** 徽标 | 展示 | 附着宿主，不参与浮雕 | 纯 CSS |
| 15 | **Progress** 进度 | 展示 | 沟槽 + 填充，禁用渐变发光 | 纯 CSS |
| 16 | **Dialog** 对话框 | 浮层 | 遮罩用半透明底板色压暗，主体抬升两级 | 微 JS |
| 17 | **Tooltip** 提示 | 浮层 | 抬升一级 + 重暗面，`:hover` / `:focus-within` 显隐 | 纯 CSS |
| 18 | **Pagination** 分页 | 结构 | 页码小块，当前页抬起 | 纯 CSS |
| 19 | **Divider** 分割线 | 结构 | 凹槽线，不是 1px 实线 | 纯 CSS |
| 20 | **Table** 表格 | 结构 | 行级浮雕；选中行压入 + 左侧竖条 | 纯 CSS |
| 21 | **Toast** 轻提示 | 浮层 | 抬升两级；语义色只染图标，不铺彩色底 | 微 JS + CSS |
| 22 | **List** 列表 | 结构 | 与表格共用行影，行高随内容 | 纯 CSS |
| 23 | **App Bar** 顶部栏 | 结构 | 通栏对称影 + 上下雕刻边 | 纯 CSS |
| 24 | **Bottom Nav** 底部导航 | 结构 | 通栏对称影；选中项图标底托压入 | 纯 CSS |

## 材质与 Token

全部材质由一组 token 推导，组件层不写死任何色值与阴影：

- **光源**：`data-sc-dir` 派生暗面偏移方向与两个渐变角度。
- **光比**：`--sc-dk-a` 是对比强度（5%–60%），暗面越重，浮雕越深。
- **形状**：`--sc-o` 暗面偏移、`--sc-bl` 暗面模糊、`--sc-radius` 圆角。
- **唯一例外**：App Bar / Bottom Nav 这类通栏用上下对称影，因为方向性阴影在长条上只会堆出一条脏边。

在任意容器上写物理量，整个子树重算：

```css
.panel {
  --sc-dk-a: .28;   /* 对比强度，5%–60% */
  --sc-radius: 16px;
  --sc-o: 3px;      /* 暗面偏移 */
  --sc-bl: 8px;     /* 暗面模糊 */
}
```

派生变量（渐变、阴影结构）只读。三条不可破的规则：组件层不写字面色值与手写阴影；按下统一为凹陷；30px 以下用对称影。

## 行为层（可选）

`softclay.js` 约 3KB gzip，零依赖，全部走 `document` 事件委托，动态插入的组件自动生效，不需要 `init()`：

```js
SoftClay.toast({ title: '已保存', text: '参数已写入。', type: 'success' });
SoftClay.openDialog('#myDialog');
SoftClay.activateTab('#tab-2');
```

也可以不用 JS，用声明式属性触发：

```html
<button data-sc-toast="已复制到剪贴板" data-sc-toast-title="复制成功" data-sc-toast-type="success">复制</button>
```

## 使用技能（Skill）

`skills/softclay/` 提供随仓库发布的使用技能：`SKILL.md` 记录 Token、24 组件速查、行为层 API 与硬约束，`references/components.md` 是完整标记结构，可直接当文档读。

安装（Node.js 22.20+）：

```bash
npx skills add 5faith/SoftClay
```

CLI 会列出仓库内的技能，并让你选择安装到哪个代理。也可以直接指定技能名：

```bash
npx skills add 5faith/SoftClay@softclay
```

- `@softclay` 与 `SKILL.md` 里的 `name` 一致；默认装到当前项目，加 `-g` 装到用户级。
- `-a <agent>` 指定代理，`-a '*'` 一次装到所有已安装代理，具体名称见 `npx skills --help`。
- 不用 CLI 时，把整个 `skills/softclay/` 复制到目标代理的技能目录，保持目录名与 `name` 一致。

## 已知边界

- 只做拟态表达得住的组件。Bottom Sheet、Date Time Picker 超出「微 JS 只补开合 / 切换 / 显隐」的边界，**不做**；Calendar / Cascader / Upload 等 14 项同样舍弃，不做平面降级版。
- 门禁脚本（stylelint / size-limit / Playwright / axe）**尚未落地**，当前只有人工目视核对。
- 首版不发布 npm，无对外 API 稳定性承诺。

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
