/* ==========================================================================
   SoftClay — 行为层（可选，零依赖，约 4KB gzip 内）
   --------------------------------------------------------------------------
   只负责 CSS 表达不了的三件事：Select 开合、Tabs 切换、Dialog 显隐；
   另外补两处状态写入：Slider 的 --sc-val、Checkbox 的 indeterminate。
   其余状态（hover / active / focus / checked / disabled）全部由 CSS 伪类完成，
   不引这个文件时纯 CSS 组件照常工作。

   用法：<script src="softclay.js"></script>  放在 </body> 前即可。
   所有绑定走 document 级事件委托，动态插入的组件自动生效，无需 init()。
   ========================================================================== */

(function (global) {
  'use strict';

  var doc = document;

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  function closest(el, sel) {
    return el && el.closest ? el.closest(sel) : null;
  }

  /* ------------------------------------------------------------------ *
   * Select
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
    each(doc.querySelectorAll('[data-sc-select]'), function (sel) {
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

  function selectValue(sel, text) {
    var valueEl = sel.querySelector('.sc-select__value');
    if (valueEl) valueEl.textContent = text;
  }

  doc.addEventListener('click', function (e) {
    var trigger = closest(e.target, '.sc-select__trigger');

    if (trigger) {
      var sel = closest(trigger, '[data-sc-select]');
      if (!sel) return;
      if (trigger.getAttribute('aria-expanded') === 'true') closeSelect(sel, false);
      else openSelect(sel);
      return;
    }

    var option = closest(e.target, '.sc-select__option');

    if (option) {
      var host = closest(option, '[data-sc-select]');
      if (!host) return;

      each(host.querySelectorAll('[role="option"]'), function (o) {
        o.setAttribute('aria-selected', String(o === option));
      });

      selectValue(host, option.textContent.trim());
      closeSelect(host, true);
      return;
    }

    if (!closest(e.target, '[data-sc-select]')) closeAllSelects(null);
  });

  doc.addEventListener('keydown', function (e) {
    var sel = doc.activeElement ? closest(doc.activeElement, '[data-sc-select]') : null;

    if (e.key === 'Escape' && sel) {
      closeSelect(sel, true);
      e.preventDefault();
      return;
    }

    if (!sel) return;

    var panel = sel.querySelector('.sc-select__panel');
    if (!panel || panel.hidden) return;

    var options = Array.prototype.slice.call(panel.querySelectorAll('[role="option"]'));
    var idx = options.indexOf(doc.activeElement);

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      var next = e.key === 'ArrowDown' ? idx + 1 : idx - 1;
      if (next < 0) next = options.length - 1;
      if (next >= options.length) next = 0;
      each(options, function (o) { o.classList.remove('is-active'); });
      options[next].classList.add('is-active');
      options[next].focus();
      return;
    }

    if ((e.key === 'Enter' || e.key === ' ') && doc.activeElement.getAttribute('role') === 'option') {
      e.preventDefault();
      doc.activeElement.click();
    }
  });

  /* ------------------------------------------------------------------ *
   * Tabs
   * ------------------------------------------------------------------ */

  function activateTab(tab) {
    var tabs = closest(tab, '[data-sc-tabs]');
    if (!tabs) return;

    each(tabs.querySelectorAll('[role="tab"]'), function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;

      var panelId = t.getAttribute('aria-controls');
      var panel = panelId ? doc.getElementById(panelId) : null;
      if (panel) panel.hidden = !on;
    });
  }

  doc.addEventListener('click', function (e) {
    var tab = closest(e.target, '[role="tab"]');
    if (tab && closest(tab, '[data-sc-tabs]')) activateTab(tab);
  });

  doc.addEventListener('keydown', function (e) {
    var tab = doc.activeElement;
    if (!tab || tab.getAttribute('role') !== 'tab') return;

    var tabs = closest(tab, '[data-sc-tabs]');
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
   * Dialog
   * ------------------------------------------------------------------ */

  var lastTrigger = null;

  function openDialog(dlg, opener) {
    if (!dlg || typeof dlg.showModal !== 'function') return;
    lastTrigger = opener || null;
    dlg.showModal();
    doc.documentElement.style.overflow = 'hidden';

    var focusable = dlg.querySelector('button, [href], input, select, textarea');
    if (focusable) focusable.focus();
  }

  doc.addEventListener('click', function (e) {
    var opener = closest(e.target, '[data-open-dialog]');

    if (opener) {
      openDialog(doc.getElementById(opener.getAttribute('data-open-dialog')), opener);
      return;
    }

    var closer = closest(e.target, '[data-close-dialog]');
    if (closer) {
      var d = closest(closer, 'dialog');
      if (d) d.close();
    }
  });

  function bindDialog(dlg) {
    dlg.addEventListener('close', function () {
      doc.documentElement.style.overflow = '';
      if (lastTrigger && doc.contains(lastTrigger)) lastTrigger.focus();
      lastTrigger = null;
    });

    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
  }

  each(doc.querySelectorAll('dialog.sc-dialog'), bindDialog);

  /* ------------------------------------------------------------------ *
   * Slider：把 value 折算成 --sc-val
   * ------------------------------------------------------------------ */

  function syncSlider(wrap) {
    var input = wrap.querySelector('input[type="range"]');
    if (!input) return;

    var min = parseFloat(input.min || '0');
    var max = parseFloat(input.max || '100');
    var val = parseFloat(input.value);
    var pct = max === min ? 0 : ((val - min) / (max - min)) * 100;

    wrap.style.setProperty('--sc-val', String(Math.round(pct)));
  }

  doc.addEventListener('input', function (e) {
    var input = e.target;
    if (!input.matches || !input.matches('.sc-slider input[type="range"]')) return;
    var wrap = closest(input, '.sc-slider');
    if (wrap) syncSlider(wrap);
  });

  each(doc.querySelectorAll('.sc-slider'), syncSlider);

  /* ------------------------------------------------------------------ *
   * Checkbox 半选
   * ------------------------------------------------------------------ */

  each(doc.querySelectorAll('input[data-indeterminate]'), function (input) {
    input.indeterminate = true;
  });

  /* ------------------------------------------------------------------ *
   * 对外接口（宿主可手动调用，也可完全不用）
   * ------------------------------------------------------------------ */

  global.SoftClay = {
    openSelect: function (el) {
      var sel = typeof el === 'string' ? doc.querySelector(el) : el;
      if (sel) openSelect(sel);
    },
    closeSelect: function (el) {
      var sel = typeof el === 'string' ? doc.querySelector(el) : el;
      if (sel) closeSelect(sel, false);
    },
    activateTab: function (el) {
      var tab = typeof el === 'string' ? doc.querySelector(el) : el;
      if (tab) activateTab(tab);
    },
    openDialog: function (el, opener) {
      openDialog(typeof el === 'string' ? doc.querySelector(el) : el, opener);
    },
    syncSlider: function (el) {
      var wrap = typeof el === 'string' ? doc.querySelector(el) : el;
      if (wrap) syncSlider(wrap);
    }
  };

})(window);
