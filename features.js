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
          if (cb) cb();
        }
      })
      .catch(function() {});
  }

  function getAppData() {
    var st = window.state || {};
    var ops = Array.isArray(st.ops) ? st.ops : [];
    var debts = Array.isArray(st.debts) ? st.debts : (Array.isArray(window.INITIAL_DEBTS) ? window.INITIAL_DEBTS : []);
    var checklist = Array.isArray(st.checklist) ? st.checklist : (Array.isArray(window.INITIAL_CHECKLIST) ? window.INITIAL_CHECKLIST : []);
    var plan = Array.isArray(st.plan) ? st.plan : (Array.isArray(window.INITIAL_PLAN) ? window.INITIAL_PLAN : []);
    return { st: st, ops: ops, debts: debts, checklist: checklist, plan: plan };
  }

  function isLoaded() {
    var cashEl = document.getElementById('cash-now') || document.querySelector('[data-cash]');
    if (cashEl && cashEl.textContent && cashEl.textContent.trim() !== '—') return true;
    if (window.state && Array.isArray(window.state.ops) && window.state.ops.length > 0) return true;
    return false;
  }

  function ensureContainer() {
    var c = document.getElementById('custom-features-box');
    if (c) return c;
    c = document.createElement('div');
    c.id = 'custom-features-box';
    c.style.cssText = 'display:flex;flex-direction:column;gap:12px;margin:12px 0;';

    var homeView = document.getElementById('view-home') || document.getElementById('home-view') || document.querySelector('.view.active') || document.body;
    var cards = homeView.querySelectorAll('.card');
    if (cards.length > 0) {
      cards[0].parentNode.insertBefore(c, cards[0].nextSibling);
    } else {
      homeView.prepend(c);
    }
    return c;
  }

  function renderWidgets() {
    var box = ensureContainer();
    var now = new Date();
    var year = now.getFullYear();
    var month = now.getMonth(); // 11 = December
    var day = now.getDate();
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    var daysLeft = Math.max(1, daysInMonth - day + 1);

    var isDec2026 = (year === 2026 && month === 11);
    var loaded = isLoaded();
    var data = getAppData();

    var topHtml = '';
    if (!loaded) {
      topHtml = '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<div><div style="font-size:13px;color:#94a3b8;">Стан бюджету</div>' +
        '<div style="font-size:18px;font-weight:700;color:#e2e8f0;margin-top:4px;">Оновлення даних...</div></div>' +
        '<div style="text-align:right;"><div style="font-size:12px;color:#94a3b8;">До кінця місяця</div>' +
        '<div style="font-size:16px;font-weight:700;color:#fff;">' + daysLeft + ' дн.</div></div></div>';
    } else if (isDec2026) {
      var decSpent = 0;
      data.ops.forEach(function(op) {
        if (op.type === 'expense' && (op.m === 0 || (op.date && op.date.indexOf('.12.2026') !== -1))) {
          decSpent += Number(op.amount || 0);
        }
      });
      topHtml = '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<div><div style="font-size:13px;color:#94a3b8;">Грудень 2026 · Вільний облік</div>' +
        '<div style="font-size:20px;font-weight:800;color:#22c55e;margin-top:4px;">Без лімітів до січня</div>' +
        '<div style="font-size:13px;color:#cbd5e1;margin-top:4px;">Витрачено у грудні: <b>' + fmt(decSpent) + '</b></div></div>' +
        '<div style="text-align:right;"><div style="font-size:12px;color:#94a3b8;">До січня</div>' +
        '<div style="font-size:16px;font-weight:700;color:#fff;">' + daysLeft + ' дн.</div></div></div>' +
        '<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);font-size:13px;color:#86efac;">' +
        '✅ Плановий контроль та денний ліміт стартують 1 січня 2027.</div>';
    } else {
      var mIdx = (year === 2027) ? (month + 1) : 1;
      var mPlan = null;
      for (var i = 0; i < data.plan.length; i++) {
        if (Number(data.plan[i].m) === mIdx) { mPlan = data.plan[i]; break; }
      }
      var factInc = 0;
      var factHouse = 0;
      data.ops.forEach(function(op) {
        if (Number(op.m) === mIdx) {
          if (op.type === 'income') factInc += Number(op.amount || 0);
          if (op.type === 'expense' && !op.debtId && op.cat !== 'Оренда/Комуналка') {
            factHouse += Number(op.amount || 0);
          }
        }
      });
      var baseInc = factInc > 0 ? factInc : (mPlan ? Number(mPlan.income || 100000) : 100000);
      var pct = mPlan && mPlan.housePct ? Number(mPlan.housePct) : 18.5;
      var limit = (mPlan && mPlan.houseCustom) ? Number(mPlan.houseCustom) : Math.round(baseInc * pct / 100);
      var rem = limit - factHouse;
      var perDay = rem > 0 ? Math.floor(rem / daysLeft) : 0;

      var targetDay = day <= 10 ? 10 : (day <= 25 ? 25 : 10);
      var dueSum = 0;
      data.checklist.forEach(function(item) {
        if (Number(item.m) === mIdx && !item.done) {
          var dPart = parseInt(String(item.date || '31').split('.')[0], 10);
          if (day <= 10 && dPart <= 10) dueSum += Number(item.amount || 0) - Number(item.paidAmount || 0);
          else if (day > 10 && day <= 25 && dPart > 10 && dPart <= 25) dueSum += Number(item.amount || 0) - Number(item.paidAmount || 0);
        }
      });

      var cash = 0;
      data.ops.forEach(function(op) {
        if (op.type === 'income') cash += Number(op.amount || 0);
        else cash -= Number(op.amount || 0);
      });
      var diff = cash - dueSum;
      var salaryMsg = dueSum <= 0
        ? '✅ До зарплати ' + targetDay + '-го числа обов\'язкових платежів немає.'
        : (diff >= 0
            ? '✅ До ' + targetDay + '-го потрібно ' + fmt(dueSum) + ' (каси вистачає, запас ' + fmt(diff) + ').'
            : '⚠️ До ' + targetDay + '-го потрібно ' + fmt(dueSum) + ' (не вистачає ' + fmt(Math.abs(diff)) + ').');

      topHtml = '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<div><div style="font-size:13px;color:#94a3b8;">Можна витратити сьогодні</div>' +
        '<div style="font-size:24px;font-weight:800;color:' + (perDay > 0 ? '#38bdf8' : '#ef4444') + ';margin-top:2px;">' +
        (perDay > 0 ? fmt(perDay) + ' / день' : '0 ₴ (Ліміт вичерпано)') + '</div></div>' +
        '<div style="text-align:right;"><div style="font-size:12px;color:#94a3b8;">До кінця місяця</div>' +
        '<div style="font-size:16px;font-weight:700;color:#fff;">' + daysLeft + ' дн.</div></div></div>' +
        '<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);font-size:13px;color:#e2e8f0;">' +
        salaryMsg + '</div>';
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
        lines.push('• <b>' + debts[i].name + '</b>: внести <b style="color:#38bdf8;">' + fmt(pay) + '</b> ' +
          (closed ? '<span style="color:#22c55e;">(Закриється в нуль!)</span>' : '(залишиться ' + fmt(rem - pay) + ')'));
      }
      res.innerHTML = lines.length ? lines.join('<br>') : 'Усі борги вже закриті!';
    };
  }

  function openBackupPinModal() {
    var curPin = localStorage.getItem('budget_pin') || '';
    createModal('🛡️ Резервна копія та PIN-код',
      '<button id="btn-dl-json" style="width:100%;padding:11px;border-radius:10px;border:none;background:#38bdf8;color:#0f172a;font-weight:700;font-size:14px;cursor:pointer;margin-bottom:14px;">📥 Завантажити резервну копію (.json)</button>' +
      '<div style="font-size:13px;color:#94a3b8;margin-bottom:6px;">4-значний PIN-код на вхід (залиште порожнім, щоб вимкнути):</div>' +
      '<div style="display:flex;gap:8px;">' +
        '<input id="pin-inp" type="password" maxlength="4" value="' + curPin + '" placeholder="****" style="flex:1;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:16px;text-align:center;">' +
        '<button id="btn-save-pin" style="padding:10px 14px;border-radius:10px;border:none;background:#22c55e;color:#052e16;font-weight:700;cursor:pointer;">Зберегти</button>' +
      '</div>'
    );
    document.getElementById('btn-dl-json').onclick = function() {
      var blob = new Blob([JSON.stringify(getAppData(), null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'budget-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
    };
    document.getElementById('btn-save-pin').onclick = function() {
      var p = document.getElementById('pin-inp').value.trim();
      if (p && p.length !== 4) { alert('PIN має містити рівно 4 цифри'); return; }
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
    renderWidgets();
    fetchEurRate(renderWidgets);
    setTimeout(renderWidgets, 600);
    setTimeout(renderWidgets, 1800);
    setTimeout(renderWidgets, 3500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
