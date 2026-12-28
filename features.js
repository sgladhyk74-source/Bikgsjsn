(function() {
  const PIN_KEY = 'budget2027_pin';

  function checkPinLock() {
    const savedPin = localStorage.getItem(PIN_KEY);
    if (!savedPin) return;
    const overlay = document.createElement('div');
    overlay.id = 'pin-lock-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:#0f172a;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;color:#f8fafc;font-family:-apple-system,sans-serif;';
    overlay.innerHTML = `
      <div style="font-size:2.5rem;margin-bottom:12px;">🔒</div>
      <div style="font-size:1.2rem;font-weight:700;margin-bottom:6px;">Бюджет 2027</div>
      <div style="font-size:0.9rem;color:#94a3b8;margin-bottom:20px;">Введіть 4-значний PIN-код</div>
      <input id="pin-input-field" type="password" inputmode="numeric" maxlength="4" placeholder="••••"
        style="width:160px;text-align:center;font-size:1.8rem;letter-spacing:8px;padding:12px;border-radius:12px;border:1px solid #334155;background:#1e293b;color:#fff;outline:none;margin-bottom:16px;">
      <button id="pin-unlock-btn" style="width:160px;padding:12px;border:none;border-radius:12px;background:#3b82f6;color:#fff;font-weight:600;font-size:1rem;">Увійти</button>
      <div id="pin-error-msg" style="color:#f87171;font-size:0.85rem;margin-top:12px;min-height:20px;"></div>
    `;
    document.body.appendChild(overlay);
    const inp = document.getElementById('pin-input-field');
    const err = document.getElementById('pin-error-msg');
    const verify = () => {
      if (inp.value === savedPin) overlay.remove();
      else { err.textContent = 'Невірний PIN-код'; inp.value = ''; }
    };
    document.getElementById('pin-unlock-btn').onclick = verify;
    inp.addEventListener('keyup', (e) => { if (e.key === 'Enter' || inp.value.length === 4) verify(); });
    setTimeout(() => inp.focus(), 100);
  }

  function injectWidgets() {
    const homeScreen = document.getElementById('screen-home');
    if (!homeScreen || document.getElementById('smart-tools-box')) return;

    const box = document.createElement('div');
    box.id = 'smart-tools-box';
    box.innerHTML = `
      <div class="card" id="daily-limit-card" style="margin-top:12px;border-left:4px solid #38bdf8;">
        <div class="row">
          <div>
            <div class="muted" style="font-size:0.8rem;">Можна витратити сьогодні</div>
            <div id="daily-limit-val" style="font-size:1.35rem;font-weight:700;color:#38bdf8;margin-top:2px;">Розрахунок...</div>
          </div>
          <div style="text-align:right;">
            <div class="muted" style="font-size:0.75rem;">До кінця місяця</div>
            <div id="days-left-val" style="font-weight:600;font-size:0.9rem;">— дн.</div>
          </div>
        </div>
        <div id="payday-gap-info" style="margin-top:10px;padding-top:10px;border-top:1px solid #334155;font-size:0.82rem;color:#cbd5e1;"></div>
      </div>

      <div class="card" style="margin-top:12px;">
        <div class="row">
          <div>
            <div style="font-weight:600;font-size:0.95rem;">💶 Оренда 250 € (курс НБУ)</div>
            <div id="eur-rate-text" class="muted" style="font-size:0.82rem;margin-top:2px;">Завантаження курсу...</div>
          </div>
          <button id="apply-eur-btn" style="background:#334155;color:#f8fafc;border:none;border-radius:8px;padding:8px 12px;font-size:0.8rem;font-weight:600;">Оновити</button>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;">
        <button id="open-sim-btn" style="background:#1e293b;border:1px solid #334155;color:#f8fafc;padding:12px;border-radius:12px;font-size:0.85rem;font-weight:600;">🎯 Куди кинути гроші?</button>
        <button id="open-backup-btn" style="background:#1e293b;border:1px solid #334155;color:#f8fafc;padding:12px;border-radius:12px;font-size:0.85rem;font-weight:600;">🛡️ Копія та PIN</button>
      </div>
    `;

    const firstCard = homeScreen.querySelector('.card');
    if (firstCard && firstCard.nextSibling) {
      homeScreen.insertBefore(box, firstCard.nextSibling);
    } else {
      homeScreen.appendChild(box);
    }

    createModals();
    fetchEurRate();
    updateSmartMetrics();
  }

  function createModals() {
    if (document.getElementById('sim-modal')) return;
    const modals = document.createElement('div');
    modals.innerHTML = `
      <div id="sim-modal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:9000;align-items:center;justify-content:center;padding:16px;">
        <div style="background:#1e293b;border-radius:16px;padding:20px;width:100%;max-width:400px;color:#f8fafc;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:1.05rem;">🎯 Симулятор погашення</strong>
            <button id="close-sim-btn" style="background:none;border:none;color:#94a3b8;font-size:1.3rem;">✕</button>
          </div>
          <div style="font-size:0.85rem;color:#94a3b8;margin-bottom:10px;">Введіть вільну суму (грн), щоб побачити, які борги вона закриє за пріоритетом:</div>
          <input id="sim-amount-inp" type="number" inputmode="numeric" placeholder="Наприклад: 5000"
            style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:1rem;margin-bottom:12px;">
          <div id="sim-result-box" style="max-height:240px;overflow-y:auto;font-size:0.88rem;line-height:1.5;"></div>
        </div>
      </div>

      <div id="backup-modal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:9000;align-items:center;justify-content:center;padding:16px;">
        <div style="background:#1e293b;border-radius:16px;padding:20px;width:100%;max-width:400px;color:#f8fafc;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <strong style="font-size:1.05rem;">🛡️ Безпека та копія</strong>
            <button id="close-backup-btn" style="background:none;border:none;color:#94a3b8;font-size:1.3rem;">✕</button>
          </div>
          <button id="download-json-btn" style="width:100%;padding:12px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:600;font-size:0.9rem;margin-bottom:16px;">📥 Завантажити копію даних (.json)</button>
          <div style="border-top:1px solid #334155;padding-top:14px;">
            <div style="font-size:0.85rem;color:#94a3b8;margin-bottom:8px;">Захист PIN-кодом на цьому телефоні (4 цифри):</div>
            <div style="display:flex;gap:8px;">
              <input id="new-pin-inp" type="password" inputmode="numeric" maxlength="4" placeholder="Новий PIN"
                style="flex:1;padding:10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:0.95rem;">
              <button id="save-pin-btn" style="padding:10px 14px;border:none;border-radius:10px;background:#3b82f6;color:#fff;font-weight:600;">Зберегти</button>
            </div>
            <button id="remove-pin-btn" style="margin-top:8px;background:none;border:none;color:#f87171;font-size:0.8rem;padding:0;">Вимкнути PIN-код</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modals);

    const simModal = document.getElementById('sim-modal');
    const backupModal = document.getElementById('backup-modal');
    document.getElementById('open-sim-btn').onclick = () => { simModal.style.display = 'flex'; runSimulation(); };
    document.getElementById('close-sim-btn').onclick = () => { simModal.style.display = 'none'; };
    document.getElementById('sim-amount-inp').oninput = runSimulation;

    document.getElementById('open-backup-btn').onclick = () => { backupModal.style.display = 'flex'; };
    document.getElementById('close-backup-btn').onclick = () => { backupModal.style.display = 'none'; };
    document.getElementById('download-json-btn').onclick = downloadBackup;
    document.getElementById('save-pin-btn').onclick = () => {
      const val = document.getElementById('new-pin-inp').value.trim();
      if (/^\d{4}$/.test(val)) {
        localStorage.setItem(PIN_KEY, val);
        alert('PIN-код встановлено!');
        document.getElementById('new-pin-inp').value = '';
      } else {
        alert('Введіть рівно 4 цифри');
      }
    };
    document.getElementById('remove-pin-btn').onclick = () => {
      localStorage.removeItem(PIN_KEY);
      alert('PIN-код вимкнено');
    };
  }

  function updateSmartMetrics() {
    const valEl = document.getElementById('daily-limit-val');
    const daysEl = document.getElementById('days-left-val');
    const gapEl = document.getElementById('payday-gap-info');
    if (!valEl || typeof state === 'undefined') return;

    const now = new Date();
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const daysLeft = Math.max(1, lastDay - now.getDate() + 1);
    daysEl.textContent = daysLeft + ' дн.';

    const mIdx = state.currentMonth || 0;
    const planItem = (typeof PLAN_DATA !== 'undefined' && PLAN_DATA[mIdx]) ? PLAN_DATA[mIdx] : null;

    if (planItem && planItem.freeMode) {
      valEl.textContent = 'Вільний режим';
      valEl.style.color = '#10b981';
    } else {
      const monthPrefix = String(mIdx === 0 ? 12 : mIdx).padStart(2, '0') + '.';
      const yearSuffix = mIdx === 0 ? '.2026' : '.2027';
      let monthIncome = 0;
      let monthHouse = 0;
      (state.journal || []).forEach(j => {
        if (j.date && j.date.includes(monthPrefix) && j.date.endsWith(yearSuffix)) {
          if (j.type === 'income') monthIncome += Number(j.amount || 0);
          if (j.type === 'expense') monthHouse += Number(j.amount || 0);
        }
      });
      const baseIncome = monthIncome > 0 ? monthIncome : (planItem ? planItem.income : 100000);
      const pct = (planItem && planItem.housePct) ? planItem.housePct : 18.5;
      const limit = Math.round(baseIncome * (pct / 100));
      const rem = limit - monthHouse;
      const perDay = Math.round(rem / daysLeft);

      if (rem <= 0) {
        valEl.textContent = '0 ₴ (Ліміт вичерпано)';
        valEl.style.color = '#f87171';
      } else {
        valEl.textContent = perDay.toLocaleString('uk-UA') + ' ₴ / день';
        valEl.style.color = '#38bdf8';
      }
    }

    const day = now.getDate();
    const nextPayday = day < 10 ? 10 : (day < 25 ? 25 : 10);
    let upcomingSum = 0;
    (state.checklist || []).forEach(c => {
      if (!c.done && c.month === mIdx && c.date) {
        const d = parseInt(c.date.split('.')[0], 10);
        if ((day < 10 && d <= 10) || (day >= 10 && day < 25 && d > 10 && d <= 25) || (day >= 25 && d > 25)) {
          upcomingSum += Number(c.amount || 0);
        }
      }
    });

    let cash = 0;
    (state.journal || []).forEach(j => { cash += j.type === 'income' ? Number(j.amount || 0) : -Number(j.amount || 0); });

    if (upcomingSum === 0) {
      gapEl.innerHTML = `✅ До зарплати <b>${nextPayday}-го числа</b> обов'язкових платежів немає.`;
    } else if (cash >= upcomingSum) {
      gapEl.innerHTML = `✅ До <b>${nextPayday}-го числа</b> платежів на <b>${Math.round(upcomingSum).toLocaleString('uk-UA')} ₴</b> — каси вистачає.`;
    } else {
      const diff = Math.round(upcomingSum - cash);
      gapEl.innerHTML = `⚠️ До <b>${nextPayday}-го числа</b> потрібно <b>${Math.round(upcomingSum).toLocaleString('uk-UA')} ₴</b> (не вистачає <b>${diff.toLocaleString('uk-UA')} ₴</b>).`;
    }
  }

  let currentEurUah = 0;
  async function fetchEurRate() {
    const txt = document.getElementById('eur-rate-text');
    if (!txt) return;
    try {
      const res = await fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=EUR&json');
      const data = await res.json();
      if (data && data[0] && data[0].rate) {
        const rate = Number(data[0].rate);
        currentEurUah = Math.round(250 * rate);
        txt.textContent = `Курс НБУ: ${rate.toFixed(2)} ₴ → 250 € = ${currentEurUah.toLocaleString('uk-UA')} ₴`;
      }
    } catch (e) {
      txt.textContent = 'Не вдалося отримати курс НБУ (немає мережі)';
    }
    const btn = document.getElementById('apply-eur-btn');
    if (btn) {
      btn.onclick = () => {
        if (!currentEurUah) return;
        const totalRent = currentEurUah + 2500;
        alert(`Актуальна сума оренди (250 € = ${currentEurUah} ₴) + комуналка (2 500 ₴) = ${totalRent.toLocaleString('uk-UA')} ₴.\nВи можете вписати цю суму в налаштуваннях плану.`);
      };
    }
  }

  function runSimulation() {
    const box = document.getElementById('sim-result-box');
    const val = Number(document.getElementById('sim-amount-inp').value || 0);
    if (!box) return;
    if (val <= 0 || typeof state === 'undefined' || !state.debts) {
      box.innerHTML = '<div style="color:#94a3b8;">Введіть суму більше 0 ₴ для розрахунку.</div>';
      return;
    }
    let left = val;
    const sorted = [...state.debts]
      .filter(d => d.remaining > 0)
      .sort((a, b) => (a.priority || 9) - (b.priority || 9) || a.remaining - b.remaining);

    if (sorted.length === 0) {
      box.innerHTML = '<div style="color:#10b981;">🎉 Усі борги вже закрито!</div>';
      return;
    }

    let html = '';
    for (const d of sorted) {
      if (left <= 0) break;
      if (left >= d.remaining) {
        html += `<div style="padding:6px 0;border-bottom:1px solid #334155;">✅ <b>${d.name}</b> — закриється повністю (${Math.round(d.remaining).toLocaleString('uk-UA')} ₴)</div>`;
        left -= d.remaining;
      } else {
        const newRem = Math.round(d.remaining - left);
        html += `<div style="padding:6px 0;border-bottom:1px solid #334155;">📉 <b>${d.name}</b> — зменшиться на ${Math.round(left).toLocaleString('uk-UA')} ₴ (залишиться ${newRem.toLocaleString('uk-UA')} ₴)</div>`;
        left = 0;
      }
    }
    if (left > 0) {
      html += `<div style="padding-top:8px;color:#10b981;">💰 Залишок у резерв: <b>${Math.round(left).toLocaleString('uk-UA')} ₴</b></div>`;
    }
    box.innerHTML = html;
  }

  function downloadBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      state: typeof state !== 'undefined' ? state : {},
      localStorage: { ...localStorage }
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'budget2027_backup_' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  window.addEventListener('DOMContentLoaded', () => {
    checkPinLock();
    setTimeout(injectWidgets, 400);
    setInterval(updateSmartMetrics, 3000);
  });
})();
