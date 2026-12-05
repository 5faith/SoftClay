# AGENTS.md — SoftClay 工程约定

给在本仓库改代码的编码代理。读完这一页就能开工；需要细节时按指针去读源文档，不要在仓库里猜。

## 1. 这是什么

SoftClay 是一个**拟态（neumorphism）组件库作品**，不是业务项目。

- 交付物是 `assets/softclay.css`：纯 CSS、零依赖、框架无关（原生 HTML / Vue / React 都能用）。
- `assets/softclay.js` 是**可选**行为层（零依赖），只补 CSS 表达不了的开合与切换。
- 首版不发布 npm，没有构建步骤，没有包管理器。改完直接刷新浏览器看效果。
- 唯一开发依据是 `docs/SoftClay-需求说明文档.md`。它与任何其他文档冲突时，以它为准。

## 2. 目录与职责

| 路径 | 职责 | 谁在用 |
|---|---|---|
| `assets/softclay.css` | **库本体**：token + 材质 + 24 个组件 | 使用者引入这一份 |
| `assets/softclay.js` | 可选行为层：Select 开合、Tabs 切换、Dialog 显隐、`--sc-val` 写入 | 使用者可选引入 |
| `index.html` | 官网单页，三视图切换（首页 / 组件总览 / 调参台） | 作品门面 |
| `assets/site.css`、`assets/site.js` | 官网外壳样式与交互，**只服务官网** | 仅 `index.html` |
| `spec.html` | 规格拆解文档（Token 矩阵、24 张规格卡、验收与门禁） | 仅此页面，只引 `assets/doc.css` |
| `assets/doc.css` | 规格文档皮肤 | 仅 `spec.html` |
| `docs/SoftClay-需求说明文档.md` | 需求基线，含定稿 Token 表与验收标准 | 开发前必读 |
| `GLOSSARY.md` | 领域词汇表：命名领域概念必须用表内用词 | 写文档、命名、评审时查用 |

两条分工铁律：

1. `softclay.css` 里**只放**会被使用者用到的样式。官网排版、演示区、调参台外壳一律写进 `site.css`。
2. `spec.html` 不引 `softclay.css`，它用 `doc.css` 自绘规格卡。改组件视觉时同步检查规格卡里的数值描述是否还对得上。

## 3. 开工前必读

按任务选读，不要整份通读：

- 写文档、命名、评审时 → 查 `GLOSSARY.md`，领域用词以它为准，别用同义说法。
- 改任何视觉或 Token → 读需求文档 **第 2 章「定稿基线」**。这一章是从已验收画布照抄的，**不得再调**；你的实现要向它对齐，而不是让它向你对齐。
- 改组件 API、类名、状态 → 读 **第 5 章「命名与使用规范」**、**第 6 章「状态与密集区规则」**。
- 要加/删组件 → 先读 **第 4 章「组件清单」**，并按第 5 节的门槛处理。
- 改验收口径 → 读 **第 7 章**，V-* 是视觉线，U-* 是可用性线，两条线都要过。

## 4. 硬约束

违反任一条等于返工，不需要讨论。

**Token 是唯一可调层。** 组件样式里出现字面色值（`#fff`、`hsl(...)`）、手写 `box-shadow`、`border: 1px solid` 都是错的——全部改成引用 token 或 `--sc-sh-*`。改一个 token，全库同步；这是本项目的核心卖点，也是 V-2 的判定口径。

**派生变量只在 token 层声明。** `--sc-ox` / `--sc-oy` / `--sc-ang-out` / `--sc-ang-in` 由 `data-sc-dir` 派生，`--sc-sh-*` 由物理量算出。组件层只消费，不改写。

**组件清单冻结 24 个**（Button / Input / Textarea / Select / Checkbox / Radio / Switch / Slider / Segmented / Tabs / Card / Tag / Avatar / Badge / Progress / Dialog / Tooltip / Pagination / Divider / Table / Toast / List / App Bar / Bottom Nav）。扩项前先改需求文档第 4 章并说明理由；舍弃清单里的 14 个（Tree / Calendar / DatePicker / Cascader / Transfer / Upload / Carousel / Timeline / Menu / Steps / Rate / ColorPicker / Skeleton / Collapse）不做降级版。

**按下统一凹陷。** 所有可点元素 `:active` 压进材质，语义色按钮按下也切回凹陷表面与常规文字色，不保留彩色浮起。按压镜像随光源方向翻转（`--sc-sh-in`），暗色下用 `--sc-in-dk-c` / `--sc-in-lt-c`，绝不出现发光圈。

**小尺度用对称阴影。** 高度 < 30px 的元素只用 `--sc-sh-sm` / `--sc-sh-sm-in` / `--sc-sh-groove` / `--sc-sh-chip`，它们不带方向偏移。带方向偏移的阴影只给 ≥ 30px 的元素，否则白面会被推到一角、糊成管。

**层级不跨级。** 0 持平 / 1 可交互 / 2 浮层。浮层靠更大偏移 + 更重暗面（`--sc-sh-layer2`），不用纯黑投影。

**布局守卫。** 嵌套网格列轨道写 `minmax(0, 1fr)`，grid/flex 子项写 `min-width: 0`；组件网格断点走容器查询（`container-name: board`，920 / 620），不按视口；按钮与分段文字 `white-space: nowrap`，禁止竖排。

**主题只有 light / dark 两套。** 暗色不是反色：明度基准 94% → 22%，渐变与按压色独立重定义。`data-sc-theme` 必须能挂任意子树做局部反色。不做高对比模式，也不预留槽位。

**零依赖。** 不引入第三方 UI 库、不引入运行时工具库、不引入字体 CDN。图标用内联 SVG（Lucide 线条风格，`stroke-width: 2`，圆头圆角）。

## 5. 常见改动的落点

| 你想做的事 | 改这里 | 注意 |
|---|---|---|
| 调整某组件的视觉 | `assets/softclay.css` 对应 `/* ---- 组件名 ---- */` 段 | 只动消费端；若发现要改数值，先确认 token 是否该改 |
| 新增一个组件变体（如按钮新语义色） | 同段内加 `--sc-*` 修饰类 + 语义色 token | 不新增组件编号，不改 24 项清单 |
| 加/删一个组件 | 需求文档第 4 章 → `softclay.css` → `index.html` 的 `COMPONENTS` 数组（`assets/site.js`）→ `spec.html` 规格卡 | 四处都改完才算完成；`COMPONENTS` 数组驱动官网展示，漏改会缺卡片 |
| 调 Token 默认值 | `:root` 与 `[data-sc-theme="dark"]` | 定稿基线里"固定不可调"的项（`--sc-base-l`）不改 |
| 改官网首页文案或布局 | `index.html` + `assets/site.css` | 不碰 `softclay.css` |
| 改规格文档 | `spec.html` + `assets/doc.css` | 数值必须与 `softclay.css` 实际值一致 |
| 改行为层逻辑 | `assets/softclay.js` | 事件委托挂在 `document` 上，动态插入的组件自动生效，不加 `init()` |

## 6. 验证

没有构建脚本，也没有 CI。改完按下面顺序自查：

1. 浏览器打开 `index.html`，切三个视图各看一遍：组件总览里每个受影响组件、调参台拖动四个滑杆、切浅/暗与四个光源方向。
2. 打开 `spec.html`，确认规格卡里的数值与代码一致。
3. 局部反色：在浅色页里给某个容器加 `data-sc-theme="dark"`，文字与层级仍要正确。
4. 窄屏：窗口拖到 1440 / 1200 / 1024 / 700px 四档，检查无竖排、无挤压、无横向滚动。
5. `node --check assets/softclay.js assets/site.js`（本机有 node 时）。

需求文档第 8 章列了 stylelint / size-limit / Playwright 视觉回归 / axe-core 四道门禁，**这些配置目前尚未落到仓库里**。不要假装它们存在，也不要写一份"应该能跑"的脚本；需要门禁时，先确认再落地，并在交付说明里讲清楚。

## 7. 不碰的东西

- `.file-versions/`、`.od-frames/`、`.od-skills/`：编辑器生成的版本快照与预览框架，不属于项目内容，不手改、不提交（已在 `.gitignore`）。
- `index.html.artifact.json`、`spec.html.artifact.json`：编辑器产物元数据，由工具维护。
- 需求文档第 2 章的定稿数值：它是验收基准，改动等于改验收线。

## 8. 提交

仓库现有提交信息风格是 `vX.Y.Z版本`（如 `v0.1.0版本`），沿用即可。一次提交只做一件事：改库、改官网、改规格文档分开提交，方便回滚。
