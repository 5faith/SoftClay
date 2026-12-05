# SoftClay 需求说明文档

| 项 | 内容 |
|---|---|
| 产品 | SoftClay · 拟态组件库（纯 CSS 框架） |
| 版本 | v2.1（v2.0 定稿 + 移动端四项扩项） |
| 日期 | 2026-12-04 |
| 基线来源 | `softclay-canvas.html`（已实现并经用户验收的画布，线上 app_17k8bj9jzg0） |
| 上游文档 | `SoftClay-需求规格说明书.md`（演进记录）；v1.0（Vue3 + 70 组件）已归档至 `docs/archive/` |
| 决策记录 | ADR-0009 纯 CSS 转向 / ADR-0001 密度代价 / ADR-0002 首版不开源 / ADR-0003 Lucide 图标素材 |
| 词汇表 | 根 `GLOSSARY.md`（命名领域概念必须用表内用词） |

本文档是开发唯一依据：**第 2 章"定稿基线"照抄画布实现，不得再调**；与规格书及归档 v1.0 冲突时一律以本文档为准。

---

## 1. 产品定位与原则（重谈共识）

1. **通用组件库作品**：练手 / 展示 / 将来可能开源，不绑定具体业务；首版不发布 npm（ADR-0002 延续）。
2. **拟态是身份**：全站拟态，**不好做拟态的组件直接舍弃**，不做降级版、不留"平面版"。
3. **小而精**：组件清单冻结 **24 个**（第 4 章，v2.1 起由 20 扩至 24），不扩项。
4. **纯 CSS 框架**：交付 `softclay.css`，框架无关（原生 HTML / Vue / React / 任意模板皆可用）；行为层为**可选微 JS**（`softclay.js`，零依赖）。
5. **浅 / 暗双主题**；**调参台画布是作品门面**——滑杆实时改 Token，演示引擎能力。
6. **验收排序：先视觉惊艳，后可用性**——第一波验收视觉冲击与风格统一（§7.1），通过后再补可用性硬指标（§7.2）。

## 2. 定稿基线（已实现并验收，开发照抄）

### 2.1 Token 默认值

| Token | 浅色默认 | 暗色默认 | 说明 |
|---|---|---|---|
| `--sc-hue` / `--sc-sat` | 220 / 8% | 220 / 6% | 底板与组件同色系（物理约束 C1） |
| `--sc-base-l` | 94% | 22% | 底板明度，**固定不可调** |
| `--sc-o` / `--sc-bl` | 1px / 1px | 同 | 暗面偏移 / 模糊，可调 0–12 / 0–24px |
| `--sc-ox` / `--sc-oy` | -1px / -1px | 同 | 光源方向派生（默认 BR），TL[1,1] TR[-1,1] BL[1,-1] BR[-1,-1] |
| `--sc-dk-a` | .18 | 同 | 暗面透明度 = 对比强度（可调 5%–60%） |
| `--sc-lt-a` | .95 | 同 | 亮面透明度 |
| `--sc-lt-bl` / `--sc-lt-in` | 4px / 3px | 同 | 亮面半径（外凸 / 内凹），**独立收小，不随 `--sc-bl` 联动** |
| `--sc-ang-out` / `--sc-ang-in` | 325deg / 145deg | 同 | 渐变角度随光源派生：TL[145,325] TR[225,45] BL[45,225] BR[325,145]；亮端朝向光源，凹陷反向 |
| `--sc-radius` | 12px | 同 | 按钮 / 输入框 / 卡片 / 表格行共用，可调 2–30px |
| `--sc-transition` | 260ms ease | 同 | box-shadow / background 统一过渡 |

### 2.2 表面渐变

| 表面 | 浅色 | 暗色 |
|---|---|---|
| 凸起 `--sc-g-out` | `linear-gradient(var(--sc-ang-out), 97%, 91%)` | 25% → 19% |
| 凹陷 `--sc-g-in` | `linear-gradient(var(--sc-ang-in), 90%, 95%)` | 15% → 20% |
| 持平 `--sc-g-flat` | 160deg, 95% → 93% | 23% → 20% |

### 2.3 阴影结构（双色双向柔影 + 雕刻边）

| Token | 结构 |
|---|---|
| 暗面 / 亮面色 | 浅 `hsl(222 18% 45% / var(--sc-dk-a))` / `hsl(0 0% 100% / var(--sc-lt-a))`；暗主题暗面改 `hsl(220 18% 3%)` |
| `--sc-sh-rest`（常规抬起） | 暗面 `(ox, oy, bl)` + 亮边 `(-.7ox, -.7oy, lt-bl)` + inset 1px 亮雕刻边 + inset 1px 暗雕刻边 |
| `--sc-sh-in`（按压） | **按压镜像**：内暗腔 `(-2ox, -2oy, bl+4px)` 落迎光侧 + 内亮缘 `(2ox, 2oy, lt-in)` 落背光侧 |
| `--sc-sh-sm` / `--sc-sh-sm-in` | 小尺度凸起 / 凹陷，同构缩小 |
| `--sc-sh-groove` | 沟槽：inset 0 3px 5px 暗 + inset 0 -2px lt-in 亮（垂直，不随方向） |
| `--sc-sh-panel` | 面板级：5/5/12 暗 + -4/-4/10 亮 + inset 1px 亮（panel / 调参台共用，暗色单独覆写） |
| `--sc-sh-raised-sm` | 小凸起条（badge / tag / 表格行）：`(3ox, 3oy, bl+4)` 暗 + `(-3ox, -3oy, lt-bl)` 亮 + 雕刻边 |
| `--sc-sh-head` | 表头持平条：`(2ox, 2oy, bl+2)` 暗 + `(-2ox, -2oy, lt-in)` 亮 |
| `--sc-sh-layer2` | 浮层：12/16/24 重暗面 + -7/-9/12 亮（Select 面板 / Tooltip / Dialog / Toast） |
| `--sc-sh-chip` | 小件对称影：四向等距 6px 淡影，不跟方向（Tag / 状态标签） |
| `--sc-sh-row` / `--sc-sh-row-in` | 行级浮雕：上下各 1px 等量暗影 / 上下各 2px 内凹，均**上下对称**（Table 行 / List 行） |
| `--sc-sh-bar` / `--sc-sh-bar-raised` | 通栏：上下各 2px/8px 暗影 + 上下雕刻边，**不跟方向**；raised 加倍（App Bar / Bottom Nav） |
| `--sc-sh-accent` | 语义色表面：暗面照旧，亮面收小并用 `--sc-lit-c` 同色系浅色 |
| **暗色按压专用色** | 内暗腔 `hsl(220 22% 2% / calc(dk-a + .38))`（加重），内亮环 `hsl(0 0% 100% / .10)`（削弱）——杜绝"发光圈"假按压 |

### 2.4 语义色与尺度

- 主色蓝：浅 `hsl(215 72% 55%)` / 暗 `hsl(215 75% 62%)`；主色文字 `hsl(215 60% 16%)`。
- success `hsl(152 38% 42%)` / warning `hsl(36 72% 48%)` / danger `hsl(350 58% 54%)`。
- 文字：浅 `hsl(220 22% 22%)` / 暗 `hsl(220 14% 92%)`；次要文字浅 46% / 暗 65%。
- 高度三档：lg 44 / md 36 / sm 28px；高度 < 30px 必须用 `-sm` / `-groove` 尺度。

### 2.5 交互定稿

1. **按下统一凹陷**：所有可点元素 `:active` 压进材质（含主色 / 语义色按钮——按下切回凹陷表面与常规文字色，不保留彩色浮起）；分段控制器、勾选、单选、滑块珠、开关珠、调参台滑杆珠全部适用；按压镜像随光源方向翻转。
2. **开关**：开启 = 蓝色软珠（默认态）；关闭 = 置灰软珠（浅 `hsl(hue sat 72%)` / 暗 40%），轨道保持沟槽。凹陷沟槽 + 凸起软珠结构不得更改。
3. **调参台**：嵌入组件页左侧吸顶侧栏（300px），默认展开；面板标题带圆形 ✕ 关闭按钮，页头带开合按钮，两处状态同步；参数 = 主题切换 + 光源方向（TL/TR/BL/BR）+ 4 滑杆（偏移 / 模糊 / 对比 / 圆角），实时联动全页 Token；底板颜色不开放调节。
4. **focus** 用 outline 焦点环，禁用 box-shadow；**disabled** 失去高度与阴影，不是调透明；**loading** 保持抬起 + 旋转。

### 2.6 响应式与布局守卫

- 组件网格断点按**主内容容器宽度**（CSS 容器查询 `container-name: board`）：≤920px 三列降两列、≤620px 降单列。
- 窗口 ≤1080px：调参台堆叠到顶部，控件 `repeat(auto-fit, minmax(220px, 1fr))` 自动分栏。
- 所有嵌套网格列轨道必须 `minmax(0, 1fr)`，grid/flex 子项必须 `min-width: 0`；输入占位与表格单元格溢出省略；按钮 / 分段文字禁止竖排（`white-space: nowrap`）。

## 3. 主题系统

- 仅两套主题 `light` / `dark`，`data-sc-theme` 可挂任意子树（局部反色必须可用）。**不做高对比模式，不预留槽位**。
- 暗色不是反色：明度基准 94% → 22%，渐变与按压色独立重定义（见 2.2 / 2.3）。
- 仅覆写单个 Token 时其余自动重算；派生变量与参数同层声明。

## 4. 组件清单（24，冻结）

### 4.1 保留清单与拟态约束

行为列：**纯 CSS** = 只靠原生元素 + 伪类即可完整工作；**微 JS** = 开合 / 切换 / aria / 节点插入由 `softclay.js` 承担（不引入时宿主可自行接任何框架，样式不受影响；Toast 的定时退场由 CSS 动画完成，不依赖 JS 计时）。

| # | 组件 | 拟态约束 | 行为 |
|---|---|---|---|
| 1 | Button 按钮 | 抬起渐变 + 柔影；按下压进材质，语义色按下也凹陷 | 纯 CSS（`<button>` / `<a>`） |
| 2 | Input 输入框 | 凹陷表面 + 内阴影 | 纯 CSS（`<input>`） |
| 3 | Textarea 多行输入 | 凹陷表面，同 Input 结构 | 纯 CSS（`<textarea>`） |
| 4 | Select 选择器 | 触发区凹陷，下拉面板抬升一级 + 重暗面 | 微 JS（开合 / 外点 / Esc / aria） |
| 5 | Checkbox 勾选 | 凹陷方格，勾选后内部压入方块 | 纯 CSS（原生 `:checked`） |
| 6 | Radio 单选 | 凹陷圆槽，选中凸起圆点 | 纯 CSS（原生 `:checked`） |
| 7 | Switch 开关 | 沟槽轨道 + 软珠；开蓝 / 关灰 | 纯 CSS（原生 checkbox + `role="switch"`） |
| 8 | Slider 滑块 | 沟槽 + 凸起珠，按下珠凹陷；填充比例由 `--sc-val` 驱动 | 纯 CSS 样式；`--sc-val` 由宿主或微 JS 写入 |
| 9 | Segmented 分段控制器 | 槽内凸块，按下凹陷 | 纯 CSS（radio 组） |
| 10 | Tabs 页签 | 页签凸起、内容区凹陷 | 微 JS（切换 / aria-selected / 方向键） |
| 11 | Card 卡片 | 整块抬起，拟态最适配件 | 纯 CSS |
| 12 | Tag 标签 | 小尺度凸起（raised-sm） | 纯 CSS |
| 13 | Avatar 头像 | 凸起圆珠 | 纯 CSS |
| 14 | Badge 徽标 | 附着式，不参与浮雕 | 纯 CSS |
| 15 | Progress 进度 | 沟槽 + 填充，禁渐变发光 | 纯 CSS（比例由 `--sc-val` 驱动） |
| 16 | Dialog 对话框 | 遮罩压暗（半透明底板色非纯黑）、主体抬升两级 | 微 JS（`<dialog>` showModal / 锁滚动 / Esc） |
| 17 | Tooltip 提示 | 抬升一级 + 重暗面 | 纯 CSS（`:hover` / `:focus-visible` 显隐）；aria 微 JS 可选 |
| 18 | Pagination 分页 | 页码小块，当前页抬起（`aria-current="page"`） | 纯 CSS |
| 19 | Divider 分割线 | 凹槽线，非 1px 实线 | 纯 CSS |
| 20 | Table 表格 | 行级浮雕（行高 44 / 行缝 8），表头抬升、选中行压入 + 左侧 3px 语义色竖条 | 纯 CSS |
| 21 | Toast 轻提示 | 抬升两级 + 重暗面；语义只改图标色，不铺彩色底；自动退场走 CSS 动画 | 微 JS（插入节点 / 关闭回收） |
| 22 | List 列表 | 行级浮雕（同 Table 行影，行高随内容），当前项压入 + 左侧 3px 语义色竖条 | 纯 CSS（`aria-current` 由宿主写） |
| 23 | App Bar 顶部栏 | 通栏对称影 + 上下雕刻边，不跟光源方向；`--raised` 切重一档 | 纯 CSS |
| 24 | Bottom Nav 底部导航 | 通栏对称影；选中项图标底托压入（< 30px 用 `-sm` 尺度） | 纯 CSS（`aria-current` 由宿主写） |

**v2.1 扩项说明**：21–24 是移动端语汇里拟态表达成立、且与现有材质规则不冲突的四项，按"跨端通用"筛选后加入。Bottom Sheet 需要遮罩与滚动锁定、Date Time Picker 需要月切换逻辑，均超出"微 JS 只补开合/切换/显隐"的边界，仍留在舍弃侧；Cover / Interaction / Real device 是演示分类概念，不是组件。

### 4.2 舍弃清单（14，不做降级版，从清单消失）

Tree / Calendar / DatePicker / Cascader / Transfer / Upload / Carousel / Timeline / Menu / Steps / Rate / ColorPicker / Skeleton / Collapse。

舍弃理由统一：拟态表达不佳或结构复杂度与小而精定位冲突（ADR-0009）。v1.0 中的 Surface / Form / ConfigProvider / Icon 包 / Layout 系等 Vue 专属或非视觉件一并作废；Surface 的材质能力由 Token + `sc-card` / 面板类承担，图标以 Lucide 内联 SVG 作文档示例素材（ADR-0003 注记），不出图标包。

## 5. 命名与使用规范（CSS 框架 API）

- **类名**：`sc-` 前缀 BEM——块 `sc-button`、元素 `sc-button__spinner`、修饰 `sc-button--accent`；尺寸修饰 `--sm` / `--lg`（md 为默认无修饰）；语义修饰 `--accent` / `--success` / `--warning` / `--danger`；受控状态修饰 `--open` / `--active`（与 aria 同步，由微 JS 或宿主维护）。
- **变量**：全部 `--sc-*`；物理量是唯一可调层，派生变量组件不得改写。
- **三层覆写**：L1 改 Token（任意容器上写物理量，全子树重算）→ L2 实例 inline style 变量 → L3 part 类选择器改结构。每个块与 part 都暴露稳定类名。
- **状态优先伪类**：`:hover` / `:active` / `:focus-visible` / `:checked` / `:disabled` 能表达的不用类；JS 只管伪类表达不了的开合与切换。
- **密度**：`--compact` 只压内边距，不减浮雕层数。
- **禁止**：带视觉输出的第三方 UI 库；组件样式内写死色值 / 手写阴影（stylelint 守卫）；运行时依赖——`softclay.css` 零依赖，`softclay.js` 零依赖（v1.0 的工具库豁免机制随 ADR-0006 废止）。

## 6. 状态与密集区规则

- 状态表：default 抬起渐变 + 柔影 / hover 抬升 1px 不变色 / pressed 按压镜像凹陷 / focus outline 环 / disabled 持平无阴影 / loading 抬起 + 旋转 / error 只换语义色。
- 层级：0 持平 / 1 可交互 / 2 浮层，禁止跨级混用；浮层靠更大偏移 + 更重暗面，禁纯黑投影。
- 密集区仅 Table：行级浮雕，行高 44px 禁压缩、行缝 ≥ 8px 且缝即分割线；行内控件抬升比所在行低 1 级；不提供关闭浮雕开关（ADR-0001）。不做虚拟滚动（舍弃项已移除，Table 定位为展示级密度）。
- 无缝融合：border 0、无 blur < 4px 的 1px 边缘阴影（雕刻边除外）、同 hue/sat、渐变定形、260ms ease 过渡。

## 7. 交付验收（先视觉，后可用性）

无硬期限，以两波验收通过为闸门；里程碑不写日期。

### 7.1 第一波：视觉惊艳（先做先验）

| 编号 | 项 | 判定 |
|---|---|---|
| V-1 | 画布一致 | 24 组件渲染与画布基线像素差 ≤ 1px（已定稿件照抄 computed style） |
| V-2 | 参数联动 | 调参台改任一 Token 全库同步；硬编码阴影 0 处 |
| V-3 | 按压统一 | 所有可点元素 `:active` 均为凹陷，暗色无"发光圈"，镜像随光源翻转 |
| V-4 | 无缝融合 | 无轮廓线、凸凹过渡无硬折点、行缝均匀 |
| V-5 | 局部主题 | 浅色页内嵌暗色卡片，文字可读、层级正确 |
| V-6 | 尺度正确 | 小尺寸元素（< 30px）无糊影 |
| V-7 | 响应式 | 1440 / 1200 / 1024 / 700px 四档无竖排、无挤压、无溢出 |
| V-8 | 门面完整 | 调参台画布单页展示全部 24 组件，浅 / 暗 / 四向光源 / 全参数区间无破相 |

### 7.2 第二波：可用性硬指标（视觉通过后补齐）

| 编号 | 项 | 判定 |
|---|---|---|
| U-1 | 对比度 | 对比强度 5%–60% 全区间可用，正文对比 ≥ 4.5:1 |
| U-2 | 键盘可用 | Tab 遍历全部交互组件，焦点可见；Select / Tabs / Dialog 键盘操作完整（微 JS） |
| U-3 | 无障碍 | axe-core 零 serious；aria 状态与视觉同步 |
| U-4 | 体积 | `softclay.css` 全量 ≤ 15KB gzip；`softclay.js` ≤ 3KB gzip |
| U-5 | 按需拆分 | 可选按组件拆分产物；tokens + 单组件 css 增量 ≤ 3KB gzip |
| U-6 | 无 JS 可用 | 不引 `softclay.js` 时纯 CSS 组件（§4.1 行为列）全部正常工作 |
| U-7 | 文档完备 | 每组件文档四段：标记结构示例 / 状态全集 / 类名与变量表 / 键盘操作 |
| U-8 | 自定义度 | 任取 5 组件仅靠 Token / part 覆写换品牌视觉 |

## 8. 质量门禁

- stylelint 守卫：硬编码色值 / 手写阴影 / border>0 / blur<4px 硬边 / 小尺度用常规阴影，全部报错。
- 体积守卫：size-limit（U-4 / U-5 预算）。
- 视觉回归：Playwright 截图 + pixelmatch，浅 / 暗两主题 × 关键组件 × 四档宽度，像素差 ≤ 1%。
- 无障碍与行为：axe-core + Playwright 键盘用例（覆盖微 JS 三件与纯 CSS 状态件）。
- 门禁本地脚本化（无远程 CI，单人项目）。

## 9. 风险与依赖

| 风险 | 缓解 |
|---|---|
| 拟态对比度不足 | 对比强度可调 + 暗色兜底；U-1 全区间验收 |
| 细长控件糊成管 | 强制 `-sm` / `-groove` 尺度 + stylelint 守卫 |
| 纯 CSS 表达不了开合 | 微 JS 只补 Select / Tabs / Dialog 三件；其余原生元素 + 伪类兜底（U-6） |
| 画布 → 框架迁移走样 | V-1 像素对照（computed style + 截图 diff ≤ 1px） |
| 行级浮雕密度代价 | 已接受（ADR-0001），列宽压缩换密度 |
| 单文件体积超预算 | tokens 与组件 css 分账统计，size-limit 门禁 |

## 10. 参考与归档

- 定稿画布：`softclay-canvas.html`（线上 https://4mjwjcbhzz4rr.doubao.link/app/app_17k8bj9jzg0）
- 演进记录：`docs/SoftClay-需求规格说明书.md`
- 决策：`docs/adr/0009`（转向）及有效历史 ADR；词汇表：根 `GLOSSARY.md`
- 归档：`docs/archive/SoftClay-需求说明文档-v1.0-vue70.md`、`docs/archive/SoftClay-概要设计文档-v1.0-vue70.md`（Vue3 + 70 组件方案，仅历史保留）
- 工程约定：`AGENTS.md` + `docs/agents/`
#（注：内容由AI生成）