window.INITIAL_DEBTS = [
  {
    "id": 1,
    "name": "Mono 5000 (до завтра)",
    "bank": "Monobank",
    "initial": 5000,
    "remaining": 5000,
    "min": "відсотки",
    "priority": 1,
    "note": "Кредит до завтра"
  },
  {
    "id": 2,
    "name": "Mono 10000 (до завтра)",
    "bank": "Monobank",
    "initial": 10000,
    "remaining": 10000,
    "min": "відсотки",
    "priority": 1,
    "note": "Кредит до завтра"
  },
  {
    "id": 3,
    "name": "Mono 13500 (до завтра)",
    "bank": "Monobank",
    "initial": 13500,
    "remaining": 13500,
    "min": "відсотки",
    "priority": 1,
    "note": "Кредит до завтра"
  },
  {
    "id": 4,
    "name": "Mono Покупка частинами",
    "bank": "Monobank",
    "initial": 12450,
    "remaining": 12450,
    "min": "1 383 ₴",
    "priority": 2,
    "note": "Щомісячний платіж"
  },
  {
    "id": 5,
    "name": "Mono Розстрочка 24 міс.",
    "bank": "Monobank",
    "initial": 28800,
    "remaining": 28800,
    "min": "1 600 ₴",
    "priority": 2,
    "note": "Щомісячний платіж"
  },
  {
    "id": 6,
    "name": "Mono Чорна картка (ліміт)",
    "bank": "Monobank",
    "initial": 35000,
    "remaining": 35000,
    "min": "1 750 ₴",
    "priority": 2,
    "note": "Кредитний ліміт"
  },
  {
    "id": 7,
    "name": "Ідея Банк (кредитна картка)",
    "bank": "Ідея Банк",
    "initial": 47000,
    "remaining": 47000,
    "min": "2 500 ₴",
    "priority": 1,
    "note": "Ліміт 50 000 ₴"
  },
  {
    "id": 8,
    "name": "ПриватБанк Універсальна",
    "bank": "ПриватБанк",
    "initial": 25000,
    "remaining": 25000,
    "min": "1 250 ₴",
    "priority": 2,
    "note": "Кредитний ліміт"
  },
  {
    "id": 9,
    "name": "ПриватБанк Оплата частинами",
    "bank": "ПриватБанк",
    "initial": 9600,
    "remaining": 9600,
    "min": "1 200 ₴",
    "priority": 2,
    "note": "Щомісячний платіж"
  },
  {
    "id": 10,
    "name": "А-Банк Зелена картка",
    "bank": "А-Банк",
    "initial": 20000,
    "remaining": 20000,
    "min": "1 100 ₴",
    "priority": 2,
    "note": "Кредитний ліміт"
  },
  {
    "id": 11,
    "name": "А-Банк Плати частинами",
    "bank": "А-Банк",
    "initial": 8400,
    "remaining": 8400,
    "min": "1 050 ₴",
    "priority": 2,
    "note": "Щомісячний платіж"
  },
  {
    "id": 12,
    "name": "ПУМБ ВсеМожу",
    "bank": "ПУМБ",
    "initial": 18000,
    "remaining": 18000,
    "min": "1 000 ₴",
    "priority": 2,
    "note": "Кредитна картка"
  },
  {
    "id": 13,
    "name": "NovaPay (відкладений)",
    "bank": "NovaPay",
    "initial": 6500,
    "remaining": 6500,
    "min": "3 250 ₴",
    "priority": 1,
    "note": "Погашення з січня"
  },
  {
    "id": 14,
    "name": "Новий борг №1",
    "bank": "Приватна позика",
    "initial": 15000,
    "remaining": 15000,
    "min": "2 500 ₴",
    "priority": 1,
    "note": "Без відсотків"
  },
  {
    "id": 15,
    "name": "Новий борг №2",
    "bank": "Приватна позика",
    "initial": 10000,
    "remaining": 10000,
    "min": "2 000 ₴",
    "priority": 1,
    "note": "Без відсотків"
  },
  {
    "id": 16,
    "name": "Сімейний резервний борг",
    "bank": "Інше",
    "initial": 12000,
    "remaining": 12000,
    "min": "1 500 ₴",
    "priority": 3,
    "note": "За планом"
  }
];

window.MONTHS = ["Грудень 2026", "Січень 2027", "Лютий 2027", "Березень 2027", "Квітень 2027", "Травень 2027", "Червень 2027", "Липень 2027", "Серпень 2027", "Вересень 2027", "Жовтень 2027", "Листопад 2027"];

window.INITIAL_JOURNAL = [
  {
    "id": "j0",
    "date": "27.12.2026",
    "type": "income",
    "category": "Стартова каса",
    "amount": 14000,
    "comment": "Початковий залишок",
    "debtId": null
  }
];

window.INCOME_CATEGORIES = ["Зарплата (10-те)", "Зарплата (25-те)", "Зарплата дружини", "Підробіток / Бонус", "Інший дохід"];

window.EXPENSE_CATEGORIES = ["Продукти", "Сигарети", "Таксі дружини", "Бензин / Авто", "Собака (пелюшки/корм)", "Квартира / Комуналка", "Побут / Інше"];

window.DEFAULT_PLAN = [
  {
    "m": 0,
    "freeMode": true,
    "income": 14000,
    "rent": 0,
    "house": 0,
    "housePct": 0,
    "debts": 0
  },
  {
    "m": 1,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 45578.79
  },
  {
    "m": 2,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 60491.64
  },
  {
    "m": 3,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59544.97
  },
  {
    "m": 4,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59944.97
  },
  {
    "m": 5,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59352.09
  },
  {
    "m": 6,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59424.31
  },
  {
    "m": 7,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59437.18
  },
  {
    "m": 8,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59437.18
  },
  {
    "m": 9,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59437.18
  },
  {
    "m": 10,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 59237.18
  },
  {
    "m": 11,
    "freeMode": false,
    "income": 100000,
    "rent": 14675,
    "house": 18500,
    "housePct": 18.5,
    "debts": 38437.18
  }
];

window.INITIAL_CHECKLIST = [
  {
    "id": "c1",
    "month": 1,
    "date": "10.01.2027",
    "name": "NovaPay (відкладений)",
    "purpose": "Погашення боргу",
    "amount": 3250,
    "isClose": true,
    "debtId": 13
  },
  {
    "id": "c2",
    "month": 1,
    "date": "10.01.2027",
    "name": "Mono 5000 (до завтра)",
    "purpose": "Закриття позики",
    "amount": 5000,
    "isClose": true,
    "debtId": 1
  },
  {
    "id": "c3",
    "month": 1,
    "date": "12.01.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c4",
    "month": 1,
    "date": "12.01.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c5",
    "month": 1,
    "date": "15.01.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Мін. платіж + тіло",
    "amount": 4500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c6",
    "month": 1,
    "date": "15.01.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c7",
    "month": 1,
    "date": "18.01.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c8",
    "month": 1,
    "date": "20.01.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Плановий платіж",
    "amount": 2250,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c9",
    "month": 1,
    "date": "20.01.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c10",
    "month": 1,
    "date": "25.01.2027",
    "name": "А-Банк Зелена + Плати частинами",
    "purpose": "Плановий платіж",
    "amount": 2150,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c11",
    "month": 1,
    "date": "25.01.2027",
    "name": "Новий борг №1",
    "purpose": "Повернення частини",
    "amount": 5000,
    "isClose": false,
    "debtId": 14
  },
  {
    "id": "c12",
    "month": 1,
    "date": "25.01.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Плановий платіж",
    "amount": 1500,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c13",
    "month": 2,
    "date": "10.02.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c14",
    "month": 2,
    "date": "10.02.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": true,
    "debtId": 2
  },
  {
    "id": "c15",
    "month": 2,
    "date": "12.02.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c16",
    "month": 2,
    "date": "12.02.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c17",
    "month": 2,
    "date": "15.02.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c18",
    "month": 2,
    "date": "18.02.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c19",
    "month": 2,
    "date": "20.02.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c20",
    "month": 2,
    "date": "20.02.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c21",
    "month": 2,
    "date": "22.02.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c22",
    "month": 2,
    "date": "25.02.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c23",
    "month": 2,
    "date": "25.02.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c24",
    "month": 2,
    "date": "25.02.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 14
  },
  {
    "id": "c25",
    "month": 3,
    "date": "10.03.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c26",
    "month": 3,
    "date": "10.03.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": true,
    "debtId": 2
  },
  {
    "id": "c27",
    "month": 3,
    "date": "12.03.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c28",
    "month": 3,
    "date": "12.03.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c29",
    "month": 3,
    "date": "15.03.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c30",
    "month": 3,
    "date": "18.03.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c31",
    "month": 3,
    "date": "20.03.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c32",
    "month": 3,
    "date": "20.03.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c33",
    "month": 3,
    "date": "22.03.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c34",
    "month": 3,
    "date": "25.03.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c35",
    "month": 3,
    "date": "25.03.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c36",
    "month": 3,
    "date": "25.03.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": true,
    "debtId": 14
  },
  {
    "id": "c37",
    "month": 4,
    "date": "10.04.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c38",
    "month": 4,
    "date": "10.04.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": true,
    "debtId": 3
  },
  {
    "id": "c39",
    "month": 4,
    "date": "12.04.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c40",
    "month": 4,
    "date": "12.04.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c41",
    "month": 4,
    "date": "15.04.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c42",
    "month": 4,
    "date": "18.04.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c43",
    "month": 4,
    "date": "20.04.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c44",
    "month": 4,
    "date": "20.04.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c45",
    "month": 4,
    "date": "22.04.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c46",
    "month": 4,
    "date": "25.04.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c47",
    "month": 4,
    "date": "25.04.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c48",
    "month": 4,
    "date": "25.04.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 15
  },
  {
    "id": "c49",
    "month": 5,
    "date": "10.05.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c50",
    "month": 5,
    "date": "10.05.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": true,
    "debtId": 3
  },
  {
    "id": "c51",
    "month": 5,
    "date": "12.05.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c52",
    "month": 5,
    "date": "12.05.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c53",
    "month": 5,
    "date": "15.05.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c54",
    "month": 5,
    "date": "18.05.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c55",
    "month": 5,
    "date": "20.05.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c56",
    "month": 5,
    "date": "20.05.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c57",
    "month": 5,
    "date": "22.05.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c58",
    "month": 5,
    "date": "25.05.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c59",
    "month": 5,
    "date": "25.05.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c60",
    "month": 5,
    "date": "25.05.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": true,
    "debtId": 15
  },
  {
    "id": "c61",
    "month": 6,
    "date": "10.06.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c62",
    "month": 6,
    "date": "10.06.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": false,
    "debtId": 3
  },
  {
    "id": "c63",
    "month": 6,
    "date": "12.06.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c64",
    "month": 6,
    "date": "12.06.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c65",
    "month": 6,
    "date": "15.06.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c66",
    "month": 6,
    "date": "18.06.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c67",
    "month": 6,
    "date": "20.06.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c68",
    "month": 6,
    "date": "20.06.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c69",
    "month": 6,
    "date": "22.06.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c70",
    "month": 6,
    "date": "25.06.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c71",
    "month": 6,
    "date": "25.06.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c72",
    "month": 6,
    "date": "25.06.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 15
  },
  {
    "id": "c73",
    "month": 7,
    "date": "10.07.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c74",
    "month": 7,
    "date": "10.07.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": false,
    "debtId": 3
  },
  {
    "id": "c75",
    "month": 7,
    "date": "12.07.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c76",
    "month": 7,
    "date": "12.07.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c77",
    "month": 7,
    "date": "15.07.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c78",
    "month": 7,
    "date": "18.07.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c79",
    "month": 7,
    "date": "20.07.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c80",
    "month": 7,
    "date": "20.07.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c81",
    "month": 7,
    "date": "22.07.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c82",
    "month": 7,
    "date": "25.07.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c83",
    "month": 7,
    "date": "25.07.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c84",
    "month": 7,
    "date": "25.07.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 15
  },
  {
    "id": "c85",
    "month": 8,
    "date": "10.08.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c86",
    "month": 8,
    "date": "10.08.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": false,
    "debtId": 3
  },
  {
    "id": "c87",
    "month": 8,
    "date": "12.08.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c88",
    "month": 8,
    "date": "12.08.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c89",
    "month": 8,
    "date": "15.08.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c90",
    "month": 8,
    "date": "18.08.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c91",
    "month": 8,
    "date": "20.08.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c92",
    "month": 8,
    "date": "20.08.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c93",
    "month": 8,
    "date": "22.08.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": true,
    "debtId": 9
  },
  {
    "id": "c94",
    "month": 8,
    "date": "25.08.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c95",
    "month": 8,
    "date": "25.08.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c96",
    "month": 8,
    "date": "25.08.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 15
  },
  {
    "id": "c97",
    "month": 9,
    "date": "10.09.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c98",
    "month": 9,
    "date": "10.09.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": false,
    "debtId": 3
  },
  {
    "id": "c99",
    "month": 9,
    "date": "12.09.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c100",
    "month": 9,
    "date": "12.09.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c101",
    "month": 9,
    "date": "15.09.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": true,
    "debtId": 4
  },
  {
    "id": "c102",
    "month": 9,
    "date": "18.09.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c103",
    "month": 9,
    "date": "20.09.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c104",
    "month": 9,
    "date": "20.09.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": true,
    "debtId": 8
  },
  {
    "id": "c105",
    "month": 9,
    "date": "22.09.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c106",
    "month": 9,
    "date": "25.09.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": true,
    "debtId": 10
  },
  {
    "id": "c107",
    "month": 9,
    "date": "25.09.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": true,
    "debtId": 12
  },
  {
    "id": "c108",
    "month": 9,
    "date": "25.09.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 15
  },
  {
    "id": "c109",
    "month": 10,
    "date": "10.10.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c110",
    "month": 10,
    "date": "10.10.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": false,
    "debtId": 3
  },
  {
    "id": "c111",
    "month": 10,
    "date": "12.10.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c112",
    "month": 10,
    "date": "12.10.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c113",
    "month": 10,
    "date": "15.10.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c114",
    "month": 10,
    "date": "18.10.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c115",
    "month": 10,
    "date": "20.10.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": true,
    "debtId": 6
  },
  {
    "id": "c116",
    "month": 10,
    "date": "20.10.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c117",
    "month": 10,
    "date": "22.10.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c118",
    "month": 10,
    "date": "25.10.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c119",
    "month": 10,
    "date": "25.10.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c120",
    "month": 10,
    "date": "25.10.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 15
  },
  {
    "id": "c121",
    "month": 11,
    "date": "10.11.2027",
    "name": "Ідея Банк (кредитна картка)",
    "purpose": "Погашення тіла",
    "amount": 5500,
    "isClose": false,
    "debtId": 7
  },
  {
    "id": "c122",
    "month": 11,
    "date": "10.11.2027",
    "name": "Mono 10000 / 13500 (до завтра)",
    "purpose": "Зменшення позики",
    "amount": 4500,
    "isClose": false,
    "debtId": 3
  },
  {
    "id": "c123",
    "month": 11,
    "date": "12.11.2027",
    "name": "Оренда квартири",
    "purpose": "250 €",
    "amount": 12175,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c124",
    "month": 11,
    "date": "12.11.2027",
    "name": "Комунальні послуги",
    "purpose": "ЖКГ",
    "amount": 2500,
    "isClose": false,
    "debtId": null
  },
  {
    "id": "c125",
    "month": 11,
    "date": "15.11.2027",
    "name": "Mono Покупка частинами",
    "purpose": "Плановий платіж",
    "amount": 1383,
    "isClose": false,
    "debtId": 4
  },
  {
    "id": "c126",
    "month": 11,
    "date": "18.11.2027",
    "name": "Mono Розстрочка 24 міс.",
    "purpose": "Плановий платіж",
    "amount": 1600,
    "isClose": false,
    "debtId": 5
  },
  {
    "id": "c127",
    "month": 11,
    "date": "20.11.2027",
    "name": "Mono Чорна картка (ліміт)",
    "purpose": "Зменшення ліміту",
    "amount": 4000,
    "isClose": false,
    "debtId": 6
  },
  {
    "id": "c128",
    "month": 11,
    "date": "20.11.2027",
    "name": "ПриватБанк Універсальна",
    "purpose": "Погашення боргу",
    "amount": 3000,
    "isClose": false,
    "debtId": 8
  },
  {
    "id": "c129",
    "month": 11,
    "date": "22.11.2027",
    "name": "ПриватБанк Оплата частинами",
    "purpose": "Плановий платіж",
    "amount": 1200,
    "isClose": false,
    "debtId": 9
  },
  {
    "id": "c130",
    "month": 11,
    "date": "25.11.2027",
    "name": "А-Банк Зелена картка",
    "purpose": "Погашення боргу",
    "amount": 2500,
    "isClose": false,
    "debtId": 10
  },
  {
    "id": "c131",
    "month": 11,
    "date": "25.11.2027",
    "name": "ПУМБ ВсеМожу",
    "purpose": "Погашення боргу",
    "amount": 2200,
    "isClose": false,
    "debtId": 12
  },
  {
    "id": "c132",
    "month": 11,
    "date": "25.11.2027",
    "name": "Новий борг №1 / №2",
    "purpose": "Повернення позики",
    "amount": 5000,
    "isClose": false,
    "debtId": 15
  }
];
