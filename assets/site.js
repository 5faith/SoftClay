/* ==========================================================================
   SoftClay 官网 — 视图切换 / 组件展示 / 调参台 / 微交互
   零依赖，事件委托
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;

  /* ------------------------------------------------------------------ *
   * 1. 组件数据
   * ------------------------------------------------------------------ */

  var COMPONENTS = [
    {
      id: 'button', no: '01', name: 'Button', en: '按钮', cat: 'action',
      tags: ['纯 CSS', '44 / 36 / 28'],
      stage:
        '<button class="sc-button" type="button">默认</button>' +
        '<button class="sc-button sc-button--accent" type="button">主操作</button>' +
        '<button class="sc-button sc-button--danger" type="button">删除</button>' +
        '<button class="sc-button sc-button--sm" type="button">小尺寸</button>' +
        '<button class="sc-button" type="button" disabled>禁用</button>' +
        '<button class="sc-button is-loading" type="button"><span class="sc-button__spinner"></span>保存中</button>' +
        '<button class="sc-button is-pressed" type="button">按下态</button>',
      states: 'default · hover 抬升 1px · pressed 凹陷 · focus 焦点环 · disabled 无阴影 · loading 抬起旋转',
      classes: ['sc-button', '--lg', '--sm', '--block', '--accent', '--success', '--warning', '--danger', 'is-pressed', 'is-loading', '__spinner'],
      note: '按下时切回凹陷表面；语义色按钮按下不保留彩色浮雕，文字回到常规色。',
      code:
        '<button class="sc-button sc-button--accent">保存</button>\n' +
        '<button class="sc-button sc-button--lg">大号</button>\n' +
        '<button class="sc-button" disabled>禁用</button>'
    },
    {
      id: 'input', no: '02', name: 'Input', en: '输入框', cat: 'input',
      tags: ['纯 CSS', '36'],
      stage:
        '<label class="sc-field" style="width:100%;max-width:260px">' +
        '<span class="sc-field__label">邮箱</span>' +
        '<input class="sc-input" type="email" placeholder="you@example.com">' +
        '<span class="sc-field__hint">用于接收构建通知</span></label>' +
        '<label class="sc-field" style="width:100%;max-width:260px">' +
        '<span class="sc-field__label">已填</span>' +
        '<input class="sc-input" type="text" value="softclay.css">' +
        '<span class="sc-field__hint sc-field__hint--error">该文件名已存在</span></label>' +
        '<label class="sc-field" style="width:100%;max-width:260px">' +
        '<span class="sc-field__label">禁用</span>' +
        '<input class="sc-input" type="text" value="不可编辑" disabled></label>',
      states: 'default 沟槽 · hover 加深 · focus 焦点环 · disabled 持平 · error 语义色',
      classes: ['sc-input', '--invalid', 'sc-field', '__label', '__hint', '__hint--error'],
      note: '占位文字单行省略；focus 时只加 outline，不叠第二层凹陷浮雕。',
      code:
        '<label class="sc-field">\n' +
        '  <span class="sc-field__label">邮箱</span>\n' +
        '  <input class="sc-input" type="email" placeholder="you@example.com">\n' +
        '  <span class="sc-field__hint">用于接收通知</span>\n' +
        '</label>'
    },
    {
      id: 'textarea', no: '03', name: 'Textarea', en: '多行输入', cat: 'input',
      tags: ['纯 CSS', 'auto'],
      stage:
        '<textarea class="sc-textarea" rows="3" placeholder="写点什么…" style="max-width:320px">凹陷表面，同 Input 结构，只增加纵向尺寸与内边距。</textarea>',
      states: 'default · focus · disabled（同 Input，不新增状态）',
      classes: ['sc-textarea', '--no-resize'],
      note: 'resize 默认只允许纵向，避免拖拽后撑破网格列宽。',
      code:
        '<textarea class="sc-textarea" rows="4" placeholder="写点什么…"></textarea>'
    },
    {
      id: 'select', no: '04', name: 'Select', en: '选择器', cat: 'input',
      tags: ['微 JS', '层级 2'],
      stage:
        '<div class="sc-select" data-sc-select style="width:100%;max-width:260px">' +
        '<button class="sc-select__trigger" type="button" aria-haspopup="listbox" aria-expanded="false">' +
        '<span class="sc-select__value">拟态 · 浅色</span>' +
        '<svg class="sc-icon sc-select__caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
        '<ul class="sc-select__panel" role="listbox" hidden>' +
        '<li class="sc-select__option" role="option" aria-selected="true" tabindex="-1">拟态 · 浅色</li>' +
        '<li class="sc-select__option" role="option" aria-selected="false" tabindex="-1">拟态 · 暗色</li>' +
        '<li class="sc-select__option" role="option" aria-selected="false" tabindex="-1">平坦 · 降级</li>' +
        '<li class="sc-select__option" role="option" aria-selected="false" tabindex="-1">自定义</li>' +
        '</ul></div>',
      states: 'closed · open（触发区保持凹陷）· option hover · option selected 左侧竖条',
      classes: ['sc-select', '__trigger', '__value', '__caret', '__panel', '__option', '--open'],
      note: '面板是层级 2，靠更大偏移与更重暗面区分，不用纯黑暗面。',
      code:
        '<div class="sc-select" data-sc-select>\n' +
        '  <button class="sc-select__trigger" aria-haspopup="listbox" aria-expanded="false">\n' +
        '    <span class="sc-select__value">杭州</span>\n' +
        '  </button>\n' +
        '  <ul class="sc-select__panel" role="listbox" hidden>\n' +
        '    <li role="option" aria-selected="true">杭州</li>\n' +
        '  </ul>\n' +
        '</div>'
    },
    {
      id: 'checkbox', no: '05', name: 'Checkbox', en: '勾选', cat: 'choice',
      tags: ['纯 CSS', '18'],
      stage:
        '<div class="stack-10">' +
        '<label class="sc-check"><input type="checkbox" checked><span class="sc-check__box"></span><span class="sc-check__text">记住光源方向</span></label>' +
        '<label class="sc-check"><input type="checkbox"><span class="sc-check__box"></span><span class="sc-check__text">导出时压缩</span></label>' +
        '<label class="sc-check"><input type="checkbox" data-indeterminate><span class="sc-check__box"></span><span class="sc-check__text">部分选中</span></label>' +
        '<label class="sc-check"><input type="checkbox" disabled><span class="sc-check__box"></span><span class="sc-check__text">禁用项</span></label>' +
        '<label class="sc-check"><input type="checkbox" checked disabled><span class="sc-check__box"></span><span class="sc-check__text">禁用且已选</span></label>' +
        '</div>',
      states: 'unchecked 沟槽 · checked 主色填充 + 白色对勾 · indeterminate 横杠 · focus 环套方格 · disabled 持平',
      classes: ['sc-check', '__box', '__text'],
      note: '勾选是主色填充方块里一枚白色对勾，与左侧凹陷槽同高；半选状态用横杠，不用第二个图形。',
      code:
        '<label class="sc-check">\n' +
        '  <input type="checkbox" checked>\n' +
        '  <span class="sc-check__box"></span>\n' +
        '  <span class="sc-check__text">记住我</span>\n' +
        '</label>'
    },
    {
      id: 'radio', no: '06', name: 'Radio', en: '单选', cat: 'choice',
      tags: ['纯 CSS', '22'],
      stage:
        '<div class="sc-radio-group">' +
        '<label class="sc-radio"><input type="radio" name="d-radio" checked><span class="sc-radio__dot"></span><span class="sc-check__text">标准版</span></label>' +
        '<label class="sc-radio"><input type="radio" name="d-radio"><span class="sc-radio__dot"></span><span class="sc-check__text">专业版</span></label>' +
        '<label class="sc-radio"><input type="radio" name="d-radio" disabled><span class="sc-radio__dot"></span><span class="sc-check__text">企业版（禁用）</span></label>' +
        '</div>',
      states: 'unchecked 沟槽 · checked 软珠 · focus · disabled',
      classes: ['sc-radio', '__dot', 'sc-radio-group', '--inline'],
      note: '圆槽直径 22 是硬值，再小内暗腔会吃掉整个槽底。',
      code:
        '<label class="sc-radio">\n' +
        '  <input type="radio" name="plan" checked>\n' +
        '  <span class="sc-radio__dot"></span>\n' +
        '  <span class="sc-check__text">标准版</span>\n' +
        '</label>'
    },
    {
      id: 'switch', no: '07', name: 'Switch', en: '开关', cat: 'choice',
      tags: ['纯 CSS', '44×24'],
      stage:
        '<div class="row-8" style="gap:18px">' +
        '<label class="sc-switch"><input type="checkbox" role="switch" checked aria-label="开"><span class="sc-switch__track"><span class="sc-switch__thumb"></span></span></label>' +
        '<label class="sc-switch"><input type="checkbox" role="switch" aria-label="关"><span class="sc-switch__track"><span class="sc-switch__thumb"></span></span></label>' +
        '<label class="sc-switch sc-switch--sm"><input type="checkbox" role="switch" checked aria-label="小尺寸开关"><span class="sc-switch__track"><span class="sc-switch__thumb"></span></span></label>' +
        '<label class="sc-switch"><input type="checkbox" role="switch" disabled aria-label="禁用"><span class="sc-switch__track"><span class="sc-switch__thumb"></span></span></label>' +
        '</div>',
      states: 'off 珠在左 · on 珠在右蓝色 · pressed 珠凹陷 · focus · disabled',
      classes: ['sc-switch', '__track', '__thumb', '--sm'],
      note: '轨道永远是沟槽，凹陷的是珠。把轨道做成抬起态就变成胶囊标签了。',
      code:
        '<label class="sc-switch">\n' +
        '  <input type="checkbox" role="switch" checked>\n' +
        '  <span class="sc-switch__track"><span class="sc-switch__thumb"></span></span>\n' +
        '</label>'
    },
    {
      id: 'slider', no: '08', name: 'Slider', en: '滑块', cat: 'choice',
      tags: ['纯 CSS', '--sc-val'],
      stage:
        '<div style="width:100%;max-width:300px" class="stack-14">' +
        '<div class="sc-slider" style="--sc-val: 62"><span class="sc-slider__track"><span class="sc-slider__fill"></span></span><input type="range" min="0" max="100" value="62" aria-label="示例一"></div>' +
        '<div class="sc-slider" style="--sc-val: 28"><span class="sc-slider__track"><span class="sc-slider__fill"></span></span><input type="range" min="0" max="100" value="28" aria-label="示例二"></div>' +
        '<div class="sc-slider" style="--sc-val: 50"><span class="sc-slider__track"><span class="sc-slider__fill"></span></span><input type="range" min="0" max="100" value="50" disabled aria-label="禁用"></div>' +
        '</div>',
      states: 'default · hover 珠抬升 · pressed 珠凹陷 · focus · disabled',
      classes: ['sc-slider', '__track', '__fill', '--sc-val'],
      note: '填充比例由 --sc-val 驱动，CSS 只消费不计算；宿主或微 JS 负责写入。',
      code:
        '<div class="sc-slider" style="--sc-val: 62">\n' +
        '  <span class="sc-slider__track"><span class="sc-slider__fill"></span></span>\n' +
        '  <input type="range" min="0" max="100" value="62">\n' +
        '</div>'
    },
    {
      id: 'segmented', no: '09', name: 'Segmented', en: '分段控制器', cat: 'choice',
      tags: ['纯 CSS', '32'],
      stage:
        '<div class="sc-segmented" data-sc-segmented>' +
        '<label><input type="radio" name="d-seg" checked><span class="sc-segmented__item">日</span></label>' +
        '<label><input type="radio" name="d-seg"><span class="sc-segmented__item">周</span></label>' +
        '<label><input type="radio" name="d-seg"><span class="sc-segmented__item">月</span></label>' +
        '<label><input type="radio" name="d-seg"><span class="sc-segmented__item">年</span></label>' +
        '</div>',
      states: 'unselected 透明 · selected 抬起块 · pressed 块凹陷 · focus 环套整槽',
      classes: ['sc-segmented', '--block', '__item'],
      note: '段内文字禁止竖排；选中块用 flex 平分，不用绝对定位的滑动指示条。',
      code:
        '<div class="sc-segmented">\n' +
        '  <label><input type="radio" name="v" checked><span class="sc-segmented__item">日</span></label>\n' +
        '  <label><input type="radio" name="v"><span class="sc-segmented__item">周</span></label>\n' +
        '</div>'
    },
    {
      id: 'tabs', no: '10', name: 'Tabs', en: '页签', cat: 'structure',
      tags: ['微 JS', '方向键'],
      stage:
        '<div class="sc-tabs" data-sc-tabs style="width:100%;max-width:340px">' +
        '<div class="sc-tabs__list" role="tablist" aria-label="示例">' +
        '<button class="sc-tabs__tab" type="button" role="tab" aria-selected="true" aria-controls="dp1" id="dt1">概览</button>' +
        '<button class="sc-tabs__tab" type="button" role="tab" aria-selected="false" aria-controls="dp2" id="dt2" tabindex="-1">材质</button>' +
        '<button class="sc-tabs__tab" type="button" role="tab" aria-selected="false" aria-controls="dp3" id="dt3" tabindex="-1">键盘</button>' +
        '</div>' +
        '<div class="sc-tabs__panel" role="tabpanel" id="dp1" aria-labelledby="dt1">页签抬起，内容区凹陷。</div>' +
        '<div class="sc-tabs__panel" role="tabpanel" id="dp2" aria-labelledby="dt2" hidden>按压镜像随光源方向翻转。</div>' +
        '<div class="sc-tabs__panel" role="tabpanel" id="dp3" aria-labelledby="dt3" hidden>← → 移动焦点，Enter 激活。</div>' +
        '</div>',
      states: 'unselected · selected 抬升一级 · pressed · ← → Home End',
      classes: ['sc-tabs', '__list', '__tab', '__panel'],
      note: '选中页签与面板无缝相接：页签底边不留阴影，面板顶边不留亮边。',
      code:
        '<div class="sc-tabs" data-sc-tabs>\n' +
        '  <div class="sc-tabs__list" role="tablist">\n' +
        '    <button role="tab" aria-selected="true" aria-controls="p1">概览</button>\n' +
        '  </div>\n' +
        '  <div class="sc-tabs__panel" role="tabpanel" id="p1">…</div>\n' +
        '</div>'
    },
    {
      id: 'card', no: '11', name: 'Card', en: '卡片', cat: 'display',
      tags: ['纯 CSS', '层级 1'],
      stage:
        '<div class="sc-card" style="width:100%;max-width:260px">' +
        '<div class="sc-card__head"><h3 class="sc-card__title">整块抬起</h3><span class="sc-card__meta">层级 1</span></div>' +
        '<div class="sc-card__body">拟态最适配件。卡片内不再套卡片，需要分组用 Divider。</div>' +
        '</div>',
      states: 'default 抬起 · hover 位移 1px（仅可点卡片）· pressed 凹陷 · 可局部挂暗色主题',
      classes: ['sc-card', '--link', '--flat', '__head', '__title', '__meta', '__body'],
      note: '双层浮雕会产生两道同向亮边，接缝处出现脏边，禁止卡片套卡片。',
      code:
        '<div class="sc-card">\n' +
        '  <div class="sc-card__head"><h3 class="sc-card__title">标题</h3></div>\n' +
        '  <div class="sc-card__body">…</div>\n' +
        '</div>'
    },
    {
      id: 'tag', no: '12', name: 'Tag', en: '标签', cat: 'display',
      tags: ['纯 CSS', '24 / 28'],
      stage:
        '<div class="row-8">' +
        '<span class="sc-tag">设计</span>' +
        '<span class="sc-tag sc-tag--accent">新增</span>' +
        '<span class="sc-tag sc-tag--outline">Beta</span>' +
        '<span class="sc-tag sc-tag--lg">大号标签</span>' +
        '<button class="sc-tag" type="button">可移除 <span class="sc-tag__x" aria-hidden="true">×</span></button>' +
        '</div>',
      states: 'default raised-sm · pressed · selected 雕刻边不填满 · disabled',
      classes: ['sc-tag', '--lg', '--accent', '--outline', '__x'],
      note: '24px 属于小尺度区间，必须用 raised-sm，用常规阴影会从元素底下漏出来。',
      code:
        '<span class="sc-tag">设计</span>\n' +
        '<span class="sc-tag sc-tag--accent">新增</span>'
    },
    {
      id: 'avatar', no: '13', name: 'Avatar', en: '头像', cat: 'display',
      tags: ['纯 CSS', '32 / 40'],
      stage:
        '<div class="row-8" style="gap:14px">' +
        '<span class="sc-avatar"><span class="sc-avatar__initial">林</span></span>' +
        '<span class="sc-avatar sc-avatar--lg"><span class="sc-avatar__initial">陈</span><span class="sc-avatar__status" aria-label="在线"></span></span>' +
        '<span class="sc-avatar sc-avatar--lg"><span class="sc-avatar__initial">周</span></span>' +
        '</div>',
      states: 'default 软珠 · 有图 / 首字母 · 状态点不参与浮雕',
      classes: ['sc-avatar', '--lg', '__initial', '__status'],
      note: '浮雕在容器上，不在图片上；状态点用右下两个方向锚定。',
      code:
        '<span class="sc-avatar"><span class="sc-avatar__initial">林</span></span>\n' +
        '<span class="sc-avatar sc-avatar--lg"><img src="…" alt="陈"></span>'
    },
    {
      id: 'badge', no: '14', name: 'Badge', en: '徽标', cat: 'display',
      tags: ['纯 CSS', '无浮雕'],
      stage:
        '<div class="row-8" style="gap:20px">' +
        '<span class="sc-badge-host"><button class="sc-button sc-button--sm" type="button">消息</button><span class="sc-badge sc-badge--accent">12</span></span>' +
        '<span class="sc-badge-host"><button class="sc-button sc-button--sm" type="button">通知</button><span class="sc-badge">99+</span></span>' +
        '<span class="sc-badge-host"><span class="sc-avatar"><span class="sc-avatar__initial">周</span></span><span class="sc-badge sc-badge--dot" aria-label="在线"></span></span>' +
        '</div>',
      states: '计数 · 点状 · 溢出显示 99+',
      classes: ['sc-badge-host', 'sc-badge', '--accent', '--dot'],
      note: '全库唯一的无浮雕件：18px 的元素承受不住任何偏移，附着即可。',
      code:
        '<span class="sc-badge-host">\n' +
        '  <button class="sc-button sc-button--sm">消息</button>\n' +
        '  <span class="sc-badge sc-badge--accent">12</span>\n' +
        '</span>'
    },
    {
      id: 'progress', no: '15', name: 'Progress', en: '进度', cat: 'display',
      tags: ['纯 CSS', '--sc-val'],
      stage:
        '<div style="width:100%;max-width:300px" class="stack-14">' +
        '<div class="sc-progress" style="--sc-val: 46" role="progressbar" aria-valuenow="46" aria-valuemin="0" aria-valuemax="100"><span class="sc-progress__fill"></span></div>' +
        '<div class="sc-progress sc-progress--success" style="--sc-val: 78" role="progressbar" aria-valuenow="78" aria-valuemin="0" aria-valuemax="100"><span class="sc-progress__fill"></span></div>' +
        '<div class="sc-progress sc-progress--danger" style="--sc-val: 22" role="progressbar" aria-valuenow="22" aria-valuemin="0" aria-valuemax="100"><span class="sc-progress__fill"></span></div>' +
        '</div>',
      states: 'determinate · indeterminate 往复 · success / danger · disabled',
      classes: ['sc-progress', '__fill', '--success', '--danger', '--indeterminate'],
      note: '禁止 box-shadow 型发光：暗色底上会形成光晕，与无缝融合冲突。',
      code:
        '<div class="sc-progress" style="--sc-val: 46" role="progressbar"\n' +
        '     aria-valuenow="46" aria-valuemin="0" aria-valuemax="100">\n' +
        '  <span class="sc-progress__fill"></span>\n' +
        '</div>'
    },
    {
      id: 'dialog', no: '16', name: 'Dialog', en: '对话框', cat: 'overlay',
      tags: ['微 JS', '层级 2'],
      stage:
        '<button class="sc-button" type="button" data-open-dialog="demoDialog">打开对话框</button>' +
        '<button class="sc-button sc-button--sm" type="button" data-open-dialog="demoDialog2">确认型</button>',
      states: 'closed · open（锁滚动）· Esc / 取消 / 主操作 · 焦点归还',
      classes: ['sc-dialog', '__inner', '__title', '__body', '__actions'],
      note: '用原生 <dialog> + showModal：焦点陷阱、Esc、顶层堆叠都由浏览器提供。',
      code:
        '<dialog class="sc-dialog">\n' +
        '  <div class="sc-dialog__inner">\n' +
        '    <h2 class="sc-dialog__title">确认删除</h2>\n' +
        '    <p class="sc-dialog__body">删除后不可恢复。</p>\n' +
        '  </div>\n' +
        '  <div class="sc-dialog__actions">\n' +
        '    <button class="sc-button sc-button--sm" data-close-dialog>取消</button>\n' +
        '  </div>\n' +
        '</dialog>'
    },
    {
      id: 'tooltip', no: '17', name: 'Tooltip', en: '提示', cat: 'overlay',
      tags: ['纯 CSS', '层级 2'],
      stage:
        '<span class="sc-tip-host"><button class="sc-button sc-button--sm" type="button" aria-describedby="dTip1">悬停或聚焦</button>' +
        '<span class="sc-tip" id="dTip1" role="tooltip">复制到剪贴板</span></span>' +
        '<span class="sc-tip-host"><button class="sc-button sc-button--sm" type="button" aria-describedby="dTip2">向下</button>' +
        '<span class="sc-tip sc-tip--bottom" id="dTip2" role="tooltip">方向可切换</span></span>',
      states: 'hidden · hover 显示 · focus-visible 显示 · reduced motion 直接显隐',
      classes: ['sc-tip-host', 'sc-tip', '--bottom'],
      note: '浮层不吃指针事件，否则 hover 会在浮层与宿主之间抖动。',
      code:
        '<span class="sc-tip-host">\n' +
        '  <button class="sc-button" aria-describedby="t1">复制</button>\n' +
        '  <span class="sc-tip" id="t1" role="tooltip">复制到剪贴板</span>\n' +
        '</span>'
    },
    {
      id: 'pagination', no: '18', name: 'Pagination', en: '分页', cat: 'structure',
      tags: ['纯 CSS', '28'],
      stage:
        '<nav class="sc-pagination" aria-label="分页示例">' +
        '<button class="sc-pagination__item" type="button" disabled aria-label="上一页">‹</button>' +
        '<button class="sc-pagination__item" type="button">1</button>' +
        '<button class="sc-pagination__item" type="button" aria-current="page">2</button>' +
        '<button class="sc-pagination__item" type="button">3</button>' +
        '<span class="sc-pagination__gap">…</span>' +
        '<button class="sc-pagination__item" type="button">12</button>' +
        '<button class="sc-pagination__item" type="button" aria-label="下一页">›</button>' +
        '</nav>',
      states: 'default · current 抬升一级 · pressed · disabled',
      classes: ['sc-pagination', '__item', '__gap', 'aria-current'],
      note: '当前页只抬升一级，不填主色——填色会与主按钮争夺注意力。',
      code:
        '<nav class="sc-pagination" aria-label="分页">\n' +
        '  <button class="sc-pagination__item" aria-current="page">2</button>\n' +
        '</nav>'
    },
    {
      id: 'divider', no: '19', name: 'Divider', en: '分割线', cat: 'structure',
      tags: ['纯 CSS', '1px 沟槽'],
      stage:
        '<div style="width:100%;max-width:320px" class="stack-14">' +
        '<div>上方内容</div>' +
        '<hr class="sc-divider">' +
        '<div>下方内容</div>' +
        '<hr class="sc-divider sc-divider--inset">' +
        '<div class="row-8"><span>左</span><span class="sc-divider--v"></span><span>中</span><span class="sc-divider--v"></span><span>右</span></div>' +
        '</div>',
      states: '横向 · 缩进 · 垂直',
      classes: ['sc-divider', '--inset', '--v'],
      note: '1px 暗线 + 1px 亮线，不用 border；表格行缝即分割线，不叠用。',
      code:
        '<hr class="sc-divider">\n' +
        '<hr class="sc-divider sc-divider--inset">'
    },
    {
      id: 'table', no: '20', name: 'Table', en: '表格', cat: 'structure',
      tags: ['纯 CSS', '行 44 / 缝 8'],
      stage:
        '<div class="sc-table sc-table--interactive" role="table" aria-label="示例表格" style="width:100%">' +
        '<div class="sc-table__head" role="row"><span role="columnheader">组件</span><span role="columnheader">状态</span><span role="columnheader">更新</span></div>' +
        '<div class="sc-table__row" role="row"><span role="cell">Button</span><span role="cell" class="sc-table__cell--chip"><span class="sc-tag">已定稿</span></span><span role="cell">12-04</span></div>' +
        '<div class="sc-table__row" role="row" aria-selected="true"><span role="cell">Table</span><span role="cell" class="sc-table__cell--chip"><span class="sc-tag sc-tag--outline">进行中</span></span><span role="cell">12-05</span></div>' +
        '<div class="sc-table__row" role="row"><span role="cell">Dialog</span><span role="cell" class="sc-table__cell--chip"><span class="sc-tag">已定稿</span></span><span role="cell">12-03</span></div>' +
        '</div>',
      states: 'default 行抬起 · hover 位移 · selected 切凹陷 + 左侧竖条 · 行内控件低 1 级',
      classes: ['sc-table', '__head', '__row', '--sc-table-cols', 'aria-selected'],
      note: '行高 44 禁压缩，行缝 8 且缝即分割线；不提供关闭浮雕的开关。',
      code:
        '<div class="sc-table" role="table">\n' +
        '  <div class="sc-table__head" role="row">\n' +
        '    <span role="columnheader">名称</span>\n' +
        '  </div>\n' +
        '  <div class="sc-table__row" role="row" aria-selected="true">\n' +
        '    <span role="cell">…</span>\n' +
        '  </div>\n' +
        '</div>'
    },
    {
      id: 'toast', no: '21', name: 'Toast', en: '轻提示', cat: 'overlay',
      tags: ['微 JS', '浮层 2'],
      stage:
        '<div class="row-8" style="gap:10px;flex-wrap:wrap">' +
        '<button class="sc-button sc-button--sm" type="button" data-sc-toast="参数已写入 localStorage" data-sc-toast-title="已保存">默认</button>' +
        '<button class="sc-button sc-button--sm sc-button--success" type="button" data-sc-toast="构建产物已就绪" data-sc-toast-title="构建完成" data-sc-toast-type="success">成功</button>' +
        '<button class="sc-button sc-button--sm sc-button--danger" type="button" data-sc-toast="该文件名已存在，请换一个" data-sc-toast-title="保存失败" data-sc-toast-type="danger">失败</button>' +
        '</div>' +
        '<div class="sc-toast" role="status" style="margin-top:14px;animation:none;width:100%">' +
        '<span class="sc-toast__icon" aria-hidden="true">i</span>' +
        '<div class="sc-toast__body"><span class="sc-toast__title">静态示例</span><span class="sc-toast__text">真实 toast 固定在视口底部，点上面三个按钮触发。</span></div>' +
        '<button class="sc-toast__close" type="button" aria-label="关闭提示">×</button>' +
        '</div>',
      states: 'enter 260ms · hold 5s · leave 240ms · hover/focus 暂停 · success / warning / danger 只换图标色',
      classes: ['sc-toast', 'sc-toast-region', '--auto', '--success', '--warning', '--danger', '--leaving', '__icon', '__title', '__text', '__close'],
      note: '语义色只染图标，不铺满整块底：彩色浮起与按钮的按压规则冲突。自动消失是 CSS 动画，JS 只做兜底清理。',
      code:
        '<div class="sc-toast-region" role="status" aria-live="polite">\n' +
        '  <div class="sc-toast sc-toast--success sc-toast--auto">\n' +
        '    <span class="sc-toast__icon" aria-hidden="true">✓</span>\n' +
        '    <div class="sc-toast__body">\n' +
        '      <span class="sc-toast__title">已保存</span>\n' +
        '      <span class="sc-toast__text">参数已写入。</span>\n' +
        '    </div>\n' +
        '    <button class="sc-toast__close" aria-label="关闭提示">×</button>\n' +
        '  </div>\n' +
        '</div>\n\n' +
        '<script>\n' +
        '  SoftClay.toast({ title: "已保存", text: "参数已写入。" });\n' +
        '<\/script>'
    },
    {
      id: 'list', no: '22', name: 'List', en: '列表', cat: 'structure',
      tags: ['纯 CSS', '行 ≥ 52'],
      stage:
        '<ul class="sc-list sc-list--interactive" style="width:100%">' +
        '<li class="sc-list__item"><span class="sc-list__icon">▤</span><span class="sc-list__main"><span class="sc-list__title">材质基线</span><span class="sc-list__desc">Token 层定稿，组件层只消费不覆盖。</span></span><span class="sc-list__meta">12-04</span></li>' +
        '<li class="sc-list__item" aria-current="true"><span class="sc-list__icon">◈</span><span class="sc-list__main"><span class="sc-list__title">规格拆解</span><span class="sc-list__desc">24 张规格卡与验收编号一一对应。</span></span><span class="sc-list__meta">12-05</span></li>' +
        '<li class="sc-list__item"><span class="sc-list__icon">◌</span><span class="sc-list__main"><span class="sc-list__title">门禁脚本</span><span class="sc-list__desc">stylelint / size-limit 尚未落地。</span></span><span class="sc-list__meta">待办</span></li>' +
        '</ul>',
      states: 'default 行抬起 · hover 提亮 · active 压入 · aria-current 压入 + 左侧竖条 · focus 焦点环',
      classes: ['sc-list', '--interactive', '__item', '__icon', '__main', '__title', '__desc', '__meta', '__trailing', 'aria-current'],
      note: '与表格共用行影，但行高不锁死：描述两行封顶，避免行高参差。当前项由 aria-current 驱动，不新增状态类。',
      code:
        '<ul class="sc-list sc-list--interactive">\n' +
        '  <li class="sc-list__item" aria-current="true">\n' +
        '    <span class="sc-list__main">\n' +
        '      <span class="sc-list__title">规格拆解</span>\n' +
        '      <span class="sc-list__desc">24 张规格卡。</span>\n' +
        '    </span>\n' +
        '    <span class="sc-list__meta">12-05</span>\n' +
        '  </li>\n' +
        '</ul>'
    },
    {
      id: 'appbar', no: '23', name: 'App Bar', en: '顶部栏', cat: 'structure',
      tags: ['纯 CSS', '通栏 56'],
      stage:
        '<div class="sc-appbar" style="width:100%;border-radius:var(--sc-radius)">' +
        '<div class="sc-appbar__lead"><button class="sc-appbar__icon" type="button" aria-label="返回">‹</button></div>' +
        '<div class="sc-appbar__heading">' +
        '<h3 class="sc-appbar__title">材质基线</h3>' +
        '<span class="sc-appbar__sub">v2.1 · 24 组件</span>' +
        '</div>' +
        '<div class="sc-appbar__actions"><button class="sc-appbar__icon" type="button" aria-label="更多">⋯</button></div>' +
        '</div>' +
        '<div class="sc-appbar sc-appbar--raised" style="width:100%;margin-top:14px;border-radius:var(--sc-radius)">' +
        '<div class="sc-appbar__lead"><button class="sc-appbar__icon" type="button" aria-label="返回">‹</button></div>' +
        '<h3 class="sc-appbar__title">--raised 滚动态</h3>' +
        '</div>',
      states: 'default 通栏对称影 · --raised 重一档 · --sticky 吸顶 · 图标按钮 36 按压凹陷',
      classes: ['sc-appbar', '--raised', '--sticky', '__lead', '__heading', '__title', '__sub', '__actions', '__icon'],
      note: '通栏阴影上下对称、不跟光源方向：方向性阴影在长条上只堆一条边，看起来像脏边。56 是容器高度，不进尺寸三档。',
      code:
        '<header class="sc-appbar sc-appbar--sticky">\n' +
        '  <div class="sc-appbar__lead">\n' +
        '    <button class="sc-appbar__icon" aria-label="返回">‹</button>\n' +
        '  </div>\n' +
        '  <div class="sc-appbar__heading">\n' +
        '    <h1 class="sc-appbar__title">标题</h1>\n' +
        '    <span class="sc-appbar__sub">副标题</span>\n' +
        '  </div>\n' +
        '  <div class="sc-appbar__actions">…</div>\n' +
        '</header>'
    },
    {
      id: 'bnav', no: '24', name: 'Bottom Nav', en: '底部导航', cat: 'structure',
      tags: ['纯 CSS', '图标 28'],
      stage:
        '<div class="sc-bnav" style="width:100%;border-radius:var(--sc-radius);max-width:360px">' +
        '<button class="sc-bnav__item" type="button"><span class="sc-bnav__icon">⌂</span><span class="sc-bnav__label">首页</span></button>' +
        '<button class="sc-bnav__item" type="button" aria-current="page"><span class="sc-bnav__icon">▤</span><span class="sc-bnav__label">组件</span></button>' +
        '<button class="sc-bnav__item" type="button"><span class="sc-bnav__icon">◐<span class="sc-badge sc-badge--dot"></span></span><span class="sc-bnav__label">调参</span></button>' +
        '<button class="sc-bnav__item" type="button" disabled><span class="sc-bnav__icon">◌</span><span class="sc-bnav__label">更多</span></button>' +
        '</div>',
      states: 'default 透明 · aria-current 图标底托压入 + 主色文字 · active 底托压入 · focus 内嵌焦点环 · disabled 降透明',
      classes: ['sc-bnav', '--fixed', '__item', '__icon', '__label', 'aria-current'],
      note: '图标底托 28px 落在 -sm 尺度，避免小尺寸糊影。默认在文档流里，--fixed 才贴底并让出安全区。',
      code:
        '<nav class="sc-bnav sc-bnav--fixed">\n' +
        '  <button class="sc-bnav__item" aria-current="page">\n' +
        '    <span class="sc-bnav__icon">▤</span>\n' +
        '    <span class="sc-bnav__label">组件</span>\n' +
        '  </button>\n' +
        '</nav>'
    }
  ];

  /* ------------------------------------------------------------------ *
   * 2. 渲染组件展示板
   * ------------------------------------------------------------------ */

  var listEl = document.getElementById('demoList');
  var countEl = document.getElementById('compCount');
  var searchEl = document.getElementById('compSearch');
  var chips = Array.prototype.slice.call(document.querySelectorAll('#catChips [data-cat]'));
  var activeCat = 'all';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function demoHTML(c) {
    var tags = c.tags.map(function (t) { return '<span class="sc-tag">' + esc(t) + '</span>'; }).join('');
    var classes = c.classes.map(function (k) { return '<code>' + esc(k) + '</code>'; }).join('');

    return '' +
      '<article class="demo" data-demo="' + c.id + '" data-cat="' + c.cat + '">' +
        '<div class="demo__head">' +
          '<span class="demo__no">' + c.no + '</span>' +
          '<h2 class="demo__name">' + esc(c.name) + '</h2>' +
          '<span class="demo__en">' + esc(c.en) + '</span>' +
          '<span class="demo__tags">' + tags + '</span>' +
        '</div>' +
        '<div class="demo__body">' +
          '<div class="demo__stage">' +
            '<div class="demo__stage-inner">' + c.stage + '</div>' +
            '<div class="demo__states">' + esc(c.states) + '</div>' +
          '</div>' +
          '<div class="demo__side">' +
            '<div class="demo__classes">' + classes + '</div>' +
            '<p class="demo__note">' + esc(c.note) + '</p>' +
            '<button class="demo__toggle" type="button" aria-expanded="false">查看标记结构</button>' +
          '</div>' +
        '</div>' +
        '<div class="demo__code" hidden>' +
          '<pre class="code"><code>' + esc(c.code) + '</code></pre>' +
        '</div>' +
      '</article>';
  }

  if (listEl) {
    listEl.innerHTML = COMPONENTS.map(demoHTML).join('');
  }

  /* 顶栏主题同步 */
  var themeToggleRef = document.getElementById('themeToggle');

  function syncThemeButton(next) {
    if (!themeToggleRef) return;
    themeToggleRef.textContent = next === 'dark' ? '浅色预览' : '暗色预览';
    themeToggleRef.setAttribute('aria-pressed', String(next === 'dark'));
  }

  /* ------------------------------------------------------------------ *
   * 3. 筛选与搜索
   * ------------------------------------------------------------------ */

  function applyFilter() {
    var q = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();
    var demos = Array.prototype.slice.call(document.querySelectorAll('[data-demo]'));
    var shown = 0;

    demos.forEach(function (el) {
      var id = el.getAttribute('data-demo');
      var cat = el.getAttribute('data-cat');
      var data = COMPONENTS.filter(function (c) { return c.id === id; })[0];
      var hay = data ? (data.name + ' ' + data.en + ' ' + data.classes.join(' ') + ' ' + data.note).toLowerCase() : '';

      var okCat = activeCat === 'all' || cat === activeCat;
      var okQ = !q || hay.indexOf(q) !== -1;
      var show = okCat && okQ;

      el.hidden = !show;
      if (show) shown++;
    });

    if (countEl) countEl.textContent = shown + ' / ' + COMPONENTS.length;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeCat = chip.getAttribute('data-cat');
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', String(c === chip));
      });
      applyFilter();
    });
  });

  if (searchEl) {
    searchEl.addEventListener('input', applyFilter);
    searchEl.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        searchEl.value = '';
        applyFilter();
        searchEl.blur();
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * 4. 视图切换
   * ------------------------------------------------------------------ */

  var VIEWS = ['home', 'components', 'tuner'];

  function showView(name, opts) {
    if (VIEWS.indexOf(name) === -1) name = 'home';

    VIEWS.forEach(function (v) {
      var el = document.getElementById('view-' + v);
      if (el) el.hidden = v !== name;
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-view-link]'), function (b) {
      if (b.tagName === 'BUTTON') {
        if (b.closest('.nav')) {
          if (name === b.getAttribute('data-view-link')) b.setAttribute('aria-current', 'page');
          else b.removeAttribute('aria-current');
        }
      }
    });

    if (!opts || !opts.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    applyFilter();
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-view-link]');
    if (!trigger) return;

    e.preventDefault();
    var name = trigger.getAttribute('data-view-link');
    showView(name);

    if (history.replaceState) {
      history.replaceState(null, '', '#' + name);
    }
  });

  var initial = (location.hash || '').replace('#', '');
  showView(VIEWS.indexOf(initial) !== -1 ? initial : 'home', { keepScroll: true });

  /* ------------------------------------------------------------------ *
   * 5. Select
   * ------------------------------------------------------------------ */

  function closeSelect(sel, returnFocus) {
    if (!sel) return;
    var trigger = sel.querySelector('.sc-select__trigger');
    var panel = sel.querySelector('.sc-select__panel');
    if (!trigger || !panel) return;
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    sel.classList.remove('sc-select--open');
    if (returnFocus) trigger.focus();
  }

  function closeAllSelects(except) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-sc-select]'), function (sel) {
      if (sel !== except) closeSelect(sel, false);
    });
  }

  function openSelect(sel) {
    var trigger = sel.querySelector('.sc-select__trigger');
    var panel = sel.querySelector('.sc-select__panel');
    if (!trigger || !panel) return;
    closeAllSelects(sel);
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    sel.classList.add('sc-select--open');

    var selected = panel.querySelector('[aria-selected="true"]') || panel.querySelector('[role="option"]');
    if (selected) selected.focus();
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('.sc-select__trigger');

    if (trigger) {
      var sel = trigger.closest('[data-sc-select]');
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      if (expanded) closeSelect(sel, false);
      else openSelect(sel);
      return;
    }

    var option = e.target.closest('.sc-select__option');

    if (option) {
      var host = option.closest('[data-sc-select]');
      if (!host) return;

      Array.prototype.forEach.call(host.querySelectorAll('[role="option"]'), function (o) {
        o.setAttribute('aria-selected', String(o === option));
      });

      var valueEl = host.querySelector('.sc-select__value');
      if (valueEl) valueEl.textContent = option.textContent.trim();

      closeSelect(host, true);
      return;
    }

    if (!e.target.closest('[data-sc-select]')) closeAllSelects(null);
  });

  document.addEventListener('keydown', function (e) {
    var sel = document.activeElement ? document.activeElement.closest('[data-sc-select]') : null;

    if (e.key === 'Escape') {
      if (sel) {
        closeSelect(sel, true);
        e.preventDefault();
      }
      return;
    }

    if (!sel) return;

    var panel = sel.querySelector('.sc-select__panel');
    if (!panel || panel.hidden) return;

    var options = Array.prototype.slice.call(panel.querySelectorAll('[role="option"]'));
    var idx = options.indexOf(document.activeElement);

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      var next = e.key === 'ArrowDown' ? idx + 1 : idx - 1;
      if (next < 0) next = options.length - 1;
      if (next >= options.length) next = 0;
      options.forEach(function (o) { o.classList.remove('is-active'); });
      options[next].classList.add('is-active');
      options[next].focus();
    }

    if (e.key === 'Enter' || e.key === ' ') {
      var cur = document.activeElement;
      if (cur && cur.getAttribute('role') === 'option') {
        e.preventDefault();
        cur.click();
      }
    }
  });

  /* ------------------------------------------------------------------ *
   * 6. Tabs
   * ------------------------------------------------------------------ */

  function activateTab(tab) {
    var tabs = tab.closest('[data-sc-tabs]');
    if (!tabs) return;

    var all = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));

    all.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;

      var panelId = t.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      if (panel) panel.hidden = !on;
    });
  }

  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[role="tab"]');
    if (tab) activateTab(tab);
  });

  document.addEventListener('keydown', function (e) {
    var tab = document.activeElement;
    if (!tab || tab.getAttribute('role') !== 'tab') return;

    var tabs = tab.closest('[data-sc-tabs]');
    if (!tabs) return;

    var all = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));
    var idx = all.indexOf(tab);
    var next = -1;

    if (e.key === 'ArrowRight') next = (idx + 1) % all.length;
    if (e.key === 'ArrowLeft') next = (idx - 1 + all.length) % all.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = all.length - 1;

    if (next !== -1) {
      e.preventDefault();
      all[next].focus();
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activateTab(tab);
    }
  });

  /* ------------------------------------------------------------------ *
   * 7. Dialog
   * ------------------------------------------------------------------ */

  var lastTrigger = null;

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open-dialog]');
    if (opener) {
      var id = opener.getAttribute('data-open-dialog');
      var dlg = document.getElementById(id);
      if (dlg && typeof dlg.showModal === 'function') {
        lastTrigger = opener;
        dlg.showModal();
        document.documentElement.style.overflow = 'hidden';

        var focusable = dlg.querySelector('button, [href], input, select, textarea');
        if (focusable) focusable.focus();
      }
      return;
    }

    var closer = e.target.closest('[data-close-dialog]');
    if (closer) {
      var d = closer.closest('dialog');
      if (d) d.close();
    }
  });

  Array.prototype.forEach.call(document.querySelectorAll('dialog.sc-dialog'), function (dlg) {
    dlg.addEventListener('close', function () {
      document.documentElement.style.overflow = '';
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
      lastTrigger = null;
    });

    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
  });

  /* ------------------------------------------------------------------ *
   * 8. Slider 填充同步（--sc-val）
   * ------------------------------------------------------------------ */

  function syncSliderFill(wrap) {
    var input = wrap.querySelector('input[type="range"]');
    if (!input) return;
    var min = parseFloat(input.min || '0');
    var max = parseFloat(input.max || '100');
    var val = parseFloat(input.value);
    var pct = max === min ? 0 : ((val - min) / (max - min)) * 100;
    wrap.style.setProperty('--sc-val', String(Math.round(pct)));
  }

  document.addEventListener('input', function (e) {
    var input = e.target;
    if (!input.matches || !input.matches('.sc-slider input[type="range"]')) return;
    var wrap = input.closest('.sc-slider');
    if (wrap) syncSliderFill(wrap);
  });

  Array.prototype.forEach.call(document.querySelectorAll('.sc-slider'), syncSliderFill);

  /* indeterminate 勾选框（半选） */
  Array.prototype.forEach.call(document.querySelectorAll('input[data-indeterminate]'), function (input) {
    input.indeterminate = true;
  });

  /* ------------------------------------------------------------------ *
   * 8b. Toast（演示页自带一份最小实现；库侧见 softclay.js 的 SoftClay.toast）
   * ------------------------------------------------------------------ */

  function toastRegion() {
    var region = document.querySelector('.sc-toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'sc-toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    return region;
  }

  function dismissToast(el) {
    if (!el || el.dataset.scLeaving === '1') return;
    el.dataset.scLeaving = '1';
    el.classList.remove('sc-toast--auto');
    el.classList.add('sc-toast--leaving');

    var remove = function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    };
    el.addEventListener('animationend', remove, { once: true });
    setTimeout(remove, 400);
  }

  function showToast(opts) {
    opts = opts || {};
    var region = toastRegion();
    var type = opts.type || '';
    var el = document.createElement('div');
    el.className = 'sc-toast' + (type ? ' sc-toast--' + type : '');

    el.innerHTML =
      '<span class="sc-toast__icon" aria-hidden="true">' +
        (type === 'success' ? '✓' : type === 'warning' ? '!' : type === 'danger' ? '×' : 'i') +
      '</span>' +
      '<div class="sc-toast__body">' +
        (opts.title ? '<span class="sc-toast__title"></span>' : '') +
        '<span class="sc-toast__text"></span>' +
      '</div>' +
      '<button class="sc-toast__close" type="button" aria-label="关闭提示">×</button>';

    if (opts.title) el.querySelector('.sc-toast__title').textContent = opts.title;
    el.querySelector('.sc-toast__text').textContent = opts.text || '';
    el.querySelector('.sc-toast__close').addEventListener('click', function () { dismissToast(el); });

    region.appendChild(el);

    if (!opts.sticky) {
      el.classList.add('sc-toast--auto');
      setTimeout(function () { dismissToast(el); }, 5260);
    }
    return el;
  }

  document.addEventListener('click', function (e) {
    /* 静态示例里的关闭按钮：就地收起，不走全局提示区 */
    var close = e.target.closest('.sc-toast__close');
    if (close) {
      var box = close.closest('.sc-toast');
      if (box) dismissToast(box);
      return;
    }

    var trigger = e.target.closest('[data-sc-toast]');
    if (!trigger) return;
    showToast({
      type: trigger.getAttribute('data-sc-toast-type') || '',
      title: trigger.getAttribute('data-sc-toast-title') || '',
      text: trigger.getAttribute('data-sc-toast') || '',
      sticky: trigger.hasAttribute('data-sc-toast-sticky')
    });
  });

  /* ------------------------------------------------------------------ *
   * 9. 调参台
   * ------------------------------------------------------------------ */

  var tuner = {
    o: document.getElementById('sliderO'),
    bl: document.getElementById('sliderBl'),
    dk: document.getElementById('sliderDk'),
    r: document.getElementById('sliderR')
  };

  function tunerInputs(key) {
    return tuner[key] ? tuner[key].querySelector('input[type="range"]') : null;
  }

  function setOut(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function applyTuner() {
    var io = tunerInputs('o');
    var ibl = tunerInputs('bl');
    var idk = tunerInputs('dk');
    var ir = tunerInputs('r');
    if (!io || !ibl || !idk || !ir) return;

    var o = parseFloat(io.value);
    var bl = parseFloat(ibl.value);

    /* 互锁：偏移 < 2px 时模糊不超过 8px */
    if (o < 2 && bl > 8) {
      bl = 8;
      ibl.value = '8';
      syncSliderFill(tuner.bl);
    }

    var dk = parseFloat(idk.value) / 100;
    var r = parseFloat(ir.value);

    root.style.setProperty('--sc-o', o + 'px');
    root.style.setProperty('--sc-bl', bl + 'px');
    root.style.setProperty('--sc-dk-a', String(dk));
    root.style.setProperty('--sc-radius', r + 'px');

    setOut('valO', o + 'px');
    setOut('valBl', bl + 'px');
    setOut('valDk', Math.round(dk * 100) + '%');
    setOut('valR', r + 'px');
  }

  ['o', 'bl', 'dk', 'r'].forEach(function (key) {
    var input = tunerInputs(key);
    if (!input) return;
    input.addEventListener('input', function () {
      syncSliderFill(tuner[key]);
      applyTuner();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('input[name="tuner-theme"]'), function (input) {
    input.addEventListener('change', function () {
      if (!input.checked) return;
      root.setAttribute('data-sc-theme', input.value);
      setOut('valTheme', input.value);
      syncThemeButton(input.value);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('input[name="tuner-dir"]'), function (input) {
    input.addEventListener('change', function () {
      if (!input.checked) return;
      root.setAttribute('data-sc-dir', input.value);
      setOut('valDir', input.value);
    });
  });

  var resetBtn = document.getElementById('tunerReset');

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      var defaults = { o: 1, bl: 1, dk: 18, r: 12 };

      Object.keys(defaults).forEach(function (key) {
        var input = tunerInputs(key);
        if (!input) return;
        input.value = String(defaults[key]);
        syncSliderFill(tuner[key]);
      });

      root.style.setProperty('--sc-o', '1px');
      root.style.setProperty('--sc-bl', '1px');
      root.style.setProperty('--sc-dk-a', '.18');
      root.style.setProperty('--sc-radius', '12px');

      setOut('valO', '1px');
      setOut('valBl', '1px');
      setOut('valDk', '18%');
      setOut('valR', '12px');
    });
  }

  applyTuner();

  /* ------------------------------------------------------------------ *
   * 10. 顶栏主题开关
   * ------------------------------------------------------------------ */

  var themeToggle = document.getElementById('themeToggle');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-sc-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-sc-theme', next);
      syncThemeButton(next);
      setOut('valTheme', next);

      Array.prototype.forEach.call(document.querySelectorAll('input[name="tuner-theme"]'), function (input) {
        input.checked = input.value === next;
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * 11. 展示板：展开代码
   * ------------------------------------------------------------------ */

  document.addEventListener('click', function (e) {
    var toggle = e.target.closest('.demo__toggle');
    if (!toggle) return;

    var demo = toggle.closest('[data-demo]');
    if (!demo) return;

    var codeBox = demo.querySelector('.demo__code');
    if (!codeBox) return;

    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.textContent = open ? '查看标记结构' : '收起标记结构';
    codeBox.hidden = open;

    if (!open) addCopyButton(codeBox.querySelector('.code'));
  });

  /* ------------------------------------------------------------------ *
   * 12. 代码复制
   * ------------------------------------------------------------------ */

  function addCopyButton(pre) {
    if (!pre || pre.querySelector('.code__copy')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code__copy';
    btn.textContent = '复制';
    btn.setAttribute('aria-label', '复制代码');

    btn.addEventListener('click', function () {
      var code = pre.querySelector('code');
      var text = code ? code.textContent : '';

      function done() {
        btn.textContent = '已复制';
        btn.classList.add('is-done');
        setTimeout(function () {
          btn.textContent = '复制';
          btn.classList.remove('is-done');
        }, 1400);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta);
        done();
      }
    });

    pre.appendChild(btn);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.code'), addCopyButton);

  /* ------------------------------------------------------------------ *
   * 13. 演示用第二个对话框
   * ------------------------------------------------------------------ */

  if (!document.getElementById('demoDialog2')) {
    var d2 = document.createElement('dialog');
    d2.className = 'sc-dialog';
    d2.id = 'demoDialog2';
    d2.setAttribute('aria-labelledby', 'demoDialog2Title');
    d2.innerHTML =
      '<div class="sc-dialog__inner">' +
        '<h2 class="sc-dialog__title" id="demoDialog2Title">保存这次修改？</h2>' +
        '<p class="sc-dialog__body">当前参数会写入 localStorage，下次打开时自动恢复。取消则保持原样。</p>' +
      '</div>' +
      '<div class="sc-dialog__actions">' +
        '<button class="sc-button sc-button--sm" type="button" data-close-dialog>取消</button>' +
        '<button class="sc-button sc-button--sm sc-button--accent" type="button" data-close-dialog>保存</button>' +
      '</div>';
    document.body.appendChild(d2);

    d2.addEventListener('close', function () {
      document.documentElement.style.overflow = '';
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
      lastTrigger = null;
    });

    d2.addEventListener('click', function (e) {
      if (e.target === d2) d2.close();
    });
  }

  /* ------------------------------------------------------------------ *
   * 14. 键盘：Esc 关闭对话框兜底
   * ------------------------------------------------------------------ */

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    Array.prototype.forEach.call(document.querySelectorAll('dialog.sc-dialog[open]'), function (d) {
      d.close();
    });
  });

})();
