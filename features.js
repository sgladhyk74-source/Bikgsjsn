(function() {
  var EUR_RATE = 48.03;

  function fmt(n) {
    return Math.round(n).toLocaleString('uk-UA') + ' ₴';
  }

  function fetchEurRate(cb) {
    fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=EUR&json')
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (d && d[0] && d[0].rate) {
          EUR_RATE = Number(d[0].rate);
          window.EUR_RATE = EUR_RATE;
          if (window.rebuildApp) window.rebuildApp();
          if (cb) cb();
        }
      })
      .catch(function() {});
  }

  function getAppData() {
    var st = window.state || {};
    return { journal: st.journal || [], debts: st.debts || [], checklist: st.checklist || [], database: st.raw || {} };
  }

  function ensureContainer() {
    return document.getElementById('features-home-slot');
  }

  function renderPlanExtra() {
    var el = document.getElementById('plan-extra');
    var st = window.state;
    if (!el || !st || !st.loaded) return;
    var m = st.activePlanMonth;
    var cats = {}, who = { husband: 0, wife: 0 };
    st.journal.forEach(function(j) {
      var p = String(j.date).split('.');
      var jm = p[2] === '2027' ? Number(p[1]) : 0;
      if (j.type !== 'expense' || jm !== m) return;
      cats[j.category] = (cats[j.category] || 0) + Number(j.amount);
      if (j.actor in who) who[j.actor] += Number(j.amount);
    });
    var rows = Object.keys(cats).sort(function(a, b) { return cats[b] - cats[a]; }).map(function(k) {
      return '<div class="row"><span>' + String(k).replace(/</g, '&lt;') + '</span><b>' + fmt(cats[k]) + '</b></div>';
    }).join('');

    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var events = [];
    st.checklist.forEach(function(c) {
      if (c.done) return;
      var p = c.date.split('.');
      var d = new Date(2027, p[1] - 1, Number(p[0]));
      events.push({ d: d < today ? today : d, v: -(c.amount - c.paidAmount) });
    });
    for (var i = 1; i <= 11; i++) {
      var plan = window.getMonthStats(i).plan;
      [7, 10, 22, 25].forEach(function(day) {
        var d = new Date(2027, i - 1, day);
        if (d > today) events.push({ d: d, v: (plan.income - plan.house) / 4 });
      });
    }
    events.sort(function(a, b) { return a.d - b.d || b.v - a.v; });
    var bal = window.getCash(), low = {};
    events.forEach(function(e) {
      bal += e.v;
      var k = e.d.getMonth() + 1;
      if (!low[k] || bal < low[k].v) low[k] = { v: bal, d: e.d };
    });
    var forecast = Object.keys(low).map(function(k) {
      var x = low[k];
      return '<div class="row"><span>' + window.MONTHS[k] + ' · ' + x.d.getDate() + ' числа</span><b class="' + (x.v < 0 ? 'red' : 'green') + '">' + fmt(x.v) + '</b></div>';
    }).join('');

    el.innerHTML = '<div class="card"><b>Витрати: ' + window.MONTHS[m] + '</b>' + (rows || '<div class="muted">Ще немає</div>') +
      '<div class="muted">Чоловік: ' + fmt(who.husband) + ' · Дружина: ' + fmt(who.wife) + '</div></div>' +
      '<div class="card"><b>Прогноз: найнижча каса за місяць</b>' + forecast +
      '<div class="muted">Припущення: по чверті планового доходу 7, 10, 22 і 25 числа, побут у межах фіксованого ліміту.</div></div>';
  }

  function restore(file) {
    file.text().then(function(text) {
      var db = JSON.parse(text).database;
      if (!db || !db.ops || !db.checks || !db.limits || !db.debtOverrides) throw new Error();
      if (!window.state.loaded || !confirm('Замінити ВСІ дані в базі даними з копії? Це побачите ви обоє.')) return;
      return Promise.all(['ops', 'checks', 'limits', 'debtOverrides'].map(function(k) {
        return window.fbDb.ref(k).set(db[k]);
      })).then(function() { alert('Дані відновлено'); });
    }).catch(function() { alert('Не вдалося відновити: перевірте файл і звʼязок'); });
  }

  function renderWidgets() {
    renderPlanExtra();
    var box = ensureContainer();
    var now = new Date();
    var year = now.getFullYear();
    var month = now.getMonth();
    var day = now.getDate();
    var daysLeft = new Date(year, month + 1, 0).getDate() - day + 1;
    var loaded = !!(window.state && window.state.loaded);
    var data = getAppData();
    var line = '<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);font-size:13px;color:#e2e8f0;">';
    var label = '<div style="font-size:13px;color:#94a3b8;">';
    var topHtml;

    if (!loaded) {
      topHtml = label + 'Стан бюджету</div><div style="font-size:18px;font-weight:700;">Оновлення даних...</div>';
    } else if (year < 2027) {
      var spent = 0;
      data.journal.forEach(function(j) {
        if (j.type === 'expense' && String(j.date).indexOf('.12.2026') !== -1) spent += Number(j.amount || 0);
      });
      topHtml = label + 'Грудень 2026 · Вільний облік</div>' +
        '<div style="font-size:20px;font-weight:800;color:#22c55e;">Без лімітів до січня</div>' +
        line + 'Витрачено у грудні: <b>' + fmt(spent) + '</b> · до січня ' + daysLeft + ' дн.</div>';
    } else {
      var s = window.getMonthStats(window.state.autoMonth);
      var rem = s.dynamicHouseLimit - s.factHouse;
      var perDay = rem > 0 ? Math.floor(rem / daysLeft) : 0;

      var today = new Date(year, month, day);
      var next = [7, 10, 22, 25].filter(function(d) { return d > day; })[0];
      var payDay = next ? new Date(year, month, next) : new Date(year, month + 1, 7);
      var due = 0, overdue = 0;
      data.checklist.forEach(function(c) {
        if (c.done) return;
        var p = String(c.date).split('.');
        var d = new Date(2027, Number(p[1]) - 1, Number(p[0]));
        if (d <= payDay) {
          due += c.amount - c.paidAmount;
          if (d < today) overdue += c.amount - c.paidAmount;
        }
      });
      var diff = window.getCash() - due;
      var until = payDay.getDate() + '.' + String(payDay.getMonth() + 1).padStart(2, '0');
      var msg = due <= 0
        ? '✅ До ' + until + ' обов\'язкових платежів немає.'
        : (diff >= 0 ? '✅' : '⚠️') + ' До ' + until + ' потрібно ' + fmt(due) +
          (diff >= 0 ? ' (запас ' + fmt(diff) + ')' : ' (не вистачає ' + fmt(-diff) + ')') +
          (overdue > 0 ? ', з них прострочено ' + fmt(overdue) : '') + '.';

      topHtml = label + 'Можна витрачати · ще ' + daysLeft + ' дн.</div>' +
        '<div style="font-size:24px;font-weight:800;color:' + (perDay > 0 ? '#38bdf8' : '#ef4444') + ';">' +
        (perDay > 0 ? fmt(perDay) + ' / день' : '0 ₴ (Ліміт вичерпано)') + '</div>' + line + msg + '</div>';
    }

    var rentUah = Math.round(250 * EUR_RATE);

    box.innerHTML =
      '<div class="card" style="border-left:4px solid #38bdf8;margin:0;">' + topHtml + '</div>' +
      '<div class="card" style="margin:0;display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
        '<div><div style="font-size:14px;font-weight:700;color:#fff;">💶 Оренда 250 € (курс НБУ)</div>' +
        '<div style="font-size:13px;color:#94a3b8;margin-top:3px;">Курс НБУ: ' + EUR_RATE.toFixed(2) + ' ₴ → 250 € = <b style="color:#fff;">' + fmt(rentUah) + '</b></div></div>' +
        '<button id="btn-refresh-eur" style="background:#334155;color:#fff;border:none;border-radius:10px;padding:8px 12px;font-size:13px;font-weight:600;">Оновити</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
        '<button id="btn-sim-open" class="card" style="margin:0;border:none;text-align:center;cursor:pointer;padding:14px 10px;">' +
          '<div style="font-size:14px;font-weight:700;color:#fff;">🎯 Куди кинути гроші?</div>' +
        '</button>' +
        '<button id="btn-backup-open" class="card" style="margin:0;border:none;text-align:center;cursor:pointer;padding:14px 10px;">' +
          '<div style="font-size:14px;font-weight:700;color:#fff;">🛡️ Копія та PIN</div>' +
        '</button>' +
      '</div>';

    var btnEur = document.getElementById('btn-refresh-eur');
    if (btnEur) btnEur.onclick = function() { fetchEurRate(renderWidgets); };
    var btnSim = document.getElementById('btn-sim-open');
    if (btnSim) btnSim.onclick = openSimulatorModal;
    var btnBak = document.getElementById('btn-backup-open');
    if (btnBak) btnBak.onclick = openBackupPinModal;
  }

  function createModal(title, bodyHtml) {
    var old = document.getElementById('feat-modal');
    if (old) old.remove();
    var m = document.createElement('div');
    m.id = 'feat-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML = '<div style="background:#1e293b;border:1px solid #334155;border-radius:16px;width:100%;max-width:420px;padding:18px;color:#fff;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
        '<div style="font-size:16px;font-weight:700;">' + title + '</div>' +
        '<button id="feat-modal-close" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;">✕</button>' +
      '</div>' + bodyHtml + '</div>';
    document.body.appendChild(m);
    document.getElementById('feat-modal-close').onclick = function() { m.remove(); };
    m.onclick = function(e) { if (e.target === m) m.remove(); };
  }

  function openSimulatorModal() {
    createModal('🎯 Куди кинути вільні гроші?',
      '<div style="font-size:13px;color:#94a3b8;margin-bottom:8px;">Введіть вільну суму (₴), щоб розподілити за пріоритетом закриття:</div>' +
      '<input id="sim-amount-inp" type="number" placeholder="Наприклад: 5000" style="width:100%;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:16px;margin-bottom:10px;box-sizing:border-box;">' +
      '<button id="sim-calc-btn" style="width:100%;padding:10px;border-radius:10px;border:none;background:#22c55e;color:#052e16;font-weight:700;font-size:14px;cursor:pointer;">Розрахувати розподіл</button>' +
      '<div id="sim-result" style="margin-top:12px;font-size:13px;line-height:1.5;max-height:220px;overflow-y:auto;"></div>'
    );
    document.getElementById('sim-calc-btn').onclick = function() {
      var val = Number(document.getElementById('sim-amount-inp').value || 0);
      var res = document.getElementById('sim-result');
      if (val <= 0) { res.innerHTML = '<span style="color:#f87171;">Введіть суму більше 0 ₴</span>'; return; }
      var debts = getAppData().debts.slice().filter(function(d) { return Number(d.remaining || 0) > 0; });
      debts.sort(function(a, b) { return (Number(a.priority || 9) - Number(b.priority || 9)) || (Number(a.remaining) - Number(b.remaining)); });
      var left = val;
      var lines = [];
      for (var i = 0; i < debts.length && left > 0; i++) {
        var rem = Number(debts[i].remaining);
        var pay = Math.min(left, rem);
        left -= pay;
        var closed = (rem - pay) <= 0.01;
        lines.push('• <b>' + debts[i].name.replace(/</g, '&lt;') + '</b>: внести <b style="color:#38bdf8;">' + fmt(pay) + '</b> ' +
          (closed ? '<span style="color:#22c55e;">(Закриється в нуль!)</span>' : '(залишиться ' + fmt(rem - pay) + ')'));
      }
      res.innerHTML = lines.length ? lines.join('<br>') : 'Усі борги вже закриті!';
    };
  }

  function openBackupPinModal() {
    var curPin = localStorage.getItem('budget_pin') || '';
    createModal('🛡️ Резервна копія та PIN-код',
      '<button id="btn-dl-json" style="width:100%;padding:11px;border-radius:10px;border:none;background:#38bdf8;color:#0f172a;font-weight:700;font-size:14px;cursor:pointer;margin-bottom:14px;">📥 Завантажити резервну копію (.json)</button>' +
      '<div style="font-size:13px;margin-bottom:14px;">Відновити з копії: <input type="file" id="restore-inp" accept=".json"></div>' +
      '<div style="font-size:13px;color:#94a3b8;margin-bottom:6px;">4-значний PIN-код на вхід (залиште порожнім, щоб вимкнути):</div>' +
      '<div style="display:flex;gap:8px;">' +
        '<input id="pin-inp" type="password" maxlength="4" value="' + curPin + '" placeholder="****" style="flex:1;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:16px;text-align:center;">' +
        '<button id="btn-save-pin" style="padding:10px 14px;border-radius:10px;border:none;background:#22c55e;color:#052e16;font-weight:700;cursor:pointer;">Зберегти</button>' +
      '</div>'
    );
    document.getElementById('btn-dl-json').onclick = function() {
      if (!window.state || !window.state.loaded) { alert('Дані ще завантажуються'); return; }
      var blob = new Blob([JSON.stringify(getAppData(), null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'budget-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
    };
    document.getElementById('restore-inp').onchange = function() { if (this.files[0]) restore(this.files[0]); };
    document.getElementById('btn-save-pin').onclick = function() {
      var p = document.getElementById('pin-inp').value.trim();
      if (p && !/^\d{4}$/.test(p)) { alert('PIN має містити рівно 4 цифри'); return; }
      if (p) { localStorage.setItem('budget_pin', p); alert('PIN-код збережено!'); }
      else { localStorage.removeItem('budget_pin'); alert('PIN-код вимкнено'); }
      var m = document.getElementById('feat-modal');
      if (m) m.remove();
    };
  }

  function checkPinLock() {
    var savedPin = localStorage.getItem('budget_pin');
    if (!savedPin || sessionStorage.getItem('budget_unlocked') === '1') return;
    var lock = document.createElement('div');
    lock.style.cssText = 'position:fixed;inset:0;background:#0f172a;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;color:#fff;';
    lock.innerHTML = '<div style="font-size:20px;font-weight:700;margin-bottom:12px;">🔒 Введіть PIN-код</div>' +
      '<input id="unlock-inp" type="password" maxlength="4" style="width:140px;padding:12px;font-size:22px;text-align:center;border-radius:12px;border:1px solid #475569;background:#1e293b;color:#fff;margin-bottom:12px;">' +
      '<button id="unlock-btn" style="padding:10px 24px;border-radius:10px;border:none;background:#38bdf8;color:#0f172a;font-weight:700;font-size:15px;">Увійти</button>';
    document.body.appendChild(lock);
    document.getElementById('unlock-btn').onclick = function() {
      if (document.getElementById('unlock-inp').value === savedPin) {
        sessionStorage.setItem('budget_unlocked', '1');
        lock.remove();
      } else {
        alert('Невірний PIN-код');
      }
    };
  }

  function init() {
    checkPinLock();
    window.renderExtraFeatures = renderWidgets;
    renderWidgets();
    fetchEurRate(renderWidgets);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
