---
name: softclay
description: Build or edit SoftClay neumorphic UIs with its token layer, 24 sc- components and light/dark themes. Use when working on SoftClay or asked for 拟态/neumorphism components, sc- classes, or the 调参台. Do not use for other CSS frameworks.
---

# SoftClay 拟态组件库

随仓库发布的使用技能，供使用者或编码代理在引入 SoftClay 时查 API、标记结构与材质规则。文中路径均相对仓库根目录。

纯 CSS、零依赖、框架无关的拟态组件库。交付物是 `assets/softclay.css`；`assets/softclay.js` 是可选行为层，只补 CSS 表达不了的开合与切换。

## 先读什么

- 改视觉或 Token：`docs/requirements.md` **第 2 章定稿基线**。它是验收基准，照抄实现，不得反过来调它。
- 写文档、命名、评审：`GLOSSARY.md`。用词以表内为准（抬起 / 凹陷 / 浮雕 / 按压镜像 / 沟槽 / 通栏…），不用同义词。
- 工程约定与改哪里：`AGENTS.md`。
- 全部 24 组件的标记结构：`references/components.md`（相对本技能目录）。

## 引入方式

```html
<link rel="stylesheet" href="assets/softclay.css">
<script src="assets/softclay.js" defer></script>  <!-- 可选 -->

<html data-sc-theme="light" data-sc-dir="br">
```

- `data-sc-theme="light|dark"` 可挂任意子树，实现局部反色。
- `data-sc-dir="tl|tr|bl|br"` 切换光源方向；所有渐变角度与影子偏移一起翻转，不要只改一处。
- 页面底板用 `.sc-page`，图标用内联 SVG 加 `.sc-icon`（Lucide 线条风格，`stroke-width: 2`）。

## 唯一可调层是 Token

组件层不写字面色值、不手写 `box-shadow`、不写 `border: 1px solid`。全部消费 token。

| 类别 | Token |
|---|---|
| 色相 / 底板 | `--sc-hue` `--sc-sat` `--sc-base-l`（固定不可调） |
| 光照几何 | `--sc-o` `--sc-bl` `--sc-ox` `--sc-oy`（后两个派生，勿改） |
| 光比 | `--sc-dk-a` `--sc-lt-a` `--sc-lt-bl` `--sc-lt-in` |
| 形状节奏 | `--sc-radius` `--sc-transition` |
| 表面渐变 | `--sc-g-out` `--sc-g-in` `--sc-g-flat` |
| 影子结构 | `--sc-sh-rest` `--sc-sh-in` `--sc-sh-sm` `--sc-sh-sm-in` `--sc-sh-groove` `--sc-sh-chip` `--sc-sh-raised-sm` `--sc-sh-head` `--sc-sh-panel` `--sc-sh-layer2` `--sc-sh-row` `--sc-sh-row-in` `--sc-sh-bar` `--sc-sh-bar-raised` `--sc-sh-accent` |

改品牌视觉走三层覆写：L1 在容器写物理量（整棵子树重算）→ L2 单实例内联变量 → L3 改 part 类选择器。三条路径之外的手写样式算破坏。

```css
.my-app {
  --sc-hue: 210;
  --sc-sat: 10%;
  --sc-o: 3px;
  --sc-bl: 8px;
  --sc-dk-a: .25;
  --sc-radius: 16px;
}
```

`--sc-nudge` 是固定高度单行控件的中文字形垂直补偿，不要删除或归零。

## 24 组件速查

块类名一律 `sc-` 前缀 BEM：元素 `__x`，修饰 `--x`；尺寸 `--sm` / `--lg`（md 无修饰）；语义 `--accent` / `--success` / `--warning` / `--danger`。

| # | 组件 | 块 | 关键修饰 / 元素 | 行为 |
|---|---|---|---|---|
| 01 | Button | `sc-button` | `--lg --sm --block --accent --success --warning --danger` · `__spinner` · `is-pressed` `is-loading` | 纯 CSS |
| 02 | Input | `sc-input` | `--invalid` · 字段 `sc-field` + `__label` `__hint` `__hint--error` | 纯 CSS |
| 03 | Textarea | `sc-textarea` | `--no-resize` | 纯 CSS |
| 04 | Select | `sc-select` | `__trigger __value __caret __panel __option` · `--open` · `data-sc-select` | 微 JS |
| 05 | Checkbox | `sc-check` | `__box __text` · `:checked` `:indeterminate`（半选加 `data-indeterminate`） | 纯 CSS |
| 06 | Radio | `sc-radio` | `__dot` · 组 `sc-radio-group` `--inline` | 纯 CSS |
| 07 | Switch | `sc-switch` | `__track __thumb` · `--sm` · `role="switch"` | 纯 CSS |
| 08 | Slider | `sc-slider` | `__track __fill` · 比例写 `--sc-val`（0–100） | 纯 CSS + `--sc-val` |
| 09 | Segmented | `sc-segmented` | `__item` · `--block` · radio 组 | 纯 CSS |
| 10 | Tabs | `sc-tabs` | `__list __tab __panel` · `data-sc-tabs` | 微 JS |
| 11 | Card | `sc-card` | `__head __title __meta __body` · `--flat --link` | 纯 CSS |
| 12 | Tag | `sc-tag` | `__x` · `--lg --accent --outline` | 纯 CSS |
| 13 | Avatar | `sc-avatar` | `__initial __status` · `--sm --lg` | 静态 |
| 14 | Badge | `sc-badge` + 宿主 `sc-badge-host` | `--accent --dot` | 静态 |
| 15 | Progress | `sc-progress` | `__fill` · `--success --danger --indeterminate` · `--sc-val` | 纯 CSS |
| 16 | Dialog | `sc-dialog` | `__inner __title __body __actions` · 原生 `<dialog>` | 微 JS |
| 17 | Tooltip | `sc-tip` + 宿主 `sc-tip-host` | `--bottom` | 纯 CSS |
| 18 | Pagination | `sc-pagination` | `__item __gap` · 当前页 `aria-current="page"` | 纯 CSS |
| 19 | Divider | `sc-divider` | `--inset --v` | 静态 |
| 20 | Table | `sc-table` | `__head __row __cell--chip` · `--interactive` · 选中行 `aria-selected="true"` | 纯 CSS |
| 21 | Toast | `sc-toast` + 区域 `sc-toast-region` | `--auto --success --warning --danger --leaving` · `__icon __title __text __close` | 微 JS |
| 22 | List | `sc-list` | `--interactive` · `__item __icon __main __title __desc __meta __trailing` · 当前项 `aria-current` | 纯 CSS |
| 23 | App Bar | `sc-appbar` | `--raised --sticky` · `__lead __heading __title __sub __actions __icon` | 纯 CSS |
| 24 | Bottom Nav | `sc-bnav` | `--fixed` · `__item __icon __label` · `aria-current="page"` | 纯 CSS |

每个组件的完整标记见 `references/components.md`，写页面前照抄结构，别自己发明层级。

## 行为层（可选）

`softclay.js` 用 document 级事件委托，动态插入的组件自动生效，不需要 `init()`。

| 能力 | 触发方式 |
|---|---|
| Select 开合 | `data-sc-select`；触发区 `aria-expanded`，面板 `hidden` |
| Tabs 切换 | `data-sc-tabs`；`role="tab"` + `aria-selected` + `aria-controls` |
| Dialog 显隐 | `data-open-dialog="dialogId"` / `data-close-dialog`，配合原生 `<dialog>` |
| Toast | 触发元素写 `data-sc-toast="文本"`，可加 `data-sc-toast-title` `data-sc-toast-type` `data-sc-toast-position` `data-sc-toast-sticky` |
| Slider 比例 | 自动把 range 值写进 `--sc-val` |

JS API：`SoftClay.openSelect` / `closeSelect` / `activateTab` / `openDialog` / `syncSlider` / `toast` / `dismissToast`。

不引 JS 时，上表中除 Select / Tabs / Dialog / Toast 以外的组件照常工作；Toast 的定时退场是 CSS 动画，不依赖 JS 计时。

## 硬约束（违反等于返工）

1. **小尺度用对称影**：高度 < 30px 只用 `--sc-sh-sm` / `--sc-sh-sm-in` / `--sc-sh-groove` / `--sc-sh-chip`，不带方向偏移。
2. **按下统一凹陷**：所有可点元素 `:active` 压进材质；语义色按钮按下切回凹陷表面与常规文字色，不保留彩色浮起。
3. **层级不跨级**：0 持平 / 1 可交互 / 2 浮层。浮层靠更大偏移 + 更重暗面（`--sc-sh-layer2`），不用纯黑投影。
4. **通栏用对称影**：App Bar / Bottom Nav 用 `--sc-sh-bar`，不跟光源方向；其余组件一律方向性阴影。
5. **无缝融合**：禁用描边代替浮雕；表单单行控件 focus 只加 `outline`，不叠第二层凹陷。
6. **卡片不套卡片**：双层浮雕会出现两道同向亮边，分组改用 Divider。
7. **布局守卫**：嵌套网格轨道写 `minmax(0, 1fr)`，grid/flex 子项写 `min-width: 0`；按钮与分段文字 `white-space: nowrap`；组件网格断点走容器查询（`container-name: board`，920 / 620）。
8. **暗色不是反色**：明度基准 94% → 22%，渐变与按压色独立重定义；不做高对比模式。
9. **零依赖**：不引第三方 UI 库、运行时工具库、字体 CDN。
10. **组件清单冻结 24 个**：不擅自增删，舍弃项（Tree / DatePicker / Carousel 等 14 个）不做降级版。

## 改哪里

| 想做的事 | 落点 |
|---|---|
| 调整组件视觉 | `assets/softclay.css` 对应 `/* ---- 组件名 ---- */` 段，只动消费端 |
| 新增变体（如新语义色） | 同段加 `--sc-*` 修饰类 + 语义色 token，不新增组件编号 |
| 加/删组件 | 需求文档第 4 章 → `softclay.css` → `assets/site.js` 的 `COMPONENTS` 数组 → `spec.html` 规格卡，四处齐改 |
| 调 Token 默认值 | `:root` 与 `[data-sc-theme="dark"]`；`--sc-base-l` 不动 |
| 改官网 | `index.html` + `assets/site.css` / `site.js`，不碰 `softclay.css` |
| 改规格文档 | `spec.html` + `assets/doc.css`，数值必须与 CSS 实际值一致 |
| 改行为层 | `assets/softclay.js`，保持事件委托、零依赖、无 init |

`spec.html` 不引 `softclay.css`，它用 `doc.css` 自绘规格卡；改组件数值时同步核对规格卡。

## 自查

1. 浏览器打开 `index.html`，三个视图各看一遍：24 个组件、调参台四滑杆、浅/暗主题、四向光源。
2. 打开 `spec.html`，确认规格卡数值与代码一致。
3. 局部反色：浅色页里给某容器加 `data-sc-theme="dark"`，文字与层级仍正确。
4. 窄屏 1440 / 1200 / 1024 / 700px 四档：无竖排、无挤压、无横向滚动。
5. `node --check assets/softclay.js assets/site.js`。
6. 仓库**没有** stylelint / size-limit / Playwright / axe-core 门禁配置。未落地就如实说明，不要写一份"应该能跑"的脚本。

## 不碰

`.file-versions/`、`.od-frames/`、`.od-skills/`、`*.artifact.json` 是编辑器产物，不属于项目内容，不改、不提交。
