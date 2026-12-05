# SoftClay · 拟态组件库 v2.0

纯 CSS 拟态组件库（零依赖）。20 个组件、双主题、四向光源，全部材质由 token 推导。

## 目录

```
index.html          官网（首页 / 组件总览 / 调参台，三视图单页切换）
spec.html           规格拆解文档（Token 矩阵、20 张组件规格卡、验收与门禁）
assets/
  softclay.css      组件库本体 —— 引入这一份即可使用
  softclay.js       可选行为层（Select / Tabs / Dialog），约 3KB gzip
  site.css          官网外壳样式（仅官网使用，用库时不需要）
  site.js           官网交互（仅官网使用，用库时不需要）
  doc.css           规格文档样式（仅文档使用）
docs/
  SoftClay-需求说明文档.md   需求基线，一切实现的依据
```

## 引入

```html
<link rel="stylesheet" href="assets/softclay.css">
<script src="assets/softclay.js"></script> <!-- 可选 -->

<html data-sc-theme="light" data-sc-dir="br">
```

- `data-sc-theme`：`light` / `dark`，可挂任意子树做局部反色
- `data-sc-dir`：`tl` / `tr` / `bl` / `br`，光源方向，按压镜像随之翻转

## 组件

Button · Input · Textarea · Select · Checkbox · Radio · Switch · Slider · Segmented ·
Tabs · Card · Tag · Avatar · Badge · Progress · Dialog · Tooltip · Pagination · Divider · Table

## 三条约定

1. **组件层不写死色值与阴影**，全部引用 token；改 token 全库同步。
2. **按压统一为凹陷**，镜像随光源方向翻转，暗色下不出现发光圈。
3. **小件用对称轮廓**：24px 以下的元素不用带方向偏移的阴影，否则白面会被推到一角。

## 验证过的状态

- `index.html` 与 `spec.html` 引用的 4 个资源全部存在，无死链
- 两个页面的标签闭合平衡（div / section / table 均成对）
- `softclay.js` 与 `site.js` 语法检查通过

`.file-versions/`、`.od-frames/`、`.od-skills/` 是编辑器自动生成的版本快照与预览框架，不属于项目内容，可随时删除，不影响运行。
