(function() {
  const NBU_URL = 'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=EUR&json';
  const PIN_KEY = 'budget2027_pin';
  let eurRate = 48.03;
  let lastRenderHash = '';

  function fmt(n) {
    return Math.round(Number(n) || 0).toLocaleString('uk-UA') + ' ₴';
  }

  function getRealMonthIndex() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth() + 1;
    if (y === 2026 && m === 12) return 0;
    if (y === 2027 && m >= 1 && m <= 11) return m;
    return 0;
  }

  function getDaysLeftInMonth() {
    const now = new Date();
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return Math.max(1, lastDay - now.getDate() + 1);
  }

  function injectUI() {
    const homeTab = document.getElementById('tab-home') || document.querySelector('.tab-content');
    if (!homeTab || document.getElementById('smart-features-wrap')) return;

    const wrap = document.createElement('div');
    wrap.id = 'smart-features-wrap';
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;margin:12px 0;';

    wrap.innerHTML = `
      <div id="sf-daily-card" style="background:#162032;border:1px solid #26354d;border-left:4px solid #38bdf8;border-radius:14px;padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span id="sf-daily-title" style="color:#94a3b8;font-size:13px;">Режим бюджету</span>
          <span id="sf-days-left" style="color:#e2e8f0;font-size:13px;font-weight:600;">До кінця місяця: ${getDaysLeftInMonth()} дн.</span>
        </div>
        <div id="sf-daily-value" style="color:#38bdf8;font-size:22px;font-weight:700;margin-bottom:8px;">Синхронізація...</div>
        <div id="sf-salary-alert" style="color:#cbd5e1;font-size:13px;line-height:1.4;border-top:1px solid #26354d;padding-top:8px;">Очікування даних з бази...</div>
      </div>

      <div style="background:#162032;border:1px solid #26354d;border-radius:14px;padding:14px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="color:#f8fafc;font-size:14px;font-weight:600;">💶 Оренда 250 € (курс НБУ)</div>
          <div id="sf-eur-text" style="color:#94a3b8;font-size:12px;margin-top:3px;">Курс НБУ: ${eurRate.toFixed(2)} ₴ → 250 € = ${fmt(250 * eurRate)}</div>
        </div>
        <button id="sf-eur-btn" style="background:#26354d;color:#f8fafc;border:none;border-radius:10px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;">Оновити</button>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button id="sf-sim-btn" style="background:#162032;border:1px solid #26354d;color:#f8fafc;border-radius:14px;padding:12px;font-size:13px;font-weight:600;cursor:pointer;">🎯 Куди кинути гроші?</button>
        <button id="sf-backup-btn" style="background:#162032;border:1px solid #26354d;color:#f8fafc;border-radius:14px;padding:12px;font-size:13px;font-weight:600;cursor:pointer;">🛡️ Копія та PIN</button>
      </div>
    `;

    const cards = homeTab.querySelectorAll('div');
    if (cards.length > 2) {
      homeTab.insertBefore(wrap, cards[1].nextSibling);
    } else {
      homeTab.appendChild(wrap);
    }

    document.getElementById('sf-eur-btn').onclick = fetchEurRate;
    document.getElementById('sf-sim-btn').onclick = openSimulatorModal;
    document.getElementById('sf-backup-btn').onclick = openBackupModal;
  }

  function updateWidgets() {
    injectUI();
    const cashEl = document.getElementById('cash-now') || document.getElementById('home-cash');
    const cashText = cashEl ? cashEl.textContent.trim() : '';
    if (!cashText || cashText === '—' || cashText === '-') return;

    const realMonth = getRealMonthIndex();
    const ops = (typeof state !== 'undefined' && Array.isArray(state.ops)) ? state.ops : [];
    const plan = (typeof state !== 'undefined' && Array.isArray(state.plan)) ? state.plan : (window.INITIAL_PLAN || []);
    const checklist = (typeof state !== 'undefined' && Array.isArray(state.checklist)) ? state.checklist : (window.INITIAL_CHECKLIST || []);

    const hash = `${realMonth}_${ops.length}_${plan.length}_${cashText}`;
    if (hash === lastRenderHash) return;
    lastRenderHash = hash;

    const titleEl = document.getElementById('sf-daily-title');
    const valEl = document.getElementById('sf-daily-value');
    const alertEl = document.getElementById('sf-salary-alert');
    const cardEl = document.getElementById('sf-daily-card');

    if (realMonth === 0) {
      let decSpent = 0;
      ops.forEach(op => {
        if (op.type === 'expense' && (op.month === 0 || (op.date && op.date.includes('.12.2026')))) {
          decSpent += Number(op.amount) || 0;
        }
      });
      titleEl.textContent = 'Грудень 2026 · Вільний облік';
      valEl.style.color = '#34d399';
      cardEl.style.borderLeftColor = '#34d399';
      valEl.textContent = `Без лімітів (витрачено: ${fmt(decSpent)})`;
      alertEl.textContent = '✅ Контроль лімітів та обов\'язкових платежів автоматично увімкнеться 1 січня 2027.';
      return;
    }

    const mPlan = plan.find(p => Number(p.m) === realMonth) || { income: 100000, pct: 18.5, householdLimit: 18500 };
    let monthIncome = 0;
    let monthHouseholdSpent = 0;

    ops.forEach(op => {
      if (Number(op.month) === realMonth) {
        if (op.type === 'income') monthIncome += Number(op.amount) || 0;
        if (op.type === 'expense' && op.isHousehold !== false) monthHouseholdSpent += Number(op.amount) || 0;
      }
    });

    const baseIncome = monthIncome > 0 ? monthIncome : (Number(mPlan.income) || 100000);
    const pct = Number(mPlan.pct) || 18.5;
    const limit = Math.round(baseIncome * (pct / 100));
    const remaining = Math.max(0, limit - monthHouseholdSpent);
    const daysLeft = getDaysLeftInMonth();
    const perDay = Math.floor(remaining / daysLeft);

    titleEl.textContent = 'Можна витратити сьогодні';
    if (remaining <= 0) {
      valEl.style.color = '#f87171';
      cardEl.style.borderLeftColor = '#f87171';
      valEl.textContent = '0 ₴ (Ліміт вичерпано)';
    } else {
      valEl.style.color = '#38bdf8';
      cardEl.style.borderLeftColor = '#38bdf8';
      valEl.textContent = `${fmt(perDay)} / день`;
    }

    const now = new Date();
    const day = now.getDate();
    const targetDay = day < 10 ? 10 : (day < 25 ? 25 : 31);
    const labelTarget = day < 10 ? '10-го числа' : (day < 25 ? '25-го числа' : 'кінця місяця');

    let upcomingSum = 0;
    checklist.forEach(item => {
      if (Number(item.m) === realMonth && !item.done) {
        const dMatch = String(item.date || '').match(/^(\d{1,2})/);
        const itemDay = dMatch ? Number(dMatch[1]) : 15;
        if (itemDay <= targetDay) {
          const paid = Number(item.paidAmount) || 0;
          upcomingSum += Math.max(0, (Number(item.amount) || 0) - paid);
        }
      }
    });

    const cashNum = Number(cashText.replace(/[^\d.-]/g, '')) || 0;
    if (upcomingSum === 0) {
      alertEl.textContent = `✅ До зарплати ${labelTarget} обов'язкових платежів немає.`;
    } else if (cashNum >= upcomingSum) {
      alertEl.textContent = `✅ До ${labelTarget} потрібно ${fmt(upcomingSum)} — коштів у касі вистачає.`;
    } else {
      alertEl.textContent = `⚠️ До ${labelTarget} потрібно ${fmt(upcomingSum)} (не вистачає ${fmt(upcomingSum - cashNum)}).`;
    }
  }

  async function fetchEurRate() {
    const txt = document.getElementById('sf-eur-text');
    if (txt) txt.textContent = 'Оновлення курсу НБУ...';
    try {
      const res = await fetch(NBU_URL);
      const data = await res.json();
      if (data && data[0] && data[0].rate) {
        eurRate = Number(data[0].rate);
      }
    } catch (e) {}
    if (txt) txt.textContent = `Курс НБУ: ${eurRate.toFixed(2)} ₴ → 250 € = ${fmt(250 * eurRate)}`;
  }

  function openSimulatorModal() {
    const existing = document.getElementById('sf-modal');
    if (existing) existing.remove();
    const debts = (typeof state !== 'undefined' && Array.isArray(state.debts)) ? state.debts : (window.INITIAL_DEBTS || []);
    const active = debts.filter(d => Number(d.remaining) > 0).sort((a, b) => (a.priority || 9) - (b.priority || 9));

    const modal = document.createElement('div');
    modal.id = 'sf-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
    modal.innerHTML = `
      <div style="background:#1e293b;border:1px solid #334155;border-radius:16px;padding:18px;width:100%;max-width:400px;color:#f8fafc;">
        <h3 style="margin:0 0 10px;font-size:17px;">🎯 Симулятор погашення боргів</h3>
        <p style="margin:0 0 10px;font-size:13px;color:#94a3b8;">Введіть вільну суму, щоб побачити, які кредити закриються першими за пріоритетом:</p>
        <input id="sf-sim-input" type="number" placeholder="Наприклад: 10000" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:16px;margin-bottom:12px;">
        <div id="sf-sim-res" style="max-height:200px;overflow-y:auto;font-size:13px;line-height:1.5;margin-bottom:14px;color:#cbd5e1;"></div>
        <button id="sf-sim-close" style="width:100%;padding:10px;border-radius:10px;border:none;background:#38bdf8;color:#0f172a;font-weight:700;cursor:pointer;">Закрити</button>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('sf-sim-close').onclick = () => modal.remove();

    document.getElementById('sf-sim-input').oninput = function() {
      let pool = Number(this.value) || 0;
      const resBox = document.getElementById('sf-sim-res');
      if (pool <= 0) { resBox.innerHTML = ''; return; }
      let html = '';
      for (const d of active) {
        if (pool <= 0) break;
        const rem = Number(d.remaining) || 0;
        const pay = Math.min(pool, rem);
        pool -= pay;
        const left = rem - pay;
        html += `<div style="padding:6px 0;border-bottom:1px solid #334155;"><b>${d.name}</b>: −${fmt(pay)} → ${left === 0 ? '<span style="color:#34d399;">ЗАКРИТО!</span>' : 'залишок ' + fmt(left)}</div>`;
      }
      resBox.innerHTML = html || 'Усі борги вже закрито!';
    };
  }

  function openBackupModal() {
    const existing = document.getElementById('sf-modal');
    if (existing) existing.remove();
    const hasPin = !!localStorage.getItem(PIN_KEY);

    const modal = document.createElement('div');
    modal.id = 'sf-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
    modal.innerHTML = `
      <div style="background:#1e293b;border:1px solid #334155;border-radius:16px;padding:18px;width:100%;max-width:400px;color:#f8fafc;">
        <h3 style="margin:0 0 12px;font-size:17px;">🛡️ Резервна копія та захист</h3>
        <button id="sf-dl-json" style="width:100%;padding:11px;border-radius:10px;border:none;background:#10b981;color:#fff;font-weight:700;cursor:pointer;margin-bottom:10px;">📥 Завантажити копію (.json)</button>
        <div style="border-top:1px solid #334155;padding-top:10px;margin-top:6px;">
          <div style="font-size:13px;color:#94a3b8;margin-bottom:8px;">PIN-код на цей пристрій: <b>${hasPin ? 'Увімкнено' : 'Вимкнено'}</b></div>
          <input id="sf-pin-input" type="password" maxlength="4" placeholder="Новий 4-значний PIN (або пусто для вимкнення)" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:15px;margin-bottom:10px;">
          <button id="sf-pin-save" style="width:100%;padding:10px;border-radius:10px;border:none;background:#38bdf8;color:#0f172a;font-weight:700;cursor:pointer;margin-bottom:8px;">Зберегти PIN</button>
        </div>
        <button id="sf-bk-close" style="width:100%;padding:9px;border-radius:10px;border:1px solid #475569;background:transparent;color:#cbd5e1;cursor:pointer;">Закрити</button>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('sf-bk-close').onclick = () => modal.remove();

    document.getElementById('sf-dl-json').onclick = () => {
      const payload = typeof state !== 'undefined' ? state : { debts: window.INITIAL_DEBTS, checklist: window.INITIAL_CHECKLIST };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'budget2027-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
    };

    document.getElementById('sf-pin-save').onclick = () => {
      const val = document.getElementById('sf-pin-input').value.trim();
      if (!val) {
        localStorage.removeItem(PIN_KEY);
        alert('PIN-код вимкнено.');
      } else if (/^\d{4}$/.test(val)) {
        localStorage.setItem(PIN_KEY, val);
        alert('PIN-код збережено!');
      } else {
        alert('Введіть рівно 4 цифри.');
        return;
      }
      modal.remove();
    };
  }

  function checkPinLock() {
    const saved = localStorage.getItem(PIN_KEY);
    if (!saved) return;
    const lock = document.createElement('div');
    lock.style.cssText = 'position:fixed;inset:0;background:#0f172a;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;color:#fff;';
    lock.innerHTML = `
      <div style="font-size:32px;margin-bottom:10px;">🔒</div>
      <h3 style="margin:0 0 14px;">Введіть PIN-код</h3>
      <input id="sf-unlock-in" type="password" maxlength="4" inputmode="numeric" style="font-size:24px;text-align:center;letter-spacing:8px;width:160px;padding:10px;border-radius:12px;border:1px solid #334155;background:#1e293b;color:#fff;">
    `;
    document.body.appendChild(lock);
    const inp = document.getElementById('sf-unlock-in');
    inp.focus();
    inp.oninput = () => {
      if (inp.value === saved) lock.remove();
    };
  }

  window.addEventListener('DOMContentLoaded', () => {
    checkPinLock();
    injectUI();
    fetchEurRate();
    const observer = new MutationObserver(() => updateWidgets());
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    setTimeout(updateWidgets, 400);
    setTimeout(updateWidgets, 1500);
  });
})();
