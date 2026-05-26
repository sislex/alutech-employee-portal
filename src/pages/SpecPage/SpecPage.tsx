import { ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Badge } from "../../app/components/ui/badge";
import { Separator } from "../../app/components/ui/separator";
import { PageTitle } from "../../shared/ui/PageTitle";
import {
  LoginMockup,
  ProfileMockup,
  ScheduleMockup,
  AttendanceMockup,
  DepartmentMockup,
  OrgMockup,
  SettingsMockup,
  AssistantMockup,
} from "./mockups";

// ---------- Types ----------
interface UsageStep {
  title: string;
  desc: string;
}
interface InfoLocation {
  area: string;
  what: string;
}
interface PageSpec {
  id: string;
  num: number;
  title: string;
  route: string;
  purpose: string;
  audience: string;
  mockup: React.ReactNode;
  locations: InfoLocation[]; // where info lives on the page
  usage: UsageStep[];        // how to use
  components: string[];
  redux: string[];
  improvements: string[];    // future work
  states?: string[];
}

// ---------- General data ----------
const tech = [
  { name: "React 18", role: "UI-фреймворк, функциональные компоненты + хуки" },
  { name: "TypeScript", role: "Статическая типизация, строгие интерфейсы доменных сущностей" },
  { name: "Redux Toolkit", role: "Глобальное состояние, срезы по доменам, типизированные хуки" },
  { name: "React Router 7", role: "Маршрутизация, защищённые роуты, навигация" },
  { name: "Tailwind CSS v4", role: "Утилитарные стили, токены темы через CSS-переменные" },
  { name: "shadcn/ui + Radix UI", role: "Доступные базовые компоненты (Dialog, Sheet, Select, Tabs и др.)" },
  { name: "Recharts", role: "Графики посещаемости и аналитика рабочего времени" },
  { name: "Lucide Icons", role: "Иконографика интерфейса" },
  { name: "date-fns", role: "Работа с датами календаря и расписания" },
];

const architectureLayers = [
  {
    name: "src/app/",
    desc: "Корень приложения: store, routes, App.tsx, провайдеры темы и Redux. Здесь же uiSlice — общие UI-состояния (сайдбар, выбранный отдел).",
    files: ["App.tsx", "store.ts", "routes.tsx", "uiSlice.ts"],
  },
  {
    name: "src/shared/",
    desc: "Переиспользуемая инфраструктура: layout (AppLayout, Header, Sidebar, MobileNavigation), общие UI-компоненты (PageTitle, StatusBadge, UserAvatar, EmptyState, LoadingState), хуки (useTheme, useDensity), утилиты (formatters, labels) и типы.",
    files: ["layout/", "ui/", "hooks/", "utils/", "types/"],
  },
  {
    name: "src/entities/",
    desc: "Сущности предметной области и их карточки-представления: EmployeeCard, DepartmentCard. Не содержат бизнес-логики — только props.",
    files: ["employee/", "department/"],
  },
  {
    name: "src/features/",
    desc: "Бизнес-логика по доменам: Redux-срезы, контейнерные компоненты (формы профиля, календарь, диаграмма оргструктуры, секции настроек).",
    files: ["auth/", "profile/", "schedule/", "attendance/", "departments/", "organization/", "settings/", "assistant/"],
  },
  {
    name: "src/pages/",
    desc: "Страницы-контейнеры. Каждая страница собирает features и общий layout, работает с Redux через типизированные хуки useAppSelector / useAppDispatch.",
    files: ["LoginPage/", "ProfilePage/", "SchedulePage/", "AttendancePage/", "DepartmentPage/", "OrganizationPage/", "SettingsPage/", "AssistantPage/", "SpecPage/"],
  },
  {
    name: "src/mock/",
    desc: "Тестовые данные предприятия Алютех: сотрудники, отделы, расписание, посещаемость. Все mock-файлы помечены комментариями — при подключении backend заменяются на REST-вызовы.",
    files: ["employees.ts", "departments.ts", "schedule.ts", "attendance.ts"],
  },
];

const reduxSlices = [
  { name: "authSlice", desc: "Авторизация: isAuthenticated, userId, loading, error, rememberMe" },
  { name: "userSlice", desc: "Текущий сотрудник: данные, editMode, saveStatus, validationErrors" },
  { name: "departmentsSlice", desc: "Отделы и список сотрудников предприятия" },
  { name: "scheduleSlice", desc: "События календаря, режим (день/неделя/месяц), фильтр типа, курсор-дата" },
  { name: "attendanceSlice", desc: "Записи посещаемости и выбранный период отчёта" },
  { name: "settingsSlice", desc: "Тема, язык, размер шрифта, плотность, уведомления" },
  { name: "uiSlice", desc: "Локальные UI-флаги: открытие сайдбара, выбранный отдел/сотрудник" },
  { name: "assistantSlice", desc: "История сообщений чата (messages[]), флаг обработки запроса (thinking)" },
];

// ---------- Per-page specs ----------
const pages: PageSpec[] = [
  {
    id: "login",
    num: 1,
    title: "Авторизация",
    route: "/login",
    purpose: "Точка входа в систему. Защищает приватные разделы и фиксирует личность пользователя.",
    audience: "Любой сотрудник, имеющий корпоративные учётные данные.",
    mockup: <LoginMockup />,
    locations: [
      { area: "Верхний правый угол", what: "Переключатель темы — доступен ещё до входа" },
      { area: "Центральная карточка", what: "Логотип Алютех и подпись «Личный кабинет работника»" },
      { area: "Поля формы", what: "Логин и пароль с валидацией и подсказками" },
      { area: "Под формой", what: "Чекбокс «Запомнить меня» и ссылка «Забыли пароль?»" },
      { area: "Нижний блок", what: "Подсказка по безопасности и демо-учётные данные" },
      { area: "Над формой при ошибке", what: "Alert красного цвета с текстом ошибки" },
    ],
    usage: [
      { title: "Ввести логин и пароль", desc: "Демо-доступ: любой логин и пароль 12345. Поля валидируются на пустоту." },
      { title: "(Опционально) отметить «Запомнить меня»", desc: "Сохраняет сессию между перезапусками — флаг попадает в authSlice.rememberMe." },
      { title: "Нажать «Войти»", desc: "Показывается индикатор загрузки, затем редирект на /profile. При ошибке — Alert с подсказкой." },
    ],
    components: ["LoginPage", "ThemeToggle", "Alert", "Card", "Input", "Label", "Checkbox", "Button"],
    redux: ["authSlice"],
    states: ["loading", "error", "success"],
    improvements: [
      "Интеграция с корпоративным SSO (OIDC / SAML / Azure AD)",
      "Двухфакторная аутентификация (TOTP / SMS / Push)",
      "Восстановление пароля по корпоративному email",
      "Блокировка после N неудачных попыток + капча",
      "Сохранение refresh-токена в httpOnly cookie и автообновление сессии",
      "Логирование попыток входа для аудита службой безопасности",
    ],
  },
  {
    id: "profile",
    num: 2,
    title: "Мой профиль",
    route: "/profile",
    purpose: "Просмотр и редактирование персональных, рабочих и контактных данных сотрудника.",
    audience: "Текущий авторизованный сотрудник (роль «работник»).",
    mockup: <ProfileMockup />,
    locations: [
      { area: "Левая карточка", what: "Аватар, ФИО, должность, статус занятости, табельный номер, дата приёма, график" },
      { area: "Блок «Рабочая информация»", what: "Отдел, руководитель, рабочее место, кабинет" },
      { area: "Блок «Контактная информация»", what: "Email, рабочий и личный телефоны, дата рождения" },
      { area: "Блок «Экстренный контакт»", what: "Имя, телефон и кем приходится близкий человек" },
      { area: "Шапка страницы", what: "Кнопка «Редактировать» (в режиме просмотра)" },
      { area: "Над контентом при сохранении", what: "Зелёный Alert с уведомлением об успехе" },
    ],
    usage: [
      { title: "Просмотр", desc: "По умолчанию страница в режиме view — данные показаны read-only в виде структурированных карточек." },
      { title: "Войти в редактирование", desc: "Нажать «Редактировать» — карточки превращаются в форму. enterEdit() в userSlice." },
      { title: "Изменить поля", desc: "Поля сгруппированы по блокам. Валидация: email формат, обязательная должность." },
      { title: "Сохранить или отменить", desc: "«Сохранить» вызывает saveProfile, «Отменить» откатывает изменения через cancelEdit()." },
    ],
    components: ["ProfilePage", "ProfileView", "ProfileForm", "UserAvatar", "StatusBadge", "PageTitle"],
    redux: ["userSlice"],
    states: ["view", "edit", "validation error", "success save"],
    improvements: [
      "Загрузка и обрезка фотографии профиля",
      "История изменений профиля (audit log)",
      "Двойное подтверждение для критичных полей (телефон, email)",
      "Запрос изменения должности/отдела через HR-флоу с approve",
      "Личные документы: трудовой договор, справки 2-НДФЛ, отпускные приказы",
      "Интеграция с корпоративным календарём для синхронизации графика",
      "Привязка пропуска и табельного номера к контролю доступа в офис",
    ],
  },
  {
    id: "schedule",
    num: 3,
    title: "Расписание",
    route: "/schedule",
    purpose: "Календарь сотрудника со сменами, встречами, отпусками, больничными, командировками и удалёнными днями.",
    audience: "Сотрудник для планирования личного времени и контроля рабочих обязательств.",
    mockup: <ScheduleMockup />,
    locations: [
      { area: "Шапка страницы", what: "Фильтр по типу события + переключатель режима (день / неделя / месяц)" },
      { area: "Левая часть", what: "Месячная сетка календаря с цветовыми метками событий" },
      { area: "Правая колонка — «Сегодня»", what: "События текущего дня с временем" },
      { area: "Правая колонка — «Эта неделя»", what: "Все события ближайших 7 дней с указанием даты" },
      { area: "Правая колонка — «Ближайшие события»", what: "Топ-5 будущих событий в хронологическом порядке" },
      { area: "Модальное окно", what: "Открывается при клике на событие: тип, дата, время, описание" },
    ],
    usage: [
      { title: "Выбрать режим просмотра", desc: "Tabs «День / Неделя / Месяц» — переключает viewMode в scheduleSlice." },
      { title: "Отфильтровать события", desc: "Select «Тип события» — фильтрует видимые события (только смены / только отпуска и т.д.)." },
      { title: "Открыть детали", desc: "Клик по плашке события в календаре или в боковой колонке открывает модальную карточку." },
      { title: "Сориентироваться по неделе", desc: "Использовать боковые блоки «Сегодня» и «Эта неделя» для быстрого обзора." },
    ],
    components: ["SchedulePage", "ScheduleCalendar", "Dialog", "Tabs", "Select", "StatusBadge"],
    redux: ["scheduleSlice"],
    improvements: [
      "Полноценные режимы недели и дня с тайм-слотами по часам",
      "Drag & drop переноса смен (для руководителя)",
      "Заявка на отпуск/отгул прямо из календаря с согласованием",
      "Синхронизация с Google Calendar / Outlook через iCal",
      "Конфликты событий и предупреждения о пересечениях",
      "Повторяющиеся события (recurring) с RRULE",
      "Печать и экспорт расписания в PDF",
    ],
  },
  {
    id: "attendance",
    num: 4,
    title: "Посещаемость",
    route: "/attendance",
    purpose: "Учёт фактического рабочего времени, опозданий, переработок и отсутствий. Отчёты за день / неделю / месяц.",
    audience: "Сотрудник для самоконтроля, HR/руководитель — для сводок (роли в развитии).",
    mockup: <AttendanceMockup />,
    locations: [
      { area: "Верхний ряд карточек", what: "Сводка: отработано сегодня, опоздание, переработка, статус дня" },
      { area: "Шапка страницы", what: "Переключатель периода: день / неделя / месяц" },
      { area: "Центральный график", what: "Гистограмма отработанных часов за последние 7 дней (Recharts)" },
      { area: "Правая колонка — Timeline", what: "Точки рабочего дня: пришёл → перерыв → возврат → ушёл" },
      { area: "Нижняя таблица", what: "История посещений: дата, приход, перерыв, уход, опоздание, переработка, статус" },
      { area: "Статусы в таблице", what: "Цветные StatusBadge: вовремя, опоздание, переработка, отсутствие, удалённо" },
    ],
    usage: [
      { title: "Оценить день", desc: "Сводные карточки сверху показывают итоги текущего рабочего дня." },
      { title: "Просмотреть динамику", desc: "Гистограмма по дням позволяет увидеть, сколько часов отработано на этой неделе." },
      { title: "Разобрать день", desc: "Timeline справа показывает все ключевые точки рабочего дня с временем." },
      { title: "Изучить историю", desc: "Таблица внизу прокручивается, фильтруется по периоду через табы." },
    ],
    components: ["AttendancePage", "AttendanceTimeline", "Table", "BarChart (Recharts)", "Tabs", "StatusBadge"],
    redux: ["attendanceSlice"],
    improvements: [
      "Интеграция со СКУД / турникетами для автоматической фиксации входа/выхода",
      "Биометрия (отпечаток / face id) при входе в офис",
      "Учёт удалённой работы через приложение (gps / IP-белый список)",
      "Объяснение опозданий: комментарий сотрудника + согласование руководителем",
      "Экспорт табеля учёта рабочего времени в 1С / SAP",
      "KPI и нормативы: процент опозданий, средняя переработка, бонусы за пунктуальность",
      "Уведомления о забытом check-out в конце дня",
    ],
  },
  {
    id: "department",
    num: 5,
    title: "Мой отдел",
    route: "/department",
    purpose: "Информация о подразделении сотрудника, коллегах, задачах и документах отдела.",
    audience: "Сотрудник — для знакомства с коллегами и доступа к документам отдела.",
    mockup: <DepartmentMockup />,
    locations: [
      { area: "Верхняя левая карточка", what: "Название, описание, контакты, основные функции отдела" },
      { area: "Верхняя правая карточка", what: "Руководитель отдела с быстрым доступом к карточке" },
      { area: "Центральный блок", what: "Сетка карточек сотрудников с поиском и фильтром по должности" },
      { area: "Карточка сотрудника", what: "Аватар, ФИО, должность, статус, email, телефон, кабинет" },
      { area: "Нижняя карточка", what: "Документы отдела: регламенты, приказы, шаблоны с датами" },
      { area: "Боковая панель (Sheet)", what: "Открывается при клике на коллегу — расширенная карточка" },
    ],
    usage: [
      { title: "Изучить отдел", desc: "Верхние карточки дают общее представление: чем занимается, кто руководит, как связаться." },
      { title: "Найти коллегу", desc: "Поиск по ФИО/email + фильтр по должности позволяют быстро найти нужного человека." },
      { title: "Открыть карточку", desc: "Клик по карточке коллеги открывает боковую панель с контактами и статусом." },
      { title: "Скачать документ", desc: "Список документов отдела внизу — будет ссылкой на скачивание после интеграции хранилища." },
    ],
    components: ["DepartmentPage", "EmployeeCard", "Sheet", "Input", "Select", "Card"],
    redux: ["departmentsSlice", "userSlice"],
    improvements: [
      "Чат отдела и групповые звонки (интеграция с Teams / Mattermost)",
      "Канбан задач отдела с привязкой к сотрудникам",
      "Календарь отпусков отдела с предотвращением одновременных отсутствий",
      "Полноценное файловое хранилище с правами доступа и версионированием",
      "Внутренний рейтинг и kudos между коллегами",
      "Аналитика загрузки сотрудников по задачам",
      "Карта офиса с указанием рабочих мест",
    ],
  },
  {
    id: "organization",
    num: 6,
    title: "Оргструктура",
    route: "/organization",
    purpose: "Интерактивная диаграмма предприятия — иерархия 4 отделов с быстрым доступом к деталям.",
    audience: "Сотрудник — для понимания структуры компании и поиска нужного отдела/коллеги.",
    mockup: <OrgMockup />,
    locations: [
      { area: "Шапка страницы", what: "Глобальный поиск по отделам и сотрудникам" },
      { area: "Центральная часть", what: "SVG-диаграмма: «Алютех» сверху и 4 отдела ниже, соединённые линиями" },
      { area: "Карточка отдела на диаграмме", what: "Краткая информация: название, описание, руководитель, число сотрудников" },
      { area: "Правая панель", what: "Детали выбранного отдела: функции, контакты, список сотрудников" },
      { area: "Под диаграммой при поиске", what: "Карточки найденных сотрудников из любых отделов" },
      { area: "Мобильная версия", what: "Диаграмма трансформируется в вертикальный список с иерархией" },
    ],
    usage: [
      { title: "Выбрать отдел", desc: "Клик по блоку отдела на диаграмме — блок подсвечивается, справа открываются детали." },
      { title: "Найти отдел/сотрудника", desc: "Поиск в шапке: при совпадении по сотруднику показывается доп. блок с карточками." },
      { title: "Изучить функции", desc: "В правой панели — основные функции выбранного отдела и список всех его сотрудников." },
    ],
    components: ["OrganizationPage", "OrganizationChart", "EmployeeCard", "Input"],
    redux: ["departmentsSlice", "uiSlice (selectedDepartmentId)"],
    improvements: [
      "Поддержка многоуровневой иерархии (управления → отделы → группы)",
      "Реальный граф через react-flow или d3-hierarchy с zoom/pan",
      "Просмотр свободных вакансий по отделам",
      "Подсветка цепочки руководства от сотрудника до CEO",
      "Экспорт диаграммы в PNG/SVG/PDF",
      "Динамическая загрузка ветвей (lazy) для крупных компаний",
      "Аналитика: численность отделов в динамике",
    ],
  },
  {
    id: "settings",
    num: 7,
    title: "Настройки интерфейса",
    route: "/settings",
    purpose: "Персонализация внешнего вида и настройка каналов уведомлений.",
    audience: "Любой сотрудник.",
    mockup: <SettingsMockup />,
    locations: [
      { area: "Левая карточка «Внешний вид»", what: "Тема, язык, размер шрифта, плотность интерфейса" },
      { area: "Правая карточка «Уведомления»", what: "Email, Push, уведомления по доменам (расписание, посещаемость, отдел)" },
      { area: "Нижний блок «Превью»", what: "Карточка с примерами кнопок и текста — показывает результат настроек" },
      { area: "Шапка страницы", what: "Кнопки «Сохранить настройки» и «Сбросить»" },
      { area: "Над контентом при сохранении", what: "Зелёный Alert «Настройки сохранены»" },
    ],
    usage: [
      { title: "Выбрать тему", desc: "Light / Dark / System — System учитывает prefers-color-scheme браузера." },
      { title: "Настроить читаемость", desc: "Размер шрифта и плотность применяются через CSS-переменные на :root." },
      { title: "Управлять уведомлениями", desc: "Каждый канал — отдельный Switch. Изменения мгновенно отражаются в settingsSlice." },
      { title: "Сохранить или сбросить", desc: "«Сохранить» — фиксирует на сервере (TODO), «Сбросить» — возвращает дефолты." },
    ],
    components: ["SettingsPage", "SettingsSection", "Switch", "Select", "Button"],
    redux: ["settingsSlice"],
    improvements: [
      "Сохранение настроек на сервере и синхронизация между устройствами",
      "Полная локализация контента через react-i18next (включая даты, числа, валюты)",
      "Дополнительные темы: high contrast, дальтоник-friendly палитры",
      "Настройки приватности: кто видит мой статус и контакты",
      "Расписание уведомлений (тихие часы)",
      "Подключение Telegram / Viber как канала уведомлений",
      "Шорткаты клавиатуры и их кастомизация",
    ],
  },
  {
    id: "assistant",
    num: 8,
    title: "AI Ассистент",
    route: "/assistant",
    purpose: "Чат-интерфейс для работы с корпоративными данными в диалоговом режиме. Позволяет найти сотрудника, получить сводку посещаемости, узнать расписание и справочную информацию о компании — без перехода между страницами.",
    audience: "Любой авторизованный сотрудник. Особенно полезен новичкам и тем, кто ищет коллег быстро.",
    mockup: <AssistantMockup />,
    locations: [
      { area: "Шапка страницы", what: "Заголовок и кнопка «Очистить» для сброса истории чата" },
      { area: "Область чата", what: "Пузыри сообщений: пользователь справа (primary), ассистент слева с иконкой" },
      { area: "Вложения ассистента", what: "Карточки сотрудников, статистика (посещаемость), список событий расписания, карточки отделов" },
      { area: "Блок предложений", what: "8 быстрых кнопок-подсказок отображаются, пока в чате мало сообщений" },
      { area: "Поле ввода", what: "Input + кнопка «Send» (иконка) — форма с onSubmit, поддержка Enter" },
      { area: "Анимация ожидания", what: "Три анимированных точки (bounce) пока ассистент «думает»" },
    ],
    usage: [
      { title: "Задать вопрос", desc: "Напечатайте запрос или выберите подсказку. Примеры: «найди Марию», «кто в IT-отделе», «мои опоздания», «когда у меня отпуск»." },
      { title: "Получить ответ", desc: "Ассистент разбирает запрос по ключевым словам и ищет в Redux-состоянии (сотрудники, отделы, посещаемость, расписание)." },
      { title: "Изучить вложение", desc: "К ответу может прилагаться карточка: список сотрудников, статистика, события календаря или информация об отделах." },
      { title: "Продолжить диалог", desc: "История сохраняется в assistantSlice на всё время сессии. Кнопка «Очистить» сбрасывает историю." },
    ],
    components: ["AssistantPage", "MessageBubble", "ChatAttachmentView", "Input", "Button", "Card", "PageTitle"],
    redux: ["assistantSlice"],
    states: ["thinking", "empty chat", "with suggestions", "with attachments"],
    improvements: [
      "Замена локального парсера на реальный LLM (Claude API / OpenAI) через эндпоинт /api/assistant с function calling для доступа к данным",
      "Потоковая передача ответов через Server-Sent Events (streaming) вместо задержки setTimeout",
      "Персистентная история чата в localStorage / IndexedDB или на сервере",
      "Контекстные команды-действия: «перейди на страницу расписания», «открой профиль Алексея»",
      "Голосовой ввод через Web Speech API и озвучивание ответов",
      "Поддержка вложений пользователя: прикрепить документ или фото для анализа",
      "RAG-контекст по корпоративной базе знаний: регламенты, приказы, FAQ отдела",
      "Разграничение прав: ассистент не показывает конфиденциальные данные другим сотрудникам (RBAC)",
      "Аналитика популярных запросов для приоритизации функций системы",
    ],
  },
];

// ---------- Helpers ----------
const InfoRow = ({ area, what }: { area: string; what: string }) => (
  <li className="flex flex-col sm:flex-row gap-1 sm:gap-3 py-2 border-b last:border-0">
    <span className="sm:w-56 shrink-0 text-foreground">{area}</span>
    <span className="text-muted-foreground">{what}</span>
  </li>
);

const StepRow = ({ n, step }: { n: number; step: UsageStep }) => (
  <li className="flex gap-3 py-2 border-b last:border-0">
    <span className="shrink-0 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
      {n}
    </span>
    <div>
      <p className="text-foreground">{step.title}</p>
      <p className="text-muted-foreground text-sm">{step.desc}</p>
    </div>
  </li>
);

// ---------- Page ----------
export function SpecPage() {
  return (
    <div className="max-w-5xl mx-auto pb-10">
      <PageTitle
        title="Техническое задание"
        description="Полное описание проекта «Личный кабинет работника Алютех»: цели, технологии, функциональность каждой страницы и план развития."
      />

      {/* About */}
      <Card className="mb-6">
        <CardHeader><CardTitle>О проекте</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <span className="text-foreground">«Личный кабинет работника Алютех»</span> — корпоративный
            портал сотрудника промышленного предприятия. Помогает работнику быстро получить доступ
            к своим данным, расписанию, посещаемости, информации об отделе и оргструктуре компании.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <div className="rounded-md border bg-muted/40 p-3">
              <p className="text-muted-foreground text-xs mb-1">Аудитория</p>
              <p>Сотрудники предприятия (роль «работник»). Архитектура расширяется до ролей руководителя, HR и администратора.</p>
            </div>
            <div className="rounded-md border bg-muted/40 p-3">
              <p className="text-muted-foreground text-xs mb-1">Стиль</p>
              <p>Строгий корпоративный/банковский. Светлая и тёмная темы. Адаптив desktop + mobile.</p>
            </div>
            <div className="rounded-md border bg-muted/40 p-3">
              <p className="text-muted-foreground text-xs mb-1">Цели</p>
              <p>Единая точка входа для сотрудника. Прозрачность данных. Снижение нагрузки на HR и руководителей.</p>
            </div>
            <div className="rounded-md border bg-muted/40 p-3">
              <p className="text-muted-foreground text-xs mb-1">Статус</p>
              <p>Frontend-прототип на mock-данных. Готов к интеграции с backend API (все точки помечены TODO).</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tech */}
      <Card className="mb-6">
        <CardHeader><CardTitle>Технологический стек</CardTitle></CardHeader>
        <CardContent className="text-sm">
          <ul className="space-y-2">
            {tech.map((t) => (
              <li key={t.name} className="flex flex-col sm:flex-row gap-1 sm:gap-4 border-b last:border-0 py-2">
                <span className="sm:w-44 text-primary shrink-0">{t.name}</span>
                <span className="text-muted-foreground">{t.role}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Architecture */}
      <Card className="mb-6">
        <CardHeader><CardTitle>Архитектура и структура папок</CardTitle></CardHeader>
        <CardContent className="text-sm space-y-4">
          <p className="text-muted-foreground">
            Проект построен по принципам Feature-Sliced Design. Контейнеры работают с Redux,
            «глупые» компоненты получают только props, mock-данные и типы вынесены отдельно.
            Такая структура позволяет добавлять новые роли и фичи без переписывания базы.
          </p>
          <div className="space-y-3">
            {architectureLayers.map((l) => (
              <div key={l.name} className="rounded-md border p-3 bg-muted/30">
                <div className="flex items-center gap-2 mb-1">
                  <code className="text-primary">{l.name}</code>
                </div>
                <p className="text-muted-foreground mb-2">{l.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {l.files.map((f) => <Badge key={f} variant="outline">{f}</Badge>)}
                </div>
              </div>
            ))}
          </div>
          <Separator />
          <div>
            <p className="mb-2">Redux-срезы</p>
            <ul className="space-y-2">
              {reduxSlices.map((s) => (
                <li key={s.name} className="flex flex-col sm:flex-row gap-1 sm:gap-4 border-b last:border-0 py-1.5">
                  <code className="sm:w-48 shrink-0 text-primary">{s.name}</code>
                  <span className="text-muted-foreground">{s.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Navigation map */}
      <Card className="mb-8">
        <CardHeader><CardTitle>Карта навигации</CardTitle></CardHeader>
        <CardContent>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            {pages.map((p) => (
              <li key={p.id} className="flex items-center gap-2 rounded-md border p-2.5 bg-muted/30">
                <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">{p.num}</span>
                <span className="flex-1">{p.title}</span>
                <code className="text-muted-foreground text-xs">{p.route}</code>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Pages */}
      <h2 className="mb-4">Страницы приложения</h2>
      <div className="space-y-8">
        {pages.map((p) => (
          <Card key={p.id} id={p.id} className="scroll-mt-20">
            <CardHeader>
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <CardTitle className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-md bg-primary text-primary-foreground flex items-center justify-center">{p.num}</span>
                  <span>{p.title}</span>
                </CardTitle>
                <code className="text-sm text-muted-foreground">{p.route}</code>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 text-sm">
              {/* Mockup + Purpose */}
              <div className="grid gap-4 lg:grid-cols-2">
                <div>{p.mockup}</div>
                <div className="space-y-3">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Назначение</p>
                    <p>{p.purpose}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Кому предназначено</p>
                    <p>{p.audience}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.redux.map((r) => <Badge key={r} variant="secondary">{r}</Badge>)}
                    {p.states?.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
                  </div>
                </div>
              </div>

              {/* Information layout */}
              <div>
                <p className="mb-2">Где какая информация находится</p>
                <ul className="rounded-md border bg-muted/30 px-3">
                  {p.locations.map((l, i) => <InfoRow key={i} {...l} />)}
                </ul>
              </div>

              {/* Usage */}
              <div>
                <p className="mb-2">Как пользоваться</p>
                <ol className="rounded-md border bg-muted/30 px-3">
                  {p.usage.map((u, i) => <StepRow key={i} n={i + 1} step={u} />)}
                </ol>
              </div>

              {/* Components */}
              <div>
                <p className="mb-2">Задействованные компоненты</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.components.map((c) => <Badge key={c} variant="outline">{c}</Badge>)}
                </div>
              </div>

              {/* Improvements */}
              <div>
                <p className="mb-2">Дальнейшие улучшения и работы</p>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  {p.improvements.map((imp) => <li key={imp}>{imp}</li>)}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Non-functional */}
      <Card className="mt-8">
        <CardHeader><CardTitle>Нефункциональные требования</CardTitle></CardHeader>
        <CardContent className="text-sm">
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            <li>Адаптивная вёрстка: desktop (≥768px) с боковым меню и mobile с нижней навигацией</li>
            <li>Две темы: светлая и тёмная + поддержка системной (prefers-color-scheme)</li>
            <li>Поддержка состояний всех элементов: hover, active, disabled, error, success</li>
            <li>Доступность: семантические заголовки, корректные label, фокус-стили, корректные роли ARIA у Radix-компонентов</li>
            <li>Производительность: код-сплиттинг страниц при росте, мемоизация тяжёлых списков</li>
            <li>Готовность к подключению backend API: все точки интеграции помечены комментариями TODO</li>
            <li>Чистая FSD-структура: бизнес-логика отделена от presentational-компонентов</li>
          </ul>
        </CardContent>
      </Card>

      {/* Roadmap */}
      <Card className="mt-6">
        <CardHeader><CardTitle>Глобальный roadmap проекта</CardTitle></CardHeader>
        <CardContent className="text-sm space-y-3">
          <div>
            <p className="mb-1">Этап 1 — Backend интеграция</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>Замена mock-файлов на REST API (точки помечены TODO в коде)</li>
              <li>Переезд на RTK Query: кэширование, оптимистичные апдейты, инвалидация</li>
              <li>JWT/SSO авторизация с refresh-токенами в httpOnly cookie</li>
            </ul>
          </div>
          <div>
            <p className="mb-1">Этап 2 — Расширение ролей</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>Роли: руководитель, HR, администратор</li>
              <li>Гарды маршрутов и пермишены по фичам (RBAC)</li>
              <li>Расширенные интерфейсы для руководителя: согласования, отчёты, аналитика отдела</li>
            </ul>
          </div>
          <div>
            <p className="mb-1">Этап 3 — Коммуникации и интеграции</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>Уведомления реального времени (WebSocket / Server-Sent Events)</li>
              <li>Интеграция с корпоративной почтой и календарями</li>
              <li>Интеграция с СКУД для автоматической фиксации посещаемости</li>
              <li>Интеграция с 1С/SAP для табелей и кадровых документов</li>
            </ul>
          </div>
          <div>
            <p className="mb-1">Этап 4 — Локализация и качество</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>react-i18next: русский, английский, белорусский</li>
              <li>E2E-тесты (Playwright) на ключевые пользовательские пути</li>
              <li>Storybook для shared/ui и entities/* компонентов</li>
              <li>Аудит доступности WCAG 2.1 AA</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
