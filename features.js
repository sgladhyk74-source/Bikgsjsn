(function() {
  let nbuEurRate = 48.03;

  function fetchNbuRate() {
    fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=EUR&json')
      .then(r => r.json())
      .then(data => {
        if (data && data[0] && data[0].rate) {
          nbuEurRate = parseFloat(data[0].rate);
          renderFeatures();
        }
      })
      .catch(() => {});
  }

  function getRealCalendarMonthIdx() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    if (y === 2026 && m === 11) return 0; // Грудень 2026
    if (y === 2027 && m >= 0 && m <= 10) return m + 1; // Січень-Листопад 2027
    return 0;
  }

  function injectUI() {
    const homeScreen = document.getElementById('screen-home');
    if (!homeScreen || document.getElementById('fx-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'fx-panel';
    panel.innerHTML = `
      <div class="card" id="fx-daily-card" style="border-left: 4px solid #38bdf8;">
        <div class="row">
          <div>
            <div class="muted" id="fx-daily-label" style="font-size:0.85rem">Статус бюджету</div>
            <div id="fx-daily-val" style="font-size:1.35rem;font-weight:700;color:#38bdf8;margin-top:4px">Завантаження...</div>
          </div>
          <div style="text-align:right">
            <div class="muted" style="font-size:0.8rem">До кінця місяця</div>
            <div id="fx-days-left" style="font-weight:700;font-size:1.05rem;margin-top:4px">—</div>
          </div>
        </div>
        <div id="fx-gap-alert" style="margin-top:10px;padding-top:10px;border-top:1px solid #334155;font-size:0.85rem"></div>
      </div>

      <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <div>
          <div style="font-weight:600;font-size:0.9rem">💶 Оренда 250 € (курс НБУ)</div>
          <div class="muted" id="fx-eur-info" style="font-size:0.82rem;margin-top:3px">Курс НБУ: 48.03 ₴ → 250 € = 12 008 ₴</div>
        </div>
        <button onclick="fxApplyRent()" style="background:#334155;color:#f8fafc;border:none;padding:8px 12px;border-radius:10px;font-weight:600;font-size:0.82rem;cursor:pointer;">Оновити</button>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
        <button onclick="fxOpenSim()" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:12px;border-radius:14px;font-weight:600;font-size:0.85rem;cursor:pointer;">🎯 Куди кинути гроші?</button>
        <button onclick="fxOpenSecurity()" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:12px;border-radius:14px;font-weight:600;font-size:0.85rem;cursor:pointer;">🛡️ Копія та PIN</button>
      </div>
    `;

    const firstCard = homeScreen.querySelector('.card');
    if (firstCard && firstCard.nextSibling) {
      homeScreen.insertBefore(panel, firstCard.nextSibling);
    } else {
      homeScreen.appendChild(panel);
    }

    const modals = document.createElement('div');
    modals.innerHTML = `
      <div id="fx-sim-modal" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,0.85);z-index:999;align-items:center;justify-content:center;padding:16px;">
        <div style="background:#1e293b;border:1px solid #334155;border-radius:18px;padding:18px;width:100%;max-width:400px;">
          <div style="font-weight:700;font-size:1.1rem;margin-bottom:8px;">🎯 Симулятор дострокового погашення</div>
          <div class="muted" style="font-size:0.85rem;margin-bottom:12px;">Введіть вільну суму, і програма покаже, які борги закриються за пріоритетом:</div>
          <input id="fx-sim-input" type="number" placeholder="Наприклад: 5000" oninput="fxCalcSim()" style="width:100%;box-sizing:border-box;background:#0f172a;border:1px solid #334155;color:#fff;padding:12px;border-radius:12px;font-size:1rem;margin-bottom:12px;">
          <div id="fx-sim-res" style="max-height:220px;overflow-y:auto;font-size:0.88rem;line-height:1.5;margin-bottom:14px;"></div>
          <button onclick="document.getElementById('fx-sim-modal').style.display='none'" style="width:100%;background:#3b82f6;color:#fff;border:none;padding:12px;border-radius:12px;font-weight:600;cursor:pointer;">Закрити</button>
        </div>
      </div>

      <div id="fx-sec-modal" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,0.85);z-index:999;align-items:center;justify-content:center;padding:16px;">
        <div style="background:#1e293b;border:1px solid #334155;border-radius:18px;padding:18px;width:100%;max-width:400px;">
          <div style="font-weight:700;font-size:1.1rem;margin-bottom:12px;">🛡️ Резервна копія та PIN-код</div>
          <button onclick="fxDownloadBackup()" style="width:100%;background:#10b981;color:#fff;border:none;padding:12px;border-radius:12px;font-weight:600;margin-bottom:14px;cursor:pointer;">📥 Завантажити резервну копію (.json)</button>
          <div class="muted" style="font-size:0.85rem;margin-bottom:6px;">Встановити PIN-код для входу (4 цифри):</div>
          <div style="display:flex;gap:8px;margin-bottom:14px;">
            <input id="fx-pin-input" type="password" maxlength="4" placeholder="1234" style="flex:1;background:#0f172a;border:1px solid #334155;color:#fff;padding:10px;border-radius:10px;text-align:center;font-size:1.1rem;letter-spacing:4px;">
            <button onclick="fxSavePin()" style="background:#3b82f6;color:#fff;border:none;padding:10px 16px;border-radius:10px;font-weight:600;cursor:pointer;">Зберегти</button>
          </div>
          <button onclick="fxClearPin()" style="width:100%;background:#334155;color:#cbd5e1;border:none;padding:10px;border-radius:10px;font-size:0.85rem;margin-bottom:10px;cursor:pointer;">Вимкнути PIN-захист</button>
          <button onclick="document.getElementById('fx-sec-modal').style.display='none'" style="width:100%;background:transparent;color:#94a3b8;border:1px solid #334155;padding:10px;border-radius:10px;cursor:pointer;">Закрити</button>
        </div>
      </div>
    `;
    document.body.appendChild(modals);
  }

  function renderFeatures() {
    injectUI();
    if (typeof state === 'undefined' || !state || !state.debts || state.debts.length === 0) return;

    const now = new Date();
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const daysLeft = Math.max(1, lastDay - now.getDate() + 1);
    const daysEl = document.getElementById('fx-days-left');
    if (daysEl) daysEl.textContent = daysLeft + ' дн.';

    const realM = getRealCalendarMonthIdx();
    const dailyLabel = document.getElementById('fx-daily-label');
    const dailyVal = document.getElementById('fx-daily-val');
    const gapEl = document.getElementById('fx-gap-alert');

    // Розрахунок витрат за поточний календарний місяць
    const prefix = now.getFullYear() === 2026 ? '.12.2026' : ('.' + String(now.getMonth() + 1).padStart(2, '0') + '.2027');
    let spentHouse = 0;
    let actualIncome = 0;
    (state.journal || []).forEach(j => {
      if (j.date && j.date.endsWith(prefix)) {
        if (j.type === 'expense') spentHouse += Number(j.amount) || 0;
        if (j.type === 'income') actualIncome += Number(j.amount) || 0;
      }
    });

    if (realM === 0) {
      // Грудень 2026 — завжди вільний режим для обох телефонів
      if (dailyLabel) dailyLabel.textContent = 'Грудень 2026 · Вільний облік';
      if (dailyVal) {
        dailyVal.textContent = 'Без лімітів (витрачено ' + Math.round(spentHouse).toLocaleString('uk-UA') + ' ₴)';
        dailyVal.style.color = '#34d399';
        dailyVal.style.fontSize = '1.05rem';
      }
    } else {
      // Січень-Листопад 2027
      const planRow = (state.plan && state.plan[realM]) ? state.plan[realM] : { income: 100000, housePct: 18.5 };
      const baseInc = actualIncome > 0 ? actualIncome : (planRow.income || 100000);
      const pct = planRow.housePct || 18.5;
      const limit = planRow.houseLimit ? Number(planRow.houseLimit) : Math.round(baseInc * (pct / 100));
      const rem = limit - spentHouse;

      if (dailyLabel) dailyLabel.textContent = 'Можна витратити сьогодні';
      if (dailyVal) {
        dailyVal.style.fontSize = '1.35rem';
        if (rem <= 0) {
          dailyVal.textContent = '0 ₴ (Ліміт вичерпано)';
          dailyVal.style.color = '#f87171';
        } else {
          const perDay = Math.floor(rem / daysLeft);
          dailyVal.textContent = perDay.toLocaleString('uk-UA') + ' ₴ / день';
          dailyVal.style.color = perDay < 250 ? '#fbbf24' : '#38bdf8';
        }
      }
    }

    // Перевірка обов'язкових платежів до найближчої зарплати (10 або 25 число)
    const day = now.getDate();
    const targetDay = day < 10 ? 10 : (day < 25 ? 25 : 10);
    const nextPayLabel = targetDay === 10 ? '10-го числа' : '25-го числа';

    let cash = 0;
    (state.journal || []).forEach(j => {
      if (j.type === 'income') cash += Number(j.amount) || 0;
      else cash -= Number(j.amount) || 0;
    });

    const upcoming = (state.checklist || []).filter(c => {
      if (c.done || c.month !== realM) return false;
      const dNum = parseInt(String(c.date).split('.')[0], 10);
      if (isNaN(dNum)) return false;
      return day < 25 ? dNum <= targetDay : dNum >= day;
    });

    const needSum = upcoming.reduce((s, c) => s + (Number(c.amount) - (Number(c.paidAmount) || 0)), 0);
    if (gapEl) {
      if (needSum <= 0) {
        gapEl.innerHTML = `<span style="color:#34d399">✅ До зарплати ${nextPayLabel} обов'язкових платежів немає.</span>`;
      } else if (cash >= needSum) {
        gapEl.innerHTML = `<span style="color:#34d399">✅ До ${nextPayLabel} потрібно <b>${Math.round(needSum).toLocaleString('uk-UA')} ₴</b> (каси вистачає).</span>`;
      } else {
        const diff = needSum - cash;
        gapEl.innerHTML = `<span style="color:#fbbf24">⚠️ До ${nextPayLabel} потрібно <b>${Math.round(needSum).toLocaleString('uk-UA')} ₴</b> (не вистачає <b>${Math.round(diff).toLocaleString('uk-UA')} ₴</b>).</span>`;
      }
    }

    const eurEl = document.getElementById('fx-eur-info');
    if (eurEl) {
      const uah = Math.round(250 * nbuEurRate);
      eurEl.textContent = `Курс НБУ: ${nbuEurRate.toFixed(2)} ₴ → 250 € = ${uah.toLocaleString('uk-UA')} ₴`;
    }
  }

  window.fxApplyRent = function() {
    const uah = Math.round(250 * nbuEurRate);
    if (typeof showToast === 'function') {
      showToast(`Актуальна оренда: ${uah.toLocaleString('uk-UA')} ₴ (250 € × ${nbuEurRate.toFixed(2)})`);
    }
  };

  window.fxOpenSim = function() {
    const m = document.getElementById('fx-sim-modal');
    if (m) {
      m.style.display = 'flex';
      window.fxCalcSim();
    }
  };

  window.fxCalcSim = function() {
    const val = parseFloat(document.getElementById('fx-sim-input').value) || 0;
    const box = document.getElementById('fx-sim-res');
    if (!box || typeof state === 'undefined') return;
    if (val <= 0) {
      box.innerHTML = '<div class="muted">Введіть суму вище, щоб побачити розрахунок.</div>';
      return;
    }
    const active = [...state.debts]
      .filter(d => d.remaining > 0.5)
      .sort((a, b) => (a.priority - b.priority) || (a.remaining - b.remaining));

    let left = val;
    let html = '';
    for (const d of active) {
      if (left <= 0) break;
      const pay = Math.min(left, d.remaining);
      left -= pay;
      const remAfter = d.remaining - pay;
      if (remAfter < 0.5) {
        html += `<div style="padding:6px 0;border-bottom:1px solid #334155;color:#34d399;">✅ <b>${d.name}</b> — ЗАКРИЄТЬСЯ ПОВНІСТЮ (-${Math.round(pay).toLocaleString('uk-UA')} ₴)</div>`;
      } else {
        html += `<div style="padding:6px 0;border-bottom:1px solid #334155;">🔹 <b>${d.name}</b> — зменшиться на ${Math.round(pay).toLocaleString('uk-UA')} ₴ (залишиться ${Math.round(remAfter).toLocaleString('uk-UA')} ₴)</div>`;
      }
    }
    box.innerHTML = html || '<div style="color:#34d399">Усі борги вже закрито! 🎉</div>';
  };

  window.fxOpenSecurity = function() {
    const m = document.getElementById('fx-sec-modal');
    if (m) m.style.display = 'flex';
  };

  window.fxDownloadBackup = function() {
    if (typeof state === 'undefined') return;
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'budget2027_backup_' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
  };

  window.fxSavePin = function() {
    const pin = document.getElementById('fx-pin-input').value.trim();
    if (pin.length !== 4 || isNaN(pin)) {
      if (typeof showToast === 'function') showToast('Введіть рівно 4 цифри', true);
      return;
    }
    localStorage.setItem('budget2027_pin', pin);
    if (typeof showToast === 'function') showToast('PIN-код збережено');
  };

  window.fxClearPin = function() {
    localStorage.removeItem('budget2027_pin');
    if (typeof showToast === 'function') showToast('PIN-захист вимкнено');
  };

  function checkPinLock() {
    const saved = localStorage.getItem('budget2027_pin');
    if (!saved) return;
    const entered = prompt('Введіть 4-значний PIN-код для доступу до бюджету:');
    if (entered !== saved) {
      document.body.innerHTML = '<div style="background:#0f172a;color:#f87171;height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif;font-size:1.2rem;">Невірний PIN-код. Оновіть сторінку.</div>';
    }
  }

  checkPinLock();
  fetchNbuRate();

  // Перехоплюємо renderAll, щоб віджет завжди оновлювався лише після завантаження реальних даних
  const hookInterval = setInterval(() => {
    if (typeof window.renderAll === 'function' && !window.renderAll._fxHooked) {
      const origRenderAll = window.renderAll;
      window.renderAll = function() {
        origRenderAll.apply(this, arguments);
        renderFeatures();
      };
      window.renderAll._fxHooked = true;
      renderFeatures();
      clearInterval(hookInterval);
    }
  }, 150);
})();
