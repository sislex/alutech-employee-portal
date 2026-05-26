import type { Department } from "../shared/types";

// MOCK: Replace with GET /api/departments.
export const departments: Department[] = [
  {
    id: "production",
    name: "Производственный отдел",
    description: "Обеспечивает выпуск продукции, координацию смен и контроль качества.",
    managerId: "u-6",
    phone: "+375 17 000-01-00",
    email: "production@alutech.example",
    functions: [
      "Планирование производственных смен",
      "Контроль выпуска продукции",
      "Координация мастеров и операторов",
    ],
    documents: [
      { id: "d-p1", title: "Регламент производственных смен.pdf", date: "2026-02-10" },
      { id: "d-p2", title: "Стандарты ОТК.pdf", date: "2026-03-01" },
    ],
    tasks: [
      { id: "t-p1", title: "План выпуска на квартал II", due: "2026-06-01", status: "in_progress" },
      { id: "t-p2", title: "Аудит линии №2", due: "2026-05-30", status: "open" },
    ],
  },
  {
    id: "sales",
    name: "Отдел продаж",
    description: "Привлечение клиентов, сопровождение сделок и развитие партнёрской сети.",
    managerId: "u-12",
    phone: "+375 17 000-02-00",
    email: "sales@alutech.example",
    functions: [
      "Работа с клиентами",
      "Подготовка коммерческих предложений",
      "Контроль сделок и договоров",
    ],
    documents: [
      { id: "d-s1", title: "Прайс-лист 2026.xlsx", date: "2026-04-15" },
      { id: "d-s2", title: "Шаблон договора поставки.docx", date: "2026-01-20" },
    ],
    tasks: [
      { id: "t-s1", title: "Закрыть сделку «ТД-Север»", due: "2026-05-29", status: "in_progress" },
      { id: "t-s2", title: "Подготовить КП для «АльфаГрупп»", due: "2026-05-27", status: "open" },
    ],
  },
  {
    id: "it",
    name: "IT-отдел",
    description: "Поддерживает внутренние сервисы, развивает корпоративные системы и инфраструктуру.",
    managerId: "u-2",
    phone: "+375 17 000-00-00",
    email: "it@alutech.example",
    functions: [
      "Поддержка внутренних систем",
      "Разработка корпоративных сервисов",
      "Администрирование инфраструктуры",
    ],
    documents: [
      { id: "d-i1", title: "Карта IT-сервисов.pdf", date: "2026-03-12" },
      { id: "d-i2", title: "Регламент доступа.pdf", date: "2026-02-22" },
    ],
    tasks: [
      { id: "t-i1", title: "Релиз личного кабинета v1.0", due: "2026-06-15", status: "in_progress" },
      { id: "t-i2", title: "Обновление почтового сервера", due: "2026-05-26", status: "open" },
    ],
  },
  {
    id: "hr",
    name: "HR-отдел",
    description: "Подбор, адаптация и развитие сотрудников предприятия.",
    managerId: "u-19",
    phone: "+375 17 000-03-00",
    email: "hr@alutech.example",
    functions: [
      "Подбор персонала",
      "Кадровое сопровождение",
      "Обучение сотрудников",
    ],
    documents: [
      { id: "d-h1", title: "Положение об оплате труда.pdf", date: "2026-01-10" },
      { id: "d-h2", title: "Программа адаптации.pdf", date: "2026-04-01" },
    ],
    tasks: [
      { id: "t-h1", title: "Закрыть 3 вакансии в IT", due: "2026-06-10", status: "in_progress" },
      { id: "t-h2", title: "Провести welcome-тренинг", due: "2026-05-28", status: "open" },
    ],
  },
];
