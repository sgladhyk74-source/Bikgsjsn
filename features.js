(function () {
  const NBU_EUR_URL = "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=EUR&json";
  let cachedEurRate = parseFloat(localStorage.getItem('nbu_eur_rate') || '48.03');
  let firebaseSynced = false;

  function fmt(n) {
    return Math.round(n).toLocaleString('uk-UA') + ' ₴';
  }

  function getRealMonthIndex() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    if (y === 2026 && m === 11) return 0; // Грудень 2026
    if (y === 2027) return Math.min(11, m + 1); // Січень (1) .. Листопад (11) 2027
    return 0;
  }

  function ensureWidgetsContainer() {
    const homeScreen = document.getElementById('screen-home');
    if (!homeScreen) return null;

    let box = document.getElementById('smart-widgets-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'smart-widgets-box';
      box.innerHTML = `
        <div class="card" id="widget-daily-card" style="border-left: 4px solid #38bdf8; margin-bottom: 12px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div class="muted" id="wd-title" style="font-size:0.85rem;">Можна витратити сьогодні</div>
              <div id="wd-value" style="font-size:1.55rem;font-weight:700;color:#38bdf8;margin:4px 0;">Оновлення даних...</div>
            </div>
            <div style="text-align:right;">
              <div class="muted" style="font-size:0.8rem;">До кінця місяця</div>
              <div id="wd-days" style="font-weight:700;font-size:0.95rem;">—</div>
            </div>
          </div>
          <div id="wd-cashgap" style="margin-top:10px;padding-top:10px;border-top:1px solid #334155;font-size:0.85rem;color:#cbd5e1;">
            Перевірка графіка платежів...
          </div>
        </div>

        <div class="card" id="widget-eur-card" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div>
            <div style="font-weight:600;font-size:0.95rem;">💶 Оренда 250 € (курс НБУ)</div>
            <div class="muted" id="wd-eur-text" style="font-size:0.82rem;margin-top:3px;">
              Курс НБУ: ${cachedEurRate.toFixed(2)} ₴ → 250 € = ${fmt(250 * cachedEurRate)}
            </div>
          </div>
          <button id="wd-eur-btn" style="background:#334155;color:#f8fafc;border:none;border-radius:10px;padding:8px 14px;font-weight:600;font-size:0.85rem;cursor:pointer;">
            Оновити
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
          <button id="wd-sim-btn" class="card" style="margin:0;text-align:center;cursor:pointer;border:1px solid #334155;color:#f8fafc;font-weight:600;font-size:0.88rem;padding:12px 8px;">
            🎯 Куди кинути гроші?
          </button>
          <button id="wd-backup-btn" class="card" style="margin:0;text-align:center;cursor:pointer;border:1px solid #334155;color:#f8fafc;font-weight:600;font-size:0.88rem;padding:12px 8px;">
            🛡️ Копія та PIN
          </button>
        </div>
      `;

      const cards = homeScreen.querySelectorAll('.card');
      if (cards.length > 0) {
        cards[0].insertAdjacentElement('afterend', box);
      } else {
        homeScreen.prepend(box);
      }

      document.getElementById('wd-eur-btn').addEventListener('click', fetchNbuRate);
      document.getElementById('wd-sim-btn').addEventListener('click', openSimulatorModal);
      document.getElementById('wd-backup-btn').addEventListener('click', openBackupPinModal);
    }
    return box;
  }

  function updateSmartWidgets() {
    ensureWidgetsContainer();
    const st = window.state;
    if (!st || !Array.isArray(st.journal) || !Array.isArray(st.debts)) return;

    const subEl = document.getElementById('header-sub');
    if (subEl && !subEl.textContent.includes('Синхронізація') && !subEl.textContent.includes('Помилка')) {
      firebaseSynced = true;
    }

    const now = new Date();
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const daysLeft = Math.max(1, lastDay - now.getDate() + 1);
    const daysEl = document.getElementById('wd-days');
    if (daysEl) daysEl.textContent = daysLeft + ' дн.';

    const titleEl = document.getElementById('wd-title');
    const valEl = document.getElementById('wd-value');
    const gapEl = document.getElementById('wd-cashgap');

    if (!firebaseSynced) {
      if (valEl) {
        valEl.textContent = 'Синхронізація...';
        valEl.style.color = '#94a3b8';
        valEl.style.fontSize = '1.25rem';
      }
      return;
    }

    const realM = getRealMonthIndex();
    const monthPrefix = String(now.getMonth() + 1).padStart(2, '0') + '.' + now.getFullYear();

    const monthExpenses = st.journal
      .filter(j => j.type === 'expense' && typeof j.date === 'string' && j.date.endsWith(monthPrefix))
      .reduce((sum, j) => sum + (Number(j.amount) || 0), 0);

    const monthIncome = st.journal
      .filter(j => j.type === 'income' && typeof j.date === 'string' && j.date.endsWith(monthPrefix))
      .reduce((sum, j) => sum + (Number(j.amount) || 0), 0);

    const cashNow = st.journal.reduce((acc, j) => {
      const amt = Number(j.amount) || 0;
      return j.type === 'income' ? acc + amt : acc - amt;
    }, 0);

    if (realM === 0) {
      // Грудень 2026: стабільний вільний режим без стрибків
      if (titleEl) titleEl.textContent = 'Грудень 2026 · Вільний режим';
      if (valEl) {
        valEl.textContent = 'Без лімітів до січня';
        valEl.style.color = '#34d399';
        valEl.style.fontSize = '1.35rem';
      }
      if (gapEl) {
        gapEl.innerHTML = `Витрачено за грудень: <strong>${fmt(monthExpenses)}</strong> · План та ліміти стартують 1 січня`;
      }
    } else {
      // Січень - Листопад 2027: динамічний ліміт 18.5% від доходу
      const planRow = Array.isArray(st.plan) ? st.plan.find(p => p.m === realM) : null;
      const pct = planRow && planRow.housePct ? planRow.housePct : 18.5;
      const baseIncome = monthIncome > 0 ? monthIncome : (planRow ? planRow.income : 100000);
      const limit = planRow && planRow.houseFixed ? planRow.houseFixed : Math.round(baseIncome * (pct / 100));
      const remaining = Math.max(0, limit - monthExpenses);
      const perDay = Math.floor(remaining / daysLeft);

      if (titleEl) titleEl.textContent = 'Можна витратити сьогодні';
      if (valEl) {
        valEl.style.fontSize = '1.55rem';
        if (remaining <= 0) {
          valEl.textContent = '0 ₴ (Ліміт вичерпано)';
          valEl.style.color = '#f87171';
        } else {
          valEl.textContent = fmt(perDay) + ' / день';
          valEl.style.color = '#38bdf8';
        }
      }

      const dayOfMonth = now.getDate();
      const targetDay = dayOfMonth < 10 ? 10 : (dayOfMonth < 25 ? 25 : 31);
      const targetLabel = targetDay === 31 ? 'кінця місяця' : targetDay + '-го числа';

      const upcomingSum = (st.checklist || [])
        .filter(c => c.month === realM && !c.done)
        .filter(c => {
          const d = parseInt(String(c.date).split('.')[0], 10);
          return !isNaN(d) && d <= targetDay;
        })
        .reduce((s, c) => s + Math.max(0, (Number(c.amount) || 0) - (Number(c.paidAmount) || 0)), 0);

      if (gapEl) {
        if (upcomingSum <= 0) {
          gapEl.innerHTML = `✅ До зарплати ${targetLabel} обов'язкових платежів немає.`;
        } else if (cashNow >= upcomingSum) {
          gapEl.innerHTML = `✅ До ${targetLabel} потрібно <strong>${fmt(upcomingSum)}</strong> — каса покриває повністю.`;
        } else {
          const diff = upcomingSum - cashNow;
          gapEl.innerHTML = `⚠️ До ${targetLabel} потрібно <strong>${fmt(upcomingSum)}</strong> (не вистачає <span style="color:#f87171;font-weight:700;">${fmt(diff)}</span>).`;
        }
      }
    }
  }

  async function fetchNbuRate() {
    const txt = document.getElementById('wd-eur-text');
    if (txt) txt.textContent = 'Завантаження курсу НБУ...';
    try {
      const res = await fetch(NBU_EUR_URL);
      const data = await res.json();
      if (Array.isArray(data) && data[0] && data[0].rate) {
        cachedEurRate = Number(data[0].rate);
        localStorage.setItem('nbu_eur_rate', String(cachedEurRate));
      }
    } catch (e) {}
    if (txt) {
      txt.textContent = `Курс НБУ: ${cachedEurRate.toFixed(2)} ₴ → 250 € = ${fmt(250 * cachedEurRate)}`;
    }
  }

  function createModal(id, title, bodyHtml) {
    let m = document.getElementById(id);
    if (m) m.remove();
    m = document.createElement('div');
    m.id = id;
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;';
    m.innerHTML = `
      <div style="background:#1e293b;border:1px solid #334155;border-radius:16px;width:100%;max-width:420px;padding:18px;color:#f8fafc;max-height:85vh;overflow-y:auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <strong style="font-size:1.05rem;">${title}</strong>
          <button onclick="document.getElementById('${id}').remove()" style="background:none;border:none;color:#94a3b8;font-size:1.3rem;cursor:pointer;">✕</button>
        </div>
        ${bodyHtml}
      </div>
    `;
    document.body.appendChild(m);
  }

  function openSimulatorModal() {
    createModal('modal-sim', '🎯 Куди кинути вільні гроші?', `
      <div style="margin-bottom:12px;">
        <label class="muted" style="font-size:0.85rem;display:block;margin-bottom:6px;">Введіть вільну суму (₴):</label>
        <input id="sim-amount" type="number" placeholder="Наприклад: 5000" style="width:100%;padding:10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:1rem;">
      </div>
      <button id="sim-calc-btn" style="width:100%;padding:11px;border-radius:10px;border:none;background:#10b981;color:#fff;font-weight:700;cursor:pointer;">Розрахувати розподіл</button>
      <div id="sim-result" style="margin-top:14px;font-size:0.88rem;line-height:1.5;"></div>
    `);

    document.getElementById('sim-calc-btn').addEventListener('click', () => {
      let extra = parseFloat(document.getElementById('sim-amount').value);
      const out = document.getElementById('sim-result');
      if (!extra || extra <= 0) {
        out.innerHTML = '<span style="color:#f87171;">Введіть суму більше 0</span>';
        return;
      }
      const debts = [...(window.state?.debts || [])]
        .filter(d => d.remaining > 0.5)
        .sort((a, b) => (a.priority - b.priority) || (a.remaining - b.remaining));

      let html = '<div style="font-weight:600;margin-bottom:6px;">Рекомендований план погашення:</div>';
      for (const d of debts) {
        if (extra <= 0) break;
        const pay = Math.min(extra, d.remaining);
        extra -= pay;
        const left = d.remaining - pay;
        html += `<div style="padding:8px;background:#0f172a;border-radius:8px;margin-bottom:6px;">
          <div><strong>${d.name}</strong>: внести <span style="color:#34d399;font-weight:700;">${fmt(pay)}</span></div>
          <div class="muted" style="font-size:0.8rem;">${left < 1 ? '🎉 Кредит буде закрито повністю!' : 'Залишиться: ' + fmt(left)}</div>
        </div>`;
      }
      out.innerHTML = html;
    });
  }

  function openBackupPinModal() {
    const savedPin = localStorage.getItem('budget_pin') || '';
    createModal('modal-sec', '🛡️ Резервна копія та PIN-код', `
      <div style="margin-bottom:16px;">
        <div class="muted" style="font-size:0.85rem;margin-bottom:8px;">Зберегти повну резервну копію всіх операцій та чек-листа на телефон:</div>
        <button id="sec-export-btn" style="width:100%;padding:10px;border-radius:10px;border:none;background:#3b82f6;color:#fff;font-weight:600;cursor:pointer;">📥 Завантажити резервну копію (.json)</button>
      </div>
      <div style="border-top:1px solid #334155;padding-top:14px;">
        <label class="muted" style="font-size:0.85rem;display:block;margin-bottom:6px;">PIN-код для входу (4 цифри, залиште порожнім щоб вимкнути):</label>
        <input id="sec-pin-input" type="password" maxlength="4" value="${savedPin}" placeholder="****" style="width:100%;padding:10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:1rem;letter-spacing:4px;text-align:center;">
        <button id="sec-save-pin" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;border:none;background:#10b981;color:#fff;font-weight:600;cursor:pointer;">Зберегти PIN-код</button>
      </div>
    `);

    document.getElementById('sec-export-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(window.state || {}, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'budget2027_backup_' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
    });

    document.getElementById('sec-save-pin').addEventListener('click', () => {
      const val = document.getElementById('sec-pin-input').value.trim();
      if (val && !/^\d{4}$/.test(val)) {
        alert('PIN-код має складатися рівно з 4 цифр');
        return;
      }
      if (val) localStorage.setItem('budget_pin', val);
      else localStorage.removeItem('budget_pin');
      document.getElementById('modal-sec').remove();
    });
  }

  function checkPinLock() {
    const pin = localStorage.getItem('budget_pin');
    if (!pin || sessionStorage.getItem('budget_unlocked') === '1') return;
    const overlay = document.createElement('div');
    overlay.id = 'pin-lock-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:#0f172a;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;color:#fff;';
    overlay.innerHTML = `
      <div style="font-size:2rem;margin-bottom:10px;">🔒</div>
      <div style="font-weight:700;font-size:1.1rem;margin-bottom:14px;">Введіть PIN-код</div>
      <input id="pin-unlock-field" type="password" maxlength="4" inputmode="numeric" style="width:160px;padding:12px;border-radius:12px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:1.4rem;text-align:center;letter-spacing:6px;">
    `;
    document.body.appendChild(overlay);
    const inp = document.getElementById('pin-unlock-field');
    inp.focus();
    inp.addEventListener('input', () => {
      if (inp.value === pin) {
        sessionStorage.setItem('budget_unlocked', '1');
        overlay.remove();
      } else if (inp.value.length === 4) {
        inp.value = '';
        inp.style.borderColor = '#f87171';
      }
    });
  }

  function hookRenderHome() {
    if (typeof window.renderHome === 'function' && !window.renderHome._hooked) {
      const orig = window.renderHome;
      const wrapped = function () {
        orig.apply(this, arguments);
        updateSmartWidgets();
      };
      wrapped._hooked = true;
      window.renderHome = wrapped;
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    checkPinLock();
    ensureWidgetsContainer();
    hookRenderHome();
    updateSmartWidgets();
    setTimeout(() => {
      hookRenderHome();
      updateSmartWidgets();
    }, 600);
  });
})();
