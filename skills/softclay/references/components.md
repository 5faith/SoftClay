# SoftClay 组件标记参考

按 `assets/softclay.css` 与 `assets/site.js` 的 `COMPONENTS` 数组整理，供写页面前照抄。样式细节以 CSS 实际定义为准。

状态优先用原生伪类与 aria：`:hover` `:active` `:focus-visible` `:checked` `:disabled`；开合/切换由 `data-sc-*` + `softclay.js` 负责。

## 01 Button

```html
<button class="sc-button" type="button">默认</button>
<button class="sc-button sc-button--accent" type="button">主操作</button>
<button class="sc-button sc-button--success" type="button">成功</button>
<button class="sc-button sc-button--warning" type="button">警告</button>
<button class="sc-button sc-button--danger" type="button">删除</button>
<button class="sc-button sc-button--lg" type="button">大号</button>
<button class="sc-button sc-button--sm" type="button">小尺寸</button>
<button class="sc-button sc-button--block" type="button">通宽</button>
<button class="sc-button" type="button" disabled>禁用</button>
<button class="sc-button is-loading" type="button">
  <span class="sc-button__spinner"></span>保存中
</button>
<button class="sc-button is-pressed" type="button">按下态</button>
```

`<a class="sc-button">` 也可用。尺寸 44 / 36 / 28；语义色按下回到凹陷表面与常规文字色。

## 02 Input

```html
<label class="sc-field">
  <span class="sc-field__label">邮箱</span>
  <input class="sc-input" type="email" placeholder="you@example.com">
  <span class="sc-field__hint">用于接收构建通知</span>
</label>

<label class="sc-field">
  <span class="sc-field__label">文件名</span>
  <input class="sc-input sc-input--invalid" type="text" value="softclay.css">
  <span class="sc-field__hint sc-field__hint--error">该文件名已存在</span>
</label>
```

## 03 Textarea

```html
<textarea class="sc-textarea" rows="4" placeholder="写点什么…"></textarea>
<textarea class="sc-textarea sc-textarea--no-resize" rows="4"></textarea>
```

默认只允许纵向 resize。

## 04 Select（微 JS）

```html
<div class="sc-select" data-sc-select>
  <button class="sc-select__trigger" type="button"
          aria-haspopup="listbox" aria-expanded="false">
    <span class="sc-select__value">拟态 · 浅色</span>
    <svg class="sc-icon sc-select__caret" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9l6 6 6-6"/>
    </svg>
  </button>
  <ul class="sc-select__panel" role="listbox" hidden>
    <li class="sc-select__option" role="option" aria-selected="true" tabindex="-1">拟态 · 浅色</li>
    <li class="sc-select__option" role="option" aria-selected="false" tabindex="-1">拟态 · 暗色</li>
  </ul>
</div>
```

必须保留 `data-sc-select`、trigger 的 `aria-expanded`、panel 的 `hidden`、option 的 `role="option"`。JS 写 `--open` 类并维护 `aria-selected`。

## 05 Checkbox

```html
<label class="sc-check">
  <input type="checkbox" checked>
  <span class="sc-check__box"></span>
  <span class="sc-check__text">记住光源方向</span>
</label>

<label class="sc-check">
  <input type="checkbox" data-indeterminate>
  <span class="sc-check__box"></span>
  <span class="sc-check__text">部分选中</span>
</label>
```

原 input 透明覆盖在方格上；半选由 `data-indeterminate` 让 JS 设 `input.indeterminate`。

## 06 Radio

```html
<div class="sc-radio-group">
  <label class="sc-radio">
    <input type="radio" name="plan" checked>
    <span class="sc-radio__dot"></span>
    <span class="sc-check__text">标准版</span>
  </label>
  <label class="sc-radio">
    <input type="radio" name="plan">
    <span class="sc-radio__dot"></span>
    <span class="sc-check__text">专业版</span>
  </label>
</div>
```

横排用 `sc-radio-group sc-radio-group--inline`。圆槽直径 22 是硬值。

## 07 Switch

```html
<label class="sc-switch">
  <input type="checkbox" role="switch" checked aria-label="开关">
  <span class="sc-switch__track"><span class="sc-switch__thumb"></span></span>
</label>

<label class="sc-switch sc-switch--sm">
  <input type="checkbox" role="switch" aria-label="小尺寸开关">
  <span class="sc-switch__track"><span class="sc-switch__thumb"></span></span>
</label>
```

轨道永远是沟槽（凹陷），凹陷的是珠。

## 08 Slider

```html
<div class="sc-slider" style="--sc-val: 62">
  <span class="sc-slider__track"><span class="sc-slider__fill"></span></span>
  <input type="range" min="0" max="100" value="62" aria-label="音量">
</div>
```

`--sc-val` 取 0–100，CSS 只消费不计算；`softclay.js` 在 `input` 事件里自动同步，静态渲染时手动写。

## 09 Segmented

```html
<div class="sc-segmented">
  <label><input type="radio" name="range" checked><span class="sc-segmented__item">日</span></label>
  <label><input type="radio" name="range"><span class="sc-segmented__item">周</span></label>
  <label><input type="radio" name="range"><span class="sc-segmented__item">月</span></label>
</div>
```

通宽用 `sc-segmented--block`。段内文字禁止竖排。

## 10 Tabs（微 JS）

```html
<div class="sc-tabs" data-sc-tabs>
  <div class="sc-tabs__list" role="tablist" aria-label="示例">
    <button class="sc-tabs__tab" type="button" role="tab"
            aria-selected="true" aria-controls="p1" id="t1">概览</button>
    <button class="sc-tabs__tab" type="button" role="tab"
            aria-selected="false" aria-controls="p2" id="t2" tabindex="-1">材质</button>
  </div>
  <div class="sc-tabs__panel" role="tabpanel" id="p1" aria-labelledby="t1">页签抬起，内容区凹陷。</div>
  <div class="sc-tabs__panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>按压镜像随光源翻转。</div>
</div>
```

`aria-controls` / id 必须成对；未选中页签 `tabindex="-1"`、面板 `hidden`。方向键 / Home / End 由 JS 处理。

## 11 Card

```html
<div class="sc-card">
  <div class="sc-card__head">
    <h3 class="sc-card__title">整块抬起</h3>
    <span class="sc-card__meta">层级 1</span>
  </div>
  <div class="sc-card__body">拟态最适配件。卡片内不再套卡片，分组用 Divider。</div>
</div>
```

可点卡片加 `sc-card--link`；持平卡片加 `--flat`。禁止卡片套卡片。

## 12 Tag

```html
<span class="sc-tag">设计</span>
<span class="sc-tag sc-tag--accent">新增</span>
<span class="sc-tag sc-tag--outline">Beta</span>
<span class="sc-tag sc-tag--lg">大号标签</span>
<button class="sc-tag" type="button">可移除 <span class="sc-tag__x" aria-hidden="true">×</span></button>
```

24px 属小尺度，固定用 `--sc-sh-raised-sm`，不要换成常规阴影。

## 13 Avatar

```html
<span class="sc-avatar"><span class="sc-avatar__initial">林</span></span>
<span class="sc-avatar sc-avatar--lg">
  <span class="sc-avatar__initial">陈</span>
  <span class="sc-avatar__status" aria-label="在线"></span>
</span>
<span class="sc-avatar"><img src="avatar.jpg" alt="陈"></span>
```

浮雕在容器上，不在图片上；状态点不参与浮雕。

## 14 Badge

```html
<span class="sc-badge-host">
  <button class="sc-button sc-button--sm" type="button">消息</button>
  <span class="sc-badge sc-badge--accent">12</span>
</span>

<span class="sc-badge-host">
  <span class="sc-avatar"><span class="sc-avatar__initial">周</span></span>
  <span class="sc-badge sc-badge--dot" aria-label="在线"></span>
</span>
```

全库唯一无浮雕件，必须由 `sc-badge-host` 定位。

## 15 Progress

```html
<div class="sc-progress" style="--sc-val: 46" role="progressbar"
     aria-valuenow="46" aria-valuemin="0" aria-valuemax="100">
  <span class="sc-progress__fill"></span>
</div>

<div class="sc-progress sc-progress--success" style="--sc-val: 78" role="progressbar"
     aria-valuenow="78" aria-valuemin="0" aria-valuemax="100">
  <span class="sc-progress__fill"></span>
</div>
```

不确定进度用 `sc-progress--indeterminate`。禁止发光型阴影。

## 16 Dialog（微 JS）

```html
<button class="sc-button" type="button" data-open-dialog="dlgDelete">打开对话框</button>

<dialog class="sc-dialog" id="dlgDelete">
  <div class="sc-dialog__inner">
    <h2 class="sc-dialog__title">确认删除</h2>
    <p class="sc-dialog__body">删除后不可恢复。</p>
  </div>
  <div class="sc-dialog__actions">
    <button class="sc-button sc-button--sm" type="button" data-close-dialog>取消</button>
    <button class="sc-button sc-button--sm sc-button--danger" type="button" data-close-dialog>删除</button>
  </div>
</dialog>
```

必须用原生 `<dialog>`；JS 调 `showModal()`、锁滚动、Esc 关闭并把焦点还给触发者。遮罩用 `::backdrop` 的半透明底板色。

## 17 Tooltip

```html
<span class="sc-tip-host">
  <button class="sc-button sc-button--sm" type="button" aria-describedby="tip1">复制</button>
  <span class="sc-tip" id="tip1" role="tooltip">复制到剪贴板</span>
</span>

<span class="sc-tip-host">
  <button class="sc-button sc-button--sm" type="button" aria-describedby="tip2">向下</button>
  <span class="sc-tip sc-tip--bottom" id="tip2" role="tooltip">方向可切换</span>
</span>
```

`:hover` / `:focus-within` 显隐，浮层不吃指针事件。无 JS 也可用。

## 18 Pagination

```html
<nav class="sc-pagination" aria-label="分页">
  <button class="sc-pagination__item" type="button" disabled aria-label="上一页">‹</button>
  <button class="sc-pagination__item" type="button">1</button>
  <button class="sc-pagination__item" type="button" aria-current="page">2</button>
  <button class="sc-pagination__item" type="button">3</button>
  <span class="sc-pagination__gap">…</span>
  <button class="sc-pagination__item" type="button">12</button>
  <button class="sc-pagination__item" type="button" aria-label="下一页">›</button>
</nav>
```

当前页只抬升一级，不填主色。

## 19 Divider

```html
<hr class="sc-divider">
<hr class="sc-divider sc-divider--inset">
<span class="sc-divider--v"></span>
```

1px 暗线 + 1px 亮线，不用 border；表格行缝即分割线，不叠用。

## 20 Table

```html
<div class="sc-table sc-table--interactive" role="table" aria-label="组件状态">
  <div class="sc-table__head" role="row">
    <span role="columnheader">组件</span>
    <span role="columnheader">状态</span>
    <span role="columnheader">更新</span>
  </div>
  <div class="sc-table__row" role="row">
    <span role="cell">Button</span>
    <span role="cell" class="sc-table__cell--chip"><span class="sc-tag">已定稿</span></span>
    <span role="cell">12-04</span>
  </div>
  <div class="sc-table__row" role="row" aria-selected="true">
    <span role="cell">Table</span>
    <span role="cell" class="sc-table__cell--chip"><span class="sc-tag sc-tag--outline">进行中</span></span>
    <span role="cell">12-05</span>
  </div>
</div>
```

行高 44 禁压缩，行缝 8 且缝即分割线；选中行 `aria-selected="true"` 切凹陷 + 左侧 3px 竖条；行内控件比所在行低 1 级。

## 21 Toast（微 JS）

触发式：

```html
<button class="sc-button sc-button--sm" type="button"
        data-sc-toast="参数已写入 localStorage"
        data-sc-toast-title="已保存"
        data-sc-toast-type="success">保存</button>

<button class="sc-button sc-button--sm" type="button"
        data-sc-toast="该文件名已存在"
        data-sc-toast-title="保存失败"
        data-sc-toast-type="danger"
        data-sc-toast-position="top"
        data-sc-toast-sticky>置顶常驻</button>
```

静态结构：

```html
<div class="sc-toast-region" role="status" aria-live="polite">
  <div class="sc-toast sc-toast--success sc-toast--auto">
    <span class="sc-toast__icon" aria-hidden="true">✓</span>
    <div class="sc-toast__body">
      <span class="sc-toast__title">已保存</span>
      <span class="sc-toast__text">参数已写入。</span>
    </div>
    <button class="sc-toast__close" type="button" aria-label="关闭提示">×</button>
  </div>
</div>
```

JS 调用：

```js
SoftClay.toast({ title: '已保存', text: '参数已写入。', type: 'success' });
SoftClay.toast({ text: '常驻提示', duration: 0 });
```

语义色只染图标，不铺彩色底；自动退场是 CSS 动画。

## 22 List

```html
<ul class="sc-list sc-list--interactive">
  <li class="sc-list__item">
    <span class="sc-list__icon">▤</span>
    <span class="sc-list__main">
      <span class="sc-list__title">材质基线</span>
      <span class="sc-list__desc">Token 层定稿，组件层只消费不覆盖。</span>
    </span>
    <span class="sc-list__meta">12-04</span>
  </li>
  <li class="sc-list__item" aria-current="true">
    <span class="sc-list__icon">◈</span>
    <span class="sc-list__main">
      <span class="sc-list__title">规格拆解</span>
      <span class="sc-list__desc">24 张规格卡与验收编号一一对应。</span>
    </span>
    <span class="sc-list__meta">12-05</span>
  </li>
</ul>
```

与表格共用行影；当前项用 `aria-current`，不新增状态类。

## 23 App Bar

```html
<header class="sc-appbar sc-appbar--sticky">
  <div class="sc-appbar__lead">
    <button class="sc-appbar__icon" type="button" aria-label="返回">‹</button>
  </div>
  <div class="sc-appbar__heading">
    <h1 class="sc-appbar__title">标题</h1>
    <span class="sc-appbar__sub">副标题</span>
  </div>
  <div class="sc-appbar__actions">
    <button class="sc-appbar__icon" type="button" aria-label="更多">⋯</button>
  </div>
</header>
```

通栏用对称影 `--sc-sh-bar`，不跟光源方向；`--raised` 加重一档；56 是容器高度，不进 44/36/28 三档。

## 24 Bottom Nav

```html
<nav class="sc-bnav sc-bnav--fixed">
  <button class="sc-bnav__item" type="button" aria-current="page">
    <span class="sc-bnav__icon">▤</span>
    <span class="sc-bnav__label">组件</span>
  </button>
  <button class="sc-bnav__item" type="button">
    <span class="sc-bnav__icon">◐</span>
    <span class="sc-bnav__label">调参</span>
  </button>
  <button class="sc-bnav__item" type="button" disabled>
    <span class="sc-bnav__icon">◌</span>
    <span class="sc-bnav__label">更多</span>
  </button>
</nav>
```

默认在文档流里，`--fixed` 才贴底并让出安全区；选中项靠 `aria-current="page"`，图标底托 28px 用 `-sm` 尺度。
