/* Haunted Habits — habit tracker logic.
 * Single-page app, no backend. All state in localStorage under STORAGE_KEY.
 * Dates are local-time YYYY-MM-DD strings so streaks never shift across timezones.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'haunted-habits-v1';
  var DAY_MS = 24 * 60 * 60 * 1000;

  /* ---------- icons: hand-drawn inline SVGs, no external assets ---------- */
  var ICONS = {
    ghost: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c-4.1 0-7 2.9-7 6.8v9.2l2.3-1.9 2.4 1.9 2.3-1.9 2.3 1.9 2.4-1.9 2.3 1.9V9.3c0-3.9-2.9-6.8-7-6.8z"/><circle cx="9.2" cy="10" r="1.3" fill="#160b24"/><circle cx="14.8" cy="10" r="1.3" fill="#160b24"/></svg>',
    pumpkin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 5.5c-4.9 0-8.5 3-8.5 7.2 0 4.4 3.8 7.3 8.5 7.3s8.5-2.9 8.5-7.3c0-4.2-3.6-7.2-8.5-7.2z"/><rect x="11" y="2" width="2.4" height="4" rx="1" fill="#7ee787"/><circle cx="9.4" cy="12.4" r="1.1" fill="#160b24"/><circle cx="14.6" cy="12.4" r="1.1" fill="#160b24"/><path d="M9.5 15.5h5l-2.5 1.8z" fill="#160b24"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>',
    bat: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 8c-1.5-2.5-4-3.5-8-2 .5 2.5 2 4 4.5 4.5C8 13 9.5 14.5 12 14.5S16 13 15.5 10.5C18 10 19.5 8.5 20 6c-4-1.5-6.5-.5-8 2z"/><circle cx="10.4" cy="9.6" r=".9" fill="#160b24"/><circle cx="13.6" cy="9.6" r=".9" fill="#160b24"/></svg>',
    candle: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1.6 1.9 2.4 3.2 2.4 4.6a2.4 2.4 0 1 1-4.8 0C9.6 5.2 10.4 3.9 12 2z"/><rect x="9" y="9.5" width="6" height="10" rx="1"/><rect x="7.5" y="19.5" width="9" height="2" rx="1"/></svg>',
    spider: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="14" r="4.5" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="2.6" fill="currentColor" stroke="none"/><path d="M8 11 4 8M8 13 3.5 13M8.5 15.5 5 18M16 11l4-3M16 13l4.5.5M15.5 15.5 19 18"/></svg>',
    skull: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c-4.7 0-8 3.2-8 7.8 0 2.9 1.6 5 3.6 5.9v3.3c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5v-3.3c2-.9 3.6-3 3.6-5.9 0-4.6-3.3-7.8-8-7.8z"/><circle cx="8.8" cy="10.6" r="1.9" fill="#160b24"/><circle cx="15.2" cy="10.6" r="1.9" fill="#160b24"/><path d="M12 13.5 10.8 16h2.4z" fill="#160b24"/></svg>',
    potion: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.5 2h3v3.5l3.2 5.2c.5.9.8 1.7.8 2.6a6 6 0 1 1-12 0c0-.9.3-1.7.8-2.6L9.5 5.5V2z"/><rect x="9" y="12.5" width="6" height="2.4" rx="1" fill="#160b24" opacity=".55"/></svg>'
  };
  var ICON_ORDER = ['ghost', 'pumpkin', 'moon', 'bat', 'candle', 'spider', 'skull', 'potion'];

  /* ---------- date helpers (local time) ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dateStr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayStr() { return dateStr(new Date()); }
  function addDays(d, n) { var c = new Date(d); c.setDate(c.getDate() + n); return c; }
  function parseDate(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }

  /** Monday of the week containing `d` (weeks start Monday). */
  function mondayOf(d) {
    var day = d.getDay(); // 0 Sun .. 6 Sat
    return addDays(d, day === 0 ? -6 : 1 - day);
  }

  /* ---------- state ---------- */
  function seedHabits() {
    var t = todayStr();
    var y = dateStr(addDays(new Date(), -1));
    return [
      { id: uid(), name: 'Read 20 pages before midnight', icon: 'moon', createdAt: t,
        completions: (function (o) { o[t] = true; o[y] = true; return o; })({}) },
      { id: uid(), name: 'Walk the graveyard loop (30 min)', icon: 'ghost', createdAt: t,
        completions: (function (o) { o[t] = true; return o; })({}) },
      { id: uid(), name: 'Drink 6 glasses of water', icon: 'potion', createdAt: t,
        completions: {} }
    ];
  }

  function uid() {
    return 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.habits)) return null;
      return data;
    } catch (e) {
      return null;
    }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked: app still works in-memory */ }
  }

  var state = load() || { habits: seedHabits() };
  if (!load()) save(); // first run: persist the seed so reload is stable

  /* ---------- streaks & stats ---------- */
  function isDone(habit, ds) { return !!habit.completions[ds]; }

  /** Current streak: consecutive done days ending today, or yesterday if today is not done yet. */
  function currentStreak(habit) {
    var d = new Date();
    if (!isDone(habit, dateStr(d))) d = addDays(d, -1);
    var n = 0;
    while (isDone(habit, dateStr(d))) { n++; d = addDays(d, -1); }
    return n;
  }

  /** Best streak ever, scanning back at most 366 days. */
  function bestStreak(habit) {
    var best = 0, run = 0, d = new Date();
    for (var i = 0; i < 366; i++) {
      if (isDone(habit, dateStr(d))) { run++; if (run > best) best = run; }
      else run = 0;
      d = addDays(d, -1);
    }
    return best;
  }

  function totalCheckins(habit) { return Object.keys(habit.completions).filter(function (k) { return habit.completions[k]; }).length; }

  /* ---------- DOM ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var habitListEl = $('habitList');
  var template = $('habitTemplate');
  var selectedIcon = 'ghost';

  function fmtDay(d) {
    return d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  }

  function renderHeader() {
    var today = new Date();
    $('todayLabel').textContent = fmtDay(today);
    var mon = mondayOf(today), sun = addDays(mon, 6);
    $('weekRange').textContent = mon.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) +
      ' – ' + sun.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  function renderStats() {
    var today = todayStr();
    var doneToday = state.habits.filter(function (h) { return isDone(h, today); }).length;
    $('statDoneToday').textContent = doneToday + '/' + state.habits.length;

    var mon = mondayOf(new Date()), total = 0, done = 0;
    state.habits.forEach(function (h) {
      for (var i = 0; i < 7; i++) {
        var ds = dateStr(addDays(mon, i));
        if (ds > today) continue;
        total++;
        if (isDone(h, ds)) done++;
      }
    });
    var pct = total ? Math.round(done / total * 100) : 0;
    $('statWeekPct').textContent = pct + '%';
    $('weekFill').style.width = pct + '%';
    $('weekText').textContent = state.habits.length
      ? done + ' of ' + total + ' habit-days completed this week.'
      : 'Summon a habit to start your week.';

    $('statBestStreak').textContent = state.habits.reduce(function (m, h) { return Math.max(m, bestStreak(h)); }, 0);
    $('statTotal').textContent = state.habits.reduce(function (s, h) { return s + totalCheckins(h); }, 0);
  }

  function renderIconPicker() {
    var picker = $('iconPicker');
    picker.innerHTML = '';
    ICON_ORDER.forEach(function (name) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'icon-opt';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', name === selectedIcon ? 'true' : 'false');
      b.setAttribute('aria-label', name + ' icon');
      b.title = name;
      b.innerHTML = ICONS[name];
      b.addEventListener('click', function () {
        selectedIcon = name;
        renderIconPicker();
      });
      picker.appendChild(b);
    });
  }

  function renderHabits() {
    habitListEl.innerHTML = '';
    var today = todayStr();
    var mon = mondayOf(new Date());
    var days = [];
    for (var i = 0; i < 7; i++) days.push(addDays(mon, i));

    $('habitCount').textContent = state.habits.length ? state.habits.length + (state.habits.length === 1 ? ' habit' : ' habits') : '';
    $('emptyState').hidden = state.habits.length > 0;

    state.habits.forEach(function (habit) {
      var node = template.content.cloneNode(true);
      var card = node.querySelector('.habit-card');
      card.querySelector('.habit-icon').innerHTML = ICONS[habit.icon] || ICONS.ghost;
      card.querySelector('.habit-name').textContent = habit.name;
      var streak = currentStreak(habit), best = bestStreak(habit);
      var meta = card.querySelector('.habit-meta');
      meta.innerHTML = '';
      var b = document.createElement('b');
      b.textContent = streak + (streak === 1 ? ' day' : ' days') + ' streak';
      meta.appendChild(b);
      meta.appendChild(document.createTextNode(' · best ' + best + ' · ' + totalCheckins(habit) + ' check-ins'));

      var todayBtn = card.querySelector('.btn-today');
      var doneToday = isDone(habit, today);
      todayBtn.setAttribute('aria-pressed', doneToday ? 'true' : 'false');
      todayBtn.querySelector('.btn-today-label').textContent = doneToday ? 'Done today ✓' : 'Done today';
      todayBtn.addEventListener('click', function () { toggleDay(habit.id, today); });

      card.querySelector('.btn-delete').addEventListener('click', function () {
        if (window.confirm('Banish "' + habit.name + '"? Its streaks and history will be gone.')) {
          deleteHabit(habit.id);
        }
      });

      var weekEl = card.querySelector('.habit-week');
      days.forEach(function (d) {
        var ds = dateStr(d);
        var cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'day-cell';
        if (ds === today) cell.classList.add('today');
        if (ds > today) cell.classList.add('future');
        if (isDone(habit, ds)) cell.classList.add('done');
        cell.setAttribute('aria-label', (isDone(habit, ds) ? 'Undo ' : 'Mark done ') + habit.name + ' on ' + fmtDay(d));
        cell.innerHTML =
          '<span class="day-letter">' + d.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2) + '</span>' +
          '<span class="day-num">' + d.getDate() + '</span>' +
          '<span class="day-dot">' + (isDone(habit, ds) ? '✓' : '·') + '</span>';
        if (ds <= today) {
          cell.addEventListener('click', function () { toggleDay(habit.id, ds); });
        }
        weekEl.appendChild(cell);
      });

      habitListEl.appendChild(node);
    });
  }

  function render() { renderHeader(); renderStats(); renderHabits(); }

  /* ---------- actions ---------- */
  function toggleDay(habitId, ds) {
    var h = state.habits.find(function (x) { return x.id === habitId; });
    if (!h) return;
    if (h.completions[ds]) delete h.completions[ds];
    else h.completions[ds] = true;
    save();
    render();
  }

  function deleteHabit(habitId) {
    state.habits = state.habits.filter(function (h) { return h.id !== habitId; });
    save();
    render();
  }

  function addHabit(name, icon) {
    state.habits.push({ id: uid(), name: name, icon: icon, createdAt: todayStr(), completions: {} });
    save();
    render();
  }

  /* ---------- wire up ---------- */
  $('addForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('habitName').value.trim();
    if (!name) return;
    addHabit(name, selectedIcon);
    $('habitName').value = '';
    $('habitName').focus();
  });

  $('resetBtn').addEventListener('click', function () {
    if (window.confirm('Reset everything? All habits and streaks will be wiped from this browser.')) {
      state = { habits: [] };
      save();
      render();
    }
  });

  $('seedBtn').addEventListener('click', function () {
    state = { habits: seedHabits() };
    save();
    render();
  });

  renderIconPicker();
  render();
})();
