(function () {
  'use strict';

  var STORAGE_KEYS = {
    entries: 'dieta_quimio_v1_entries',
    chemoConfig: 'dieta_quimio_v1_chemoConfig',
    habitsDaily: 'dieta_quimio_v1_habitsDaily',
    largeText: 'dieta_quimio_v1_largeText',
    activeTab: 'dieta_quimio_v1_activeTab',
    noteDismissed: 'dieta_quimio_v1_noteDismissed'
  };

  var WEEKDAYS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  function getTodayWeekdayEs() {
    return WEEKDAYS_ES[new Date().getDay()];
  }

  function getSuggestedMealByHour() {
    var d = new Date();
    var mins = d.getHours() * 60 + d.getMinutes();
    if (mins >= 360 && mins < 630) return 'Desayuno';
    if (mins >= 630 && mins < 780) return 'Media mañana';
    if (mins >= 780 && mins < 990) return 'Comida';
    if (mins >= 990 && mins < 1170) return 'Merienda';
    if (mins >= 1170 && mins < 1350) return 'Cena';
    return 'Recena';
  }

  var DATA = window.DIETA_DATA;

  function hasAndroidBridge() {
    return Boolean(window.AndroidBridge && typeof window.AndroidBridge.isAndroidApp === 'function' && window.AndroidBridge.isAndroidApp());
  }

  var state = {
    activeTab: 'alimentos',
    foodSearch: '',
    foodStatus: 'todos',
    foodCategory: 'todos',
    foodView: (window.innerWidth <= 768 || hasAndroidBridge()) ? 'cards' : 'table',
    menuDay: getTodayWeekdayEs(),
    selectedSymptoms: [],
    entries: [],
    chemoConfig: { lastDate: '', label: '' },
    habitsDaily: {},
    largeText: false,
    noteDismissed: false,
    chemoEditExpanded: false
  };

  var chemoDaysManuallyEdited = false;
  var toastTimer = null;

  /* ---------- Utilidades ---------- */

  function readStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      showToast('No se pudo guardar en el almacenamiento local.');
    }
    syncNativeBackup();
  }

  function syncNativeBackup() {
    if (!hasAndroidBridge() || typeof window.AndroidBridge.saveNativeState !== 'function') return;
    try {
      var payload = JSON.stringify({
        entries: state.entries,
        chemoConfig: state.chemoConfig,
        habitsDaily: state.habitsDaily,
        largeText: state.largeText,
        activeTab: state.activeTab,
        noteDismissed: state.noteDismissed
      });
      window.AndroidBridge.saveNativeState(payload);
    } catch (e) {
      // Silencioso: localStorage sigue siendo la copia principal
    }
  }

  function hydrateFromNativeBackup() {
    if (!hasAndroidBridge() || typeof window.AndroidBridge.loadNativeState !== 'function') return;
    try {
      var hasLocal = window.localStorage.getItem(STORAGE_KEYS.entries) !== null;
      if (hasLocal) return;
      var raw = window.AndroidBridge.loadNativeState();
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;
      if (Array.isArray(parsed.entries)) {
        state.entries = parsed.entries;
        window.localStorage.setItem(STORAGE_KEYS.entries, JSON.stringify(parsed.entries));
      }
      if (parsed.chemoConfig && typeof parsed.chemoConfig === 'object') {
        state.chemoConfig = {
          lastDate: typeof parsed.chemoConfig.lastDate === 'string' ? parsed.chemoConfig.lastDate : '',
          label: typeof parsed.chemoConfig.label === 'string' ? parsed.chemoConfig.label : ''
        };
        window.localStorage.setItem(STORAGE_KEYS.chemoConfig, JSON.stringify(state.chemoConfig));
      }
      if (parsed.habitsDaily && typeof parsed.habitsDaily === 'object') {
        state.habitsDaily = parsed.habitsDaily;
        window.localStorage.setItem(STORAGE_KEYS.habitsDaily, JSON.stringify(parsed.habitsDaily));
      }
      if (typeof parsed.largeText === 'boolean') {
        state.largeText = parsed.largeText;
        window.localStorage.setItem(STORAGE_KEYS.largeText, JSON.stringify(parsed.largeText));
      }
      if (typeof parsed.noteDismissed === 'boolean') {
        state.noteDismissed = parsed.noteDismissed;
        window.localStorage.setItem(STORAGE_KEYS.noteDismissed, JSON.stringify(parsed.noteDismissed));
      }
    } catch (e) {
      // Ignorar si no hay datos previos válidos
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function pad2(num) {
    return num < 10 ? '0' + num : String(num);
  }

  function getTodayYmd() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function getNowHm() {
    var d = new Date();
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function parseYmdLocal(ymd) {
    if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null;
    var parts = ymd.split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    return new Date(y, m - 1, d);
  }

  function computeDaysBetween(fromYmd, toYmd) {
    var d1 = parseYmdLocal(fromYmd);
    var d2 = parseYmdLocal(toYmd);
    if (!d1 || !d2) return null;
    var diffMs = d2.getTime() - d1.getTime();
    var days = Math.round(diffMs / 86400000);
    if (days < 0) return null;
    return days;
  }

  function formatDateEs(ymd) {
    var d = parseYmdLocal(ymd);
    if (!d) return ymd || '';
    try {
      return d.toLocaleDateString('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (e) {
      return ymd;
    }
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function getDiscomfortInfo(score) {
    var n = Number(score);
    if (n <= 0) return { label: 'Sin molestias', cls: 'level-0' };
    if (n <= 3) return { label: 'Leve', cls: 'level-low' };
    if (n <= 6) return { label: 'Moderado', cls: 'level-mid' };
    return { label: 'Intenso', cls: 'level-high' };
  }

  function showToast(message) {
    var el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 3200);
  }

  function printSection(sectionName, jobTitle) {
    document.body.setAttribute('data-print-section', sectionName);
    if (hasAndroidBridge() && typeof window.AndroidBridge.printDocument === 'function') {
      window.AndroidBridge.printDocument(jobTitle || 'Dgaz');
    } else {
      window.print();
    }
  }

  function generateId() {
    return 'reg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  }

  function csvEscape(value) {
    var str = value === null || value === undefined ? '' : String(value);
    str = str.replace(/"/g, '""');
    return '"' + str + '"';
  }

  function downloadBlob(content, filename, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function decodeBase64Utf8(b64) {
    var binary = window.atob(b64);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    if (typeof TextDecoder !== 'undefined') {
      return new TextDecoder('utf-8').decode(bytes);
    }
    return decodeURIComponent(escape(binary));
  }

  /* ---------- Inicialización de estado ---------- */

  function loadState() {
    hydrateFromNativeBackup();

    var savedEntries = readStorage(STORAGE_KEYS.entries, []);
    state.entries = Array.isArray(savedEntries) ? savedEntries : [];

    var savedChemo = readStorage(STORAGE_KEYS.chemoConfig, { lastDate: '', label: '' });
    if (savedChemo && typeof savedChemo === 'object') {
      state.chemoConfig = {
        lastDate: typeof savedChemo.lastDate === 'string' ? savedChemo.lastDate : '',
        label: typeof savedChemo.label === 'string' ? savedChemo.label : ''
      };
    }

    var savedHabits = readStorage(STORAGE_KEYS.habitsDaily, {});
    state.habitsDaily = savedHabits && typeof savedHabits === 'object' ? savedHabits : {};

    var savedTab = readStorage(STORAGE_KEYS.activeTab, 'alimentos');
    if (['alimentos', 'menu', 'habitos', 'diario'].indexOf(savedTab) !== -1) {
      state.activeTab = savedTab;
    }

    var largeText = readStorage(STORAGE_KEYS.largeText, false);
    state.largeText = Boolean(largeText);
    applyLargeText(state.largeText);

    state.noteDismissed = Boolean(readStorage(STORAGE_KEYS.noteDismissed, false));
    applyNoteBanner();
    state.chemoEditExpanded = !state.chemoConfig.lastDate;
  }

  function applyNoteBanner() {
    var banner = document.getElementById('medical-note-banner');
    if (banner) {
      banner.hidden = state.noteDismissed;
    }
  }

  function applyLargeText(enabled) {
    state.largeText = Boolean(enabled);
    document.body.classList.toggle('large-text', state.largeText);
    var btn = document.getElementById('btn-toggle-font');
    if (btn) {
      btn.setAttribute('aria-pressed', state.largeText ? 'true' : 'false');
      btn.textContent = state.largeText ? 'A− Normal' : 'A+ Letra grande';
    }
  }

  /* ---------- Navegación por pestañas ---------- */

  function switchTab(tabName) {
    state.activeTab = tabName;
    writeStorage(STORAGE_KEYS.activeTab, tabName);

    var tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(function (btn) {
      var isTarget = btn.getAttribute('data-tab') === tabName;
      btn.classList.toggle('is-active', isTarget);
      btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    var panels = document.querySelectorAll('.tab-panel');
    panels.forEach(function (panel) {
      var isTarget = panel.id === 'panel-' + tabName;
      panel.classList.toggle('is-active', isTarget);
      panel.hidden = !isTarget;
    });

    var scrollArea = document.getElementById('app-scroll');
    if (scrollArea) scrollArea.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (tabName === 'diario') {
      renderChemoStatus();
      renderDiaryStats();
    }
  }

  /* ---------- Panel 1: Alimentos ---------- */

  function syncFoodViewButtons() {
    var btnTable = document.getElementById('btn-view-table');
    var btnCards = document.getElementById('btn-view-cards');
    if (!btnTable || !btnCards) return;
    var isTable = state.foodView === 'table';
    btnTable.className = isTable ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-ghost';
    btnTable.setAttribute('aria-pressed', isTable ? 'true' : 'false');
    btnCards.className = isTable ? 'btn btn-sm btn-ghost' : 'btn btn-sm btn-primary';
    btnCards.setAttribute('aria-pressed', isTable ? 'false' : 'true');
  }

  function populateFoodCategoryFilter() {
    var select = document.getElementById('food-category-filter');
    if (!select) return;
    DATA.foodGroups.forEach(function (group) {
      var opt = document.createElement('option');
      opt.value = group.id;
      opt.textContent = group.icon + ' ' + group.name;
      select.appendChild(opt);
    });
  }

  function getFilteredFoodGroups() {
    var q = normalizeText(state.foodSearch.trim());
    var result = [];

    DATA.foodGroups.forEach(function (group) {
      if (state.foodCategory !== 'todos' && group.id !== state.foodCategory) {
        return;
      }

      var matchedItems = group.items.filter(function (item) {
        if (state.foodStatus !== 'todos' && item.status !== state.foodStatus) {
          return false;
        }
        if (!q) return true;
        var haystack = normalizeText(group.name + ' ' + item.name + ' ' + item.detail + ' ' + (item.keywords || ''));
        return haystack.indexOf(q) !== -1;
      });

      if (matchedItems.length > 0) {
        result.push({
          id: group.id,
          name: group.name,
          icon: group.icon,
          items: matchedItems
        });
      }
    });

    return result;
  }

  function renderFoodListCell(items, statusClass) {
    if (!items.length) {
      return '<span class="food-cell-empty">—</span>';
    }
    var html = '<ul class="food-cell-list">';
    items.forEach(function (item) {
      html += '<li class="food-cell-item status-' + statusClass + '">' +
        '<strong>' + escapeHtml(item.name) + '</strong>' +
        '<span>' + escapeHtml(item.detail) + '</span>' +
        '</li>';
    });
    html += '</ul>';
    return html;
  }

  function renderFoodGuide() {
    var container = document.getElementById('food-guide-container');
    var countEl = document.getElementById('food-results-count');
    var clearBtn = document.getElementById('btn-clear-food-filters');
    if (!container) return;

    var hasFilter = Boolean(state.foodSearch.trim()) || state.foodStatus !== 'todos' || state.foodCategory !== 'todos';
    if (clearBtn) clearBtn.hidden = !hasFilter;

    var groups = getFilteredFoodGroups();
    var totalItems = groups.reduce(function (sum, g) { return sum + g.items.length; }, 0);

    if (countEl) {
      countEl.textContent = totalItems === 1
        ? 'Mostrando 1 recomendación en ' + groups.length + ' grupo.'
        : 'Mostrando ' + totalItems + ' recomendaciones en ' + groups.length + ' grupos.';
    }

    if (groups.length === 0) {
      container.innerHTML = '<div class="empty-state"><p><strong>No se encontraron alimentos con ese filtro.</strong></p><p>Prueba a borrar la búsqueda o cambiar el filtro de tolerancia.</p></div>';
      return;
    }

    if (state.foodView === 'table') {
      var tableHtml = '<div class="table-wrap"><table class="food-table">' +
        '<thead><tr>' +
        '<th class="col-group">Grupo</th>' +
        '<th class="col-green">✅ Recomendados</th>' +
        '<th class="col-amber">⚠️ Con precaución / adaptados</th>' +
        '<th class="col-red">❌ Evitar con gases o dolor</th>' +
        '</tr></thead><tbody>';

      groups.forEach(function (group) {
        var verdes = group.items.filter(function (i) { return i.status === 'recomendado'; });
        var amarillos = group.items.filter(function (i) { return i.status === 'precaucion'; });
        var rojos = group.items.filter(function (i) { return i.status === 'evitar'; });

        tableHtml += '<tr>' +
          '<td><div class="group-cell-title"><span aria-hidden="true">' + escapeHtml(group.icon) + '</span><span>' + escapeHtml(group.name) + '</span></div></td>' +
          '<td>' + renderFoodListCell(verdes, 'recomendado') + '</td>' +
          '<td>' + renderFoodListCell(amarillos, 'precaucion') + '</td>' +
          '<td>' + renderFoodListCell(rojos, 'evitar') + '</td>' +
          '</tr>';
      });

      tableHtml += '</tbody></table></div>';
      container.innerHTML = tableHtml;
    } else {
      var statusLabels = {
        recomendado: '✅ Recomendado',
        precaucion: '⚠️ Precaución',
        evitar: '❌ Evitar'
      };
      var cardsHtml = '';
      groups.forEach(function (group) {
        cardsHtml += '<div class="food-group-card">' +
          '<h3>' + escapeHtml(group.icon) + ' ' + escapeHtml(group.name) + '</h3>' +
          '<div class="food-items-grid">';
        group.items.forEach(function (item) {
          cardsHtml += '<article class="food-item-card status-' + item.status + '">' +
            '<div class="food-item-card-head">' +
            '<span class="food-item-card-name">' + escapeHtml(item.name) + '</span>' +
            '<span class="status-tag">' + statusLabels[item.status] + '</span>' +
            '</div>' +
            '<p class="food-item-card-detail">' + escapeHtml(item.detail) + '</p>' +
            '</article>';
        });
        cardsHtml += '</div></div>';
      });
      container.innerHTML = cardsHtml;
    }
  }

  /* ---------- Panel 2: Menú semanal ---------- */

  function renderMenuTips() {
    var container = document.getElementById('menu-tips-container');
    if (!container) return;
    var html = '<strong>Claves para seguir este menú:</strong><ul>';
    DATA.menuTips.forEach(function (tip) {
      html += '<li>' + escapeHtml(tip) + '</li>';
    });
    html += '</ul>';
    container.innerHTML = html;
  }

  function renderMenuDayTabs() {
    var container = document.getElementById('menu-day-tabs');
    if (!container) return;
    var todayDay = getTodayWeekdayEs();
    var html = '';
    DATA.weeklyMenu.forEach(function (dayObj) {
      var active = state.menuDay === dayObj.day ? ' is-active' : '';
      var label = dayObj.day === todayDay ? dayObj.day + ' (Hoy)' : dayObj.day;
      html += '<button type="button" class="pill-btn' + active + '" data-day="' + escapeHtml(dayObj.day) + '">' + escapeHtml(label) + '</button>';
    });
    var allActive = state.menuDay === 'todos' ? ' is-active' : '';
    html += '<button type="button" class="pill-btn' + allActive + '" data-day="todos">Toda la semana</button>';
    container.innerHTML = html;
  }

  function renderWeeklyMenu() {
    var container = document.getElementById('weekly-menu-container');
    if (!container) return;

    var daysToShow = state.menuDay === 'todos'
      ? DATA.weeklyMenu
      : DATA.weeklyMenu.filter(function (d) { return d.day === state.menuDay; });

    var html = '';
    daysToShow.forEach(function (dayObj) {
      html += '<article class="day-card">' +
        '<div class="day-card-header">' +
        '<h3>📅 ' + escapeHtml(dayObj.day) + '</h3>' +
        '<p class="day-nota">' + escapeHtml(dayObj.nota) + '</p>' +
        '</div>' +
        '<div class="meals-grid">';
      dayObj.meals.forEach(function (meal) {
        html += '<div class="meal-slot">' +
          '<div class="meal-slot-type">' + escapeHtml(meal.type) + '</div>' +
          '<p class="meal-slot-text">' + escapeHtml(meal.text) + '</p>' +
          '</div>';
      });
      html += '</div></article>';
    });

    container.innerHTML = html;
  }

  /* ---------- Panel 3: Hábitos ---------- */

  function getTodayHabitsMap() {
    var today = getTodayYmd();
    if (!state.habitsDaily[today] || typeof state.habitsDaily[today] !== 'object') {
      return {};
    }
    return state.habitsDaily[today];
  }

  function renderHabits() {
    var container = document.getElementById('habits-container');
    var progressText = document.getElementById('habits-progress-text');
    var progressBar = document.getElementById('habits-progress-bar');
    var todayLabel = document.getElementById('habits-today-date');
    if (!container) return;

    var today = getTodayYmd();
    var todayMap = getTodayHabitsMap();
    var doneCount = 0;

    if (todayLabel) {
      todayLabel.textContent = '· ' + capitalize(formatDateEs(today));
    }

    var html = '';
    DATA.habits.forEach(function (habit) {
      var isDone = Boolean(todayMap[habit.id]);
      if (isDone) doneCount++;
      html += '<article class="habit-card' + (isDone ? ' is-done' : '') + '">' +
        '<div>' +
        '<div class="habit-head">' +
        '<span class="habit-icon" aria-hidden="true">' + escapeHtml(habit.icon) + '</span>' +
        '<div>' +
        '<h3 class="habit-title">' + escapeHtml(habit.title) + '</h3>' +
        '<p class="habit-summary">' + escapeHtml(habit.summary) + '</p>' +
        '</div>' +
        '</div>' +
        '<p class="habit-details">' + escapeHtml(habit.details) + '</p>' +
        '</div>' +
        '<label class="habit-check-label">' +
        '<input type="checkbox" class="habit-checkbox" data-habit-id="' + escapeHtml(habit.id) + '"' + (isDone ? ' checked' : '') + '>' +
        '<span>' + escapeHtml(habit.checkLabel) + '</span>' +
        '</label>' +
        '</article>';
    });
    container.innerHTML = html;

    var total = DATA.habits.length;
    var pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    if (progressText) {
      progressText.textContent = doneCount + ' / ' + total + ' hábitos hoy';
    }
    if (progressBar) {
      progressBar.style.width = pct + '%';
    }
  }

  function renderWarningSigns() {
    var container = document.getElementById('warning-signs-container');
    if (!container) return;
    var html = '<h3>⚠️ Cuándo avisar de inmediato al equipo médico</h3>' +
      '<p style="margin:0 0 0.35rem;font-size:0.9rem;">Consultad con su oncólogo o acudid a urgencias si presenta alguno de estos síntomas:</p>' +
      '<ul>';
    DATA.warningSigns.forEach(function (sign) {
      html += '<li>' + escapeHtml(sign) + '</li>';
    });
    html += '</ul>';
    container.innerHTML = html;
  }

  /* ---------- Panel 4: Diario ---------- */

  function populateDiaryFormOptions() {
    var mealSelect = document.getElementById('entry-meal');
    var filterMealSelect = document.getElementById('diary-filter-meal');
    if (mealSelect) {
      DATA.diaryConfig.mealTypes.forEach(function (meal) {
        var opt = document.createElement('option');
        opt.value = meal;
        opt.textContent = meal;
        mealSelect.appendChild(opt);
      });
    }
    if (filterMealSelect) {
      DATA.diaryConfig.mealTypes.forEach(function (meal) {
        var opt = document.createElement('option');
        opt.value = meal;
        opt.textContent = meal;
        filterMealSelect.appendChild(opt);
      });
    }

    var quickFoods = document.getElementById('quick-food-chips');
    if (quickFoods) {
      var qHtml = '';
      DATA.diaryConfig.quickFoods.forEach(function (food) {
        qHtml += '<button type="button" class="chip-btn" data-quick-food="' + escapeHtml(food) + '">+ ' + escapeHtml(food) + '</button>';
      });
      quickFoods.innerHTML = qHtml;
    }

    var scaleContainer = document.getElementById('discomfort-quick-btns');
    if (scaleContainer) {
      var sHtml = '';
      for (var i = 0; i <= 10; i++) {
        var info = getDiscomfortInfo(i);
        sHtml += '<button type="button" class="scale-btn ' + info.cls + (i === 0 ? ' is-active' : '') + '" data-score="' + i + '">' + i + '</button>';
      }
      scaleContainer.innerHTML = sHtml;
    }

    renderSymptomChips();
  }

  function renderSymptomChips() {
    var container = document.getElementById('symptom-chips-container');
    if (!container) return;
    var html = '';
    DATA.diaryConfig.symptomTags.forEach(function (tag) {
      var selected = state.selectedSymptoms.indexOf(tag) !== -1;
      var goodCls = tag === 'Todo bien' ? ' chip-symptom-good' : '';
      html += '<button type="button" class="chip-btn' + goodCls + (selected ? ' is-selected' : '') + '" data-symptom="' + escapeHtml(tag) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' + escapeHtml(tag) + '</button>';
    });
    container.innerHTML = html;
  }

  function updateDiscomfortUI(score) {
    var n = Math.max(0, Math.min(10, parseInt(score, 10) || 0));
    var slider = document.getElementById('entry-discomfort');
    var badge = document.getElementById('discomfort-badge');
    var info = getDiscomfortInfo(n);

    if (slider) slider.value = String(n);
    if (badge) {
      badge.textContent = n + '/10 · ' + info.label;
      badge.className = 'discomfort-badge ' + info.cls;
    }

    var btns = document.querySelectorAll('#discomfort-quick-btns .scale-btn');
    btns.forEach(function (btn) {
      var btnScore = parseInt(btn.getAttribute('data-score'), 10);
      btn.classList.toggle('is-active', btnScore === n);
    });
  }

  function renderChemoStatus() {
    var dateInput = document.getElementById('chemo-date-input');
    var labelInput = document.getElementById('chemo-label-input');
    var badge = document.getElementById('chemo-status-badge');
    var subtitle = document.getElementById('chemo-card-subtitle');
    var toggleBtn = document.getElementById('btn-toggle-chemo-edit');
    var editBody = document.getElementById('chemo-edit-body');

    if (dateInput) dateInput.value = state.chemoConfig.lastDate || '';
    if (labelInput) labelInput.value = state.chemoConfig.label || '';

    var hasDate = Boolean(state.chemoConfig.lastDate);
    if (toggleBtn) {
      toggleBtn.hidden = !hasDate;
      toggleBtn.textContent = state.chemoEditExpanded ? 'Ocultar' : 'Cambiar';
    }
    if (editBody) {
      editBody.hidden = hasDate && !state.chemoEditExpanded;
    }
    if (subtitle) {
      subtitle.hidden = hasDate && !state.chemoEditExpanded;
    }

    if (!badge) return;
    if (!hasDate) {
      badge.textContent = 'Sin fecha guardada';
      return;
    }

    var days = computeDaysBetween(state.chemoConfig.lastDate, getTodayYmd());
    var prefix = state.chemoConfig.label ? state.chemoConfig.label + ' · ' : '';
    if (days === null) {
      badge.textContent = prefix + 'Fecha futura (' + state.chemoConfig.lastDate + ')';
    } else if (days === 0) {
      badge.textContent = prefix + 'Día 0 (hoy)';
    } else if (days === 1) {
      badge.textContent = prefix + 'Hace 1 día';
    } else {
      badge.textContent = prefix + 'Hace ' + days + ' días';
    }
  }

  function syncChemoDaysFromEntryDate(force) {
    if (chemoDaysManuallyEdited && !force) return;
    var entryDateInput = document.getElementById('entry-date');
    var chemoDaysInput = document.getElementById('entry-chemo-days');
    var hint = document.getElementById('entry-chemo-hint');
    if (!entryDateInput || !chemoDaysInput) return;

    if (!state.chemoConfig.lastDate) {
      if (hint) hint.textContent = 'Opcional. Si guardas la fecha arriba, se rellena solo.';
      if (force) chemoDaysInput.value = '';
      return;
    }

    var days = computeDaysBetween(state.chemoConfig.lastDate, entryDateInput.value);
    if (days === null) {
      chemoDaysInput.value = '';
      if (hint) hint.textContent = 'Esta fecha es anterior a la última dosis guardada. Puedes escribir los días manualmente.';
    } else {
      chemoDaysInput.value = String(days);
      if (hint) hint.textContent = 'Calculado automáticamente desde ' + state.chemoConfig.lastDate + '. Puedes modificarlo si lo necesitas.';
    }
  }

  function resetDiaryForm() {
    var form = document.getElementById('diary-form');
    if (form) form.reset();

    document.getElementById('entry-edit-id').value = '';
    document.getElementById('entry-date').value = getTodayYmd();
    document.getElementById('entry-time').value = getNowHm();
    var mealSelect = document.getElementById('entry-meal');
    if (mealSelect) mealSelect.value = getSuggestedMealByHour();
    document.getElementById('diary-form-title').textContent = '➕ Nuevo registro';
    document.getElementById('btn-submit-entry').textContent = 'Guardar registro';
    document.getElementById('btn-cancel-edit').hidden = true;

    state.selectedSymptoms = [];
    renderSymptomChips();
    updateDiscomfortUI(0);
    chemoDaysManuallyEdited = false;
    syncChemoDaysFromEntryDate(true);
  }

  function startEditEntry(id) {
    var entry = state.entries.find(function (e) { return e.id === id; });
    if (!entry) return;

    document.getElementById('entry-edit-id').value = entry.id;
    document.getElementById('entry-date').value = entry.date || getTodayYmd();
    document.getElementById('entry-time').value = entry.time || '12:00';
    document.getElementById('entry-meal').value = entry.meal || 'Comida';
    document.getElementById('entry-chemo-days').value = (entry.chemoDays !== null && entry.chemoDays !== undefined && entry.chemoDays !== '')
      ? String(entry.chemoDays)
      : '';
    document.getElementById('entry-food').value = entry.food || '';
    document.getElementById('entry-notes').value = entry.notes || '';
    document.getElementById('diary-form-title').textContent = '✏️ Editar registro';
    document.getElementById('btn-submit-entry').textContent = 'Actualizar registro';
    document.getElementById('btn-cancel-edit').hidden = false;

    state.selectedSymptoms = Array.isArray(entry.symptoms) ? entry.symptoms.slice() : [];
    renderSymptomChips();
    updateDiscomfortUI(entry.discomfort || 0);
    chemoDaysManuallyEdited = true;

    var formEl = document.getElementById('diary-form');
    if (formEl && formEl.scrollIntoView) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function getFilteredEntries() {
    var searchEl = document.getElementById('diary-filter-search');
    var minDiscomfortEl = document.getElementById('diary-filter-discomfort');
    var mealEl = document.getElementById('diary-filter-meal');

    var q = normalizeText(searchEl ? searchEl.value.trim() : '');
    var minDiscomfort = parseInt(minDiscomfortEl ? minDiscomfortEl.value : '0', 10) || 0;
    var mealFilter = mealEl ? mealEl.value : 'todos';

    return state.entries
      .filter(function (e) {
        if ((Number(e.discomfort) || 0) < minDiscomfort) return false;
        if (mealFilter !== 'todos' && e.meal !== mealFilter) return false;
        if (!q) return true;
        var haystack = normalizeText(
          (e.food || '') + ' ' +
          (e.notes || '') + ' ' +
          (e.meal || '') + ' ' +
          (Array.isArray(e.symptoms) ? e.symptoms.join(' ') : '')
        );
        return haystack.indexOf(q) !== -1;
      })
      .sort(function (a, b) {
        var keyA = (a.date || '') + 'T' + (a.time || '00:00');
        var keyB = (b.date || '') + 'T' + (b.time || '00:00');
        if (keyA < keyB) return 1;
        if (keyA > keyB) return -1;
        return 0;
      });
  }

  function renderDiaryStats() {
    var totalEl = document.getElementById('stat-total-entries');
    var avgEl = document.getElementById('stat-avg-7days');
    var highEl = document.getElementById('stat-high-days');

    var total = state.entries.length;
    if (totalEl) totalEl.textContent = String(total);

    var highCount = state.entries.filter(function (e) {
      return (Number(e.discomfort) || 0) >= 6;
    }).length;
    if (highEl) highEl.textContent = String(highCount);

    if (avgEl) {
      var today = getTodayYmd();
      var recent = state.entries.filter(function (e) {
        var days = computeDaysBetween(e.date, today);
        return days !== null && days <= 6;
      });
      if (recent.length === 0) {
        avgEl.textContent = '—';
      } else {
        var sum = recent.reduce(function (acc, e) { return acc + (Number(e.discomfort) || 0); }, 0);
        var avg = sum / recent.length;
        avgEl.textContent = avg.toFixed(1).replace('.', ',') + '/10';
      }
    }

    renderDiaryPatterns();
  }

  function renderDiaryPatterns() {
    var card = document.getElementById('diary-patterns-card');
    if (!card) return;
    if (state.entries.length < 2) {
      card.hidden = true;
      card.innerHTML = '';
      return;
    }

    // 1. Síntomas más frecuentes
    var symCounts = {};
    state.entries.forEach(function (e) {
      if (!Array.isArray(e.symptoms)) return;
      e.symptoms.forEach(function (s) {
        if (s === 'Todo bien') return;
        symCounts[s] = (symCounts[s] || 0) + 1;
      });
    });
    var topSyms = Object.keys(symCounts)
      .sort(function (a, b) { return symCounts[b] - symCounts[a]; })
      .slice(0, 3);

    var symHtml = topSyms.length > 0
      ? '<ul>' + topSyms.map(function (s) { return '<li>' + escapeHtml(s) + ' (' + symCounts[s] + ' ' + (symCounts[s] === 1 ? 'vez' : 'veces') + ')</li>'; }).join('') + '</ul>'
      : '<span>Sin síntomas negativos registrados 🎉</span>';

    // 2. Malestar según días post-quimio
    var buckets = { b1: [], b2: [], b3: [] };
    state.entries.forEach(function (e) {
      if (e.chemoDays === null || e.chemoDays === undefined || e.chemoDays === '') return;
      var d = Number(e.chemoDays);
      var m = Number(e.discomfort) || 0;
      if (d <= 3) buckets.b1.push(m);
      else if (d <= 7) buckets.b2.push(m);
      else buckets.b3.push(m);
    });
    function avgText(arr) {
      if (!arr.length) return null;
      var s = arr.reduce(function (a, b) { return a + b; }, 0);
      return (s / arr.length).toFixed(1).replace('.', ',') + '/10 (' + arr.length + ')';
    }
    var bucketItems = [];
    var a1 = avgText(buckets.b1); if (a1) bucketItems.push('<li>Días 0–3: ' + a1 + '</li>');
    var a2 = avgText(buckets.b2); if (a2) bucketItems.push('<li>Días 4–7: ' + a2 + '</li>');
    var a3 = avgText(buckets.b3); if (a3) bucketItems.push('<li>Días 8+: ' + a3 + '</li>');
    var bucketHtml = bucketItems.length > 0
      ? '<ul>' + bucketItems.join('') + '</ul>'
      : '<span>Apunta los días tras la quimio para ver la evolución.</span>';

    // 3. Últimas comidas con malestar >= 6
    var highEntries = state.entries
      .filter(function (e) { return (Number(e.discomfort) || 0) >= 6; })
      .sort(function (a, b) {
        var kA = (a.date || '') + 'T' + (a.time || '00:00');
        var kB = (b.date || '') + 'T' + (b.time || '00:00');
        return kA < kB ? 1 : (kA > kB ? -1 : 0);
      })
      .slice(0, 3);
    var highHtml = highEntries.length > 0
      ? '<ul>' + highEntries.map(function (e) {
          var shortFood = (e.food || '').length > 42 ? (e.food || '').slice(0, 42) + '…' : (e.food || '');
          return '<li>' + escapeHtml(shortFood) + ' (' + escapeHtml(e.discomfort) + '/10)</li>';
        }).join('') + '</ul>'
      : '<span>Ninguna comida con malestar alto (≥ 6/10).</span>';

    card.innerHTML = '<h3>🔎 Patrones detectados (orientativo)</h3>' +
      '<div class="patterns-grid">' +
      '<div class="pattern-block"><strong>Síntomas más frecuentes</strong>' + symHtml + '</div>' +
      '<div class="pattern-block"><strong>Malestar por días post-quimio</strong>' + bucketHtml + '</div>' +
      '<div class="pattern-block"><strong>Comidas recientes con malestar ≥ 6</strong>' + highHtml + '</div>' +
      '</div>';
    card.hidden = false;
  }

  function renderDiaryList() {
    var listEl = document.getElementById('diary-list');
    var emptyEl = document.getElementById('diary-empty-state');
    if (!listEl) return;

    var entries = getFilteredEntries();
    if (entries.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    var grouped = {};
    var dateOrder = [];
    entries.forEach(function (e) {
      var key = e.date || 'Sin fecha';
      if (!grouped[key]) {
        grouped[key] = [];
        dateOrder.push(key);
      }
      grouped[key].push(e);
    });

    var html = '';
    dateOrder.forEach(function (dateKey) {
      html += '<div class="diary-day-group">' +
        '<h3 class="diary-day-heading">' + escapeHtml(capitalize(formatDateEs(dateKey))) + '</h3>';

      grouped[dateKey].forEach(function (entry) {
        var info = getDiscomfortInfo(entry.discomfort || 0);
        var chemoBadge = '';
        if (entry.chemoDays !== null && entry.chemoDays !== undefined && entry.chemoDays !== '') {
          chemoBadge = '<span class="chemo-day-pill">Día +' + escapeHtml(entry.chemoDays) + ' post-quimio</span>';
        }

        var symptomsHtml = '';
        if (Array.isArray(entry.symptoms) && entry.symptoms.length > 0) {
          symptomsHtml = '<div class="diary-entry-symptoms">';
          entry.symptoms.forEach(function (sym) {
            var goodCls = sym === 'Todo bien' ? ' is-good' : '';
            symptomsHtml += '<span class="symptom-pill' + goodCls + '">' + escapeHtml(sym) + '</span>';
          });
          symptomsHtml += '</div>';
        }

        var notesHtml = entry.notes
          ? '<p class="diary-entry-notes">Nota: ' + escapeHtml(entry.notes) + '</p>'
          : '';

        html += '<article class="diary-entry-card">' +
          '<div class="diary-entry-top">' +
          '<div class="diary-entry-meta">' +
          '<span class="meal-pill">' + escapeHtml(entry.meal || 'Comida') + '</span>' +
          '<span class="entry-time">' + escapeHtml(entry.time || '') + '</span>' +
          chemoBadge +
          '</div>' +
          '<span class="discomfort-badge ' + info.cls + '">' + escapeHtml(entry.discomfort) + '/10 · ' + escapeHtml(info.label) + '</span>' +
          '</div>' +
          '<p class="diary-entry-food">' + escapeHtml(entry.food) + '</p>' +
          symptomsHtml +
          notesHtml +
          '<div class="diary-entry-actions no-print">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-edit-id="' + escapeHtml(entry.id) + '">✏️ Editar</button>' +
          '<button type="button" class="btn btn-sm btn-danger" data-delete-id="' + escapeHtml(entry.id) + '">🗑️ Borrar</button>' +
          '</div>' +
          '</article>';
      });

      html += '</div>';
    });

    listEl.innerHTML = html;
  }

  function buildShareSummary() {
    var lines = ['📋 Resumen - Dgaz'];
    if (state.chemoConfig.lastDate) {
      var daysNow = computeDaysBetween(state.chemoConfig.lastDate, getTodayYmd());
      var labelPart = state.chemoConfig.label ? ' (' + state.chemoConfig.label + ')' : '';
      if (daysNow !== null) {
        lines.push('💉 Última quimio: ' + state.chemoConfig.lastDate + labelPart + ' — hace ' + daysNow + ' días');
      } else {
        lines.push('💉 Última quimio: ' + state.chemoConfig.lastDate + labelPart);
      }
    }

    var sorted = getFilteredEntries().slice(0, 15);
    if (sorted.length === 0) {
      lines.push('', 'Aún no hay registros en el diario.');
      return lines.join('\n');
    }

    lines.push('', 'Últimos registros:');
    sorted.forEach(function (e) {
      var info = getDiscomfortInfo(e.discomfort || 0);
      var chemoPart = (e.chemoDays !== null && e.chemoDays !== undefined && e.chemoDays !== '')
        ? ' [Día +' + e.chemoDays + ']'
        : '';
      lines.push('• ' + (e.date || '') + ' ' + (e.time || '') + ' · ' + (e.meal || '') + chemoPart);
      lines.push('  Comida: ' + (e.food || ''));
      lines.push('  Malestar: ' + (e.discomfort || 0) + '/10 (' + info.label + ')' + (Array.isArray(e.symptoms) && e.symptoms.length ? ' · ' + e.symptoms.join(', ') : ''));
      if (e.notes) {
        lines.push('  Nota: ' + e.notes);
      }
    });

    return lines.join('\n');
  }

  function shareDiarySummary() {
    var text = buildShareSummary();
    if (hasAndroidBridge() && typeof window.AndroidBridge.shareText === 'function') {
      window.AndroidBridge.shareText('Resumen Dgaz', text);
      return;
    }
    if (navigator.share) {
      navigator.share({ title: 'Resumen Dgaz', text: text }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('Resumen copiado al portapapeles.');
      }).catch(function () {
        showToast('No se pudo copiar el resumen.');
      });
    } else {
      showToast('Función de compartir no disponible.');
    }
  }

  function exportDiaryCsv() {
    if (state.entries.length === 0) {
      showToast('No hay registros para exportar.');
      return;
    }
    var sorted = state.entries.slice().sort(function (a, b) {
      var keyA = (a.date || '') + 'T' + (a.time || '00:00');
      var keyB = (b.date || '') + 'T' + (b.time || '00:00');
      if (keyA < keyB) return -1;
      if (keyA > keyB) return 1;
      return 0;
    });

    var header = [
      'Fecha',
      'Hora',
      'Momento',
      'Dias_desde_quimio',
      'Malestar_0_10',
      'Nivel',
      'Comida',
      'Sintomas',
      'Notas'
    ].map(csvEscape).join(';');

    var lines = [header];
    sorted.forEach(function (e) {
      var info = getDiscomfortInfo(e.discomfort || 0);
      lines.push([
        e.date || '',
        e.time || '',
        e.meal || '',
        (e.chemoDays !== null && e.chemoDays !== undefined) ? e.chemoDays : '',
        e.discomfort !== undefined ? e.discomfort : 0,
        info.label,
        e.food || '',
        Array.isArray(e.symptoms) ? e.symptoms.join(', ') : '',
        e.notes || ''
      ].map(csvEscape).join(';'));
    });

    var bom = '\uFEFF';
    var filename = 'dgaz-diario-' + getTodayYmd() + '.csv';
    var content = bom + lines.join('\r\n');

    if (hasAndroidBridge() && typeof window.AndroidBridge.shareFile === 'function') {
      window.AndroidBridge.shareFile(filename, content, 'text/csv');
    } else {
      downloadBlob(content, filename, 'text/csv;charset=utf-8;');
      showToast('Archivo CSV descargado.');
    }
  }

  function exportBackupJson() {
    var payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      chemoConfig: state.chemoConfig,
      entries: state.entries,
      habitsDaily: state.habitsDaily
    };
    var filename = 'dgaz-copia-' + getTodayYmd() + '.json';
    var content = JSON.stringify(payload, null, 2);

    if (hasAndroidBridge() && typeof window.AndroidBridge.shareFile === 'function') {
      window.AndroidBridge.shareFile(filename, content, 'application/json');
    } else {
      downloadBlob(content, filename, 'application/json;charset=utf-8;');
      showToast('Copia de seguridad descargada.');
    }
  }

  function restoreFromJsonText(jsonText) {
    try {
      var parsed = JSON.parse(String(jsonText || ''));
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.entries)) {
        showToast('El archivo no es una copia válida.');
        return;
      }
      var confirmed = window.confirm(
        '¿Quieres restaurar ' + parsed.entries.length + ' registros? Esto reemplazará los datos actuales guardados en este dispositivo.'
      );
      if (!confirmed) return;

      state.entries = parsed.entries;
      if (parsed.chemoConfig && typeof parsed.chemoConfig === 'object') {
        state.chemoConfig = {
          lastDate: typeof parsed.chemoConfig.lastDate === 'string' ? parsed.chemoConfig.lastDate : '',
          label: typeof parsed.chemoConfig.label === 'string' ? parsed.chemoConfig.label : ''
        };
      }
      if (parsed.habitsDaily && typeof parsed.habitsDaily === 'object') {
        state.habitsDaily = parsed.habitsDaily;
      }

      writeStorage(STORAGE_KEYS.entries, state.entries);
      writeStorage(STORAGE_KEYS.chemoConfig, state.chemoConfig);
      writeStorage(STORAGE_KEYS.habitsDaily, state.habitsDaily);

      renderChemoStatus();
      renderHabits();
      renderDiaryStats();
      renderDiaryList();
      syncChemoDaysFromEntryDate(true);
      showToast('Copia restaurada correctamente.');
    } catch (err) {
      showToast('No se pudo leer el archivo JSON.');
    }
  }

  function importBackupJson(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      restoreFromJsonText(reader.result);
    };
    reader.readAsText(file, 'utf-8');
  }

  /* ---------- Hooks para Android ---------- */

  window.__onAndroidImportJson = function (b64) {
    try {
      var text = decodeBase64Utf8(b64);
      restoreFromJsonText(text);
    } catch (e) {
      showToast('No se pudo decodificar la copia JSON.');
    }
  };

  window.__onAndroidBack = function () {
    var editId = document.getElementById('entry-edit-id');
    if (editId && editId.value) {
      resetDiaryForm();
      showToast('Edición cancelada.');
      return true;
    }
    if (state.activeTab !== 'alimentos') {
      switchTab('alimentos');
      return true;
    }
    return false;
  };

  /* ---------- Enlace de eventos ---------- */

  function bindEvents() {
    var updateRow = document.getElementById('android-update-row');
    var versionLabel = document.getElementById('app-version-label');
    var checkUpdatesBtn = document.getElementById('btn-check-updates');
    if (hasAndroidBridge() && updateRow && checkUpdatesBtn) {
      updateRow.hidden = false;
      if (versionLabel && typeof window.AndroidBridge.getAppVersion === 'function') {
        versionLabel.textContent = 'Dgaz v' + window.AndroidBridge.getAppVersion();
      }
      checkUpdatesBtn.addEventListener('click', function () {
        if (typeof window.AndroidBridge.checkForUpdates === 'function') {
          window.AndroidBridge.checkForUpdates();
        }
      });
    }

    document.getElementById('btn-toggle-font').addEventListener('click', function () {
      var next = !document.body.classList.contains('large-text');
      applyLargeText(next);
      writeStorage(STORAGE_KEYS.largeText, next);
    });

    document.getElementById('btn-dismiss-note').addEventListener('click', function () {
      state.noteDismissed = true;
      applyNoteBanner();
      writeStorage(STORAGE_KEYS.noteDismissed, true);
    });

    document.getElementById('btn-clear-food-filters').addEventListener('click', function () {
      state.foodSearch = '';
      state.foodStatus = 'todos';
      state.foodCategory = 'todos';
      document.getElementById('food-search').value = '';
      document.getElementById('food-category-filter').value = 'todos';
      document.querySelectorAll('#food-status-filters .pill-btn').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-status') === 'todos');
      });
      renderFoodGuide();
    });

    document.getElementById('btn-toggle-chemo-edit').addEventListener('click', function () {
      state.chemoEditExpanded = !state.chemoEditExpanded;
      renderChemoStatus();
    });

    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    document.getElementById('food-search').addEventListener('input', function (e) {
      state.foodSearch = e.target.value;
      renderFoodGuide();
    });

    document.getElementById('food-category-filter').addEventListener('change', function (e) {
      state.foodCategory = e.target.value;
      renderFoodGuide();
    });

    document.getElementById('food-status-filters').addEventListener('click', function (e) {
      var btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.foodStatus = btn.getAttribute('data-status');
      document.querySelectorAll('#food-status-filters .pill-btn').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      renderFoodGuide();
    });

    document.getElementById('btn-view-table').addEventListener('click', function () {
      state.foodView = 'table';
      syncFoodViewButtons();
      renderFoodGuide();
    });
    document.getElementById('btn-view-cards').addEventListener('click', function () {
      state.foodView = 'cards';
      syncFoodViewButtons();
      renderFoodGuide();
    });

    document.getElementById('btn-print-alimentos').addEventListener('click', function () {
      printSection('alimentos', 'Tabla de Alimentos - Dgaz');
    });

    document.getElementById('menu-day-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.menuDay = btn.getAttribute('data-day');
      renderMenuDayTabs();
      renderWeeklyMenu();
    });

    document.getElementById('btn-print-menu').addEventListener('click', function () {
      printSection('menu', 'Menú Semanal - Dgaz');
    });

    document.getElementById('habits-container').addEventListener('change', function (e) {
      var cb = e.target.closest('.habit-checkbox');
      if (!cb) return;
      var habitId = cb.getAttribute('data-habit-id');
      var today = getTodayYmd();
      if (!state.habitsDaily[today] || typeof state.habitsDaily[today] !== 'object') {
        state.habitsDaily[today] = {};
      }
      state.habitsDaily[today][habitId] = cb.checked;
      writeStorage(STORAGE_KEYS.habitsDaily, state.habitsDaily);
      renderHabits();
    });

    document.getElementById('btn-reset-habits').addEventListener('click', function () {
      var today = getTodayYmd();
      state.habitsDaily[today] = {};
      writeStorage(STORAGE_KEYS.habitsDaily, state.habitsDaily);
      renderHabits();
      showToast('Checklist de hoy reiniciado.');
    });

    document.getElementById('btn-save-chemo').addEventListener('click', function () {
      var dateVal = document.getElementById('chemo-date-input').value;
      var labelVal = document.getElementById('chemo-label-input').value.trim();
      if (!dateVal) {
        showToast('Selecciona la fecha de la última dosis.');
        return;
      }
      state.chemoConfig = { lastDate: dateVal, label: labelVal };
      state.chemoEditExpanded = false;
      writeStorage(STORAGE_KEYS.chemoConfig, state.chemoConfig);
      renderChemoStatus();
      chemoDaysManuallyEdited = false;
      syncChemoDaysFromEntryDate(true);
      showToast('Fecha de quimioterapia guardada.');
    });

    document.getElementById('btn-clear-chemo').addEventListener('click', function () {
      state.chemoConfig = { lastDate: '', label: '' };
      state.chemoEditExpanded = true;
      writeStorage(STORAGE_KEYS.chemoConfig, state.chemoConfig);
      renderChemoStatus();
      syncChemoDaysFromEntryDate(true);
      showToast('Fecha de quimioterapia quitada.');
    });

    document.getElementById('entry-date').addEventListener('change', function () {
      syncChemoDaysFromEntryDate(false);
    });

    document.getElementById('entry-chemo-days').addEventListener('input', function () {
      chemoDaysManuallyEdited = true;
    });

    document.getElementById('quick-food-chips').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip-btn');
      if (!btn) return;
      var food = btn.getAttribute('data-quick-food');
      var textarea = document.getElementById('entry-food');
      var current = textarea.value.trim();
      textarea.value = current ? current + ', ' + food : food;
      textarea.focus();
    });

    document.getElementById('entry-discomfort').addEventListener('input', function (e) {
      updateDiscomfortUI(e.target.value);
    });

    document.getElementById('discomfort-quick-btns').addEventListener('click', function (e) {
      var btn = e.target.closest('.scale-btn');
      if (!btn) return;
      updateDiscomfortUI(btn.getAttribute('data-score'));
    });

    document.getElementById('symptom-chips-container').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip-btn');
      if (!btn) return;
      var tag = btn.getAttribute('data-symptom');
      var idx = state.selectedSymptoms.indexOf(tag);
      if (idx === -1) {
        if (tag === 'Todo bien') {
          state.selectedSymptoms = ['Todo bien'];
        } else {
          state.selectedSymptoms = state.selectedSymptoms.filter(function (s) { return s !== 'Todo bien'; });
          state.selectedSymptoms.push(tag);
        }
      } else {
        state.selectedSymptoms.splice(idx, 1);
      }
      renderSymptomChips();
    });

    document.getElementById('btn-cancel-edit').addEventListener('click', function () {
      resetDiaryForm();
    });

    document.getElementById('diary-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var editId = document.getElementById('entry-edit-id').value;
      var date = document.getElementById('entry-date').value;
      var time = document.getElementById('entry-time').value;
      var meal = document.getElementById('entry-meal').value;
      var chemoDaysRaw = document.getElementById('entry-chemo-days').value.trim();
      var food = document.getElementById('entry-food').value.trim();
      var discomfort = parseInt(document.getElementById('entry-discomfort').value, 10) || 0;
      var notes = document.getElementById('entry-notes').value.trim();

      if (!food) {
        showToast('Escribe qué se ha comido antes de guardar.');
        return;
      }

      var chemoDays = chemoDaysRaw === '' ? null : Math.max(0, parseInt(chemoDaysRaw, 10) || 0);

      var record = {
        id: editId || generateId(),
        date: date,
        time: time,
        meal: meal,
        chemoDays: chemoDays,
        food: food,
        discomfort: discomfort,
        symptoms: state.selectedSymptoms.slice(),
        notes: notes
      };

      if (editId) {
        var idx = state.entries.findIndex(function (item) { return item.id === editId; });
        if (idx !== -1) {
          state.entries[idx] = record;
        }
        showToast('Registro actualizado.');
      } else {
        state.entries.push(record);
        showToast('Registro guardado en el diario.');
      }

      writeStorage(STORAGE_KEYS.entries, state.entries);
      resetDiaryForm();
      renderDiaryStats();
      renderDiaryList();
    });

    document.getElementById('diary-filter-search').addEventListener('input', renderDiaryList);
    document.getElementById('diary-filter-discomfort').addEventListener('change', renderDiaryList);
    document.getElementById('diary-filter-meal').addEventListener('change', renderDiaryList);

    document.getElementById('diary-list').addEventListener('click', function (e) {
      var editBtn = e.target.closest('[data-edit-id]');
      if (editBtn) {
        startEditEntry(editBtn.getAttribute('data-edit-id'));
        return;
      }
      var delBtn = e.target.closest('[data-delete-id]');
      if (delBtn) {
        var id = delBtn.getAttribute('data-delete-id');
        if (window.confirm('¿Borrar este registro del diario?')) {
          state.entries = state.entries.filter(function (item) { return item.id !== id; });
          writeStorage(STORAGE_KEYS.entries, state.entries);
          renderDiaryStats();
          renderDiaryList();
          showToast('Registro borrado.');
        }
      }
    });

    document.getElementById('btn-share-summary').addEventListener('click', shareDiarySummary);
    document.getElementById('btn-print-diario').addEventListener('click', function () {
      printSection('diario', 'Diario Digestivo - Dgaz');
    });
    document.getElementById('btn-export-csv').addEventListener('click', exportDiaryCsv);
    document.getElementById('btn-export-json').addEventListener('click', exportBackupJson);

    var importInput = document.getElementById('import-json-input');
    document.getElementById('btn-import-json').addEventListener('click', function () {
      if (hasAndroidBridge() && typeof window.AndroidBridge.requestImportJson === 'function') {
        window.AndroidBridge.requestImportJson();
        return;
      }
      importInput.value = '';
      importInput.click();
    });
    importInput.addEventListener('change', function (e) {
      if (e.target.files && e.target.files[0]) {
        importBackupJson(e.target.files[0]);
      }
    });
  }

  /* ---------- Arranque ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    populateFoodCategoryFilter();
    populateDiaryFormOptions();
    syncFoodViewButtons();
    renderFoodGuide();
    renderMenuTips();
    renderMenuDayTabs();
    renderWeeklyMenu();
    renderHabits();
    renderWarningSigns();
    renderChemoStatus();
    resetDiaryForm();
    renderDiaryStats();
    renderDiaryList();
    switchTab(state.activeTab);
    bindEvents();
  });
})();
