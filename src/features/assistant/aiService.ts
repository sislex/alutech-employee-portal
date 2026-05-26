import type { RootState } from "../../app/store";
import { employmentStatusLabel, attendanceStatusLabel, scheduleEventLabel } from "../../shared/utils/labels";
import { formatDate, formatMinutes } from "../../shared/utils/formatters";
import type { ChatAttachment } from "./types";

// Local "AI" engine — pattern matching over Redux state.
// TODO: Replace with a real LLM call (e.g. /api/assistant POST { messages })
// that has tools to query the same data (function calling).

export interface AssistantReply {
  text: string;
  attachment?: ChatAttachment;
}

const norm = (s: string) => s.toLowerCase().replace(/ё/g, "е").trim();

const DEPT_KEYWORDS: Record<string, string> = {
  "ит": "it", "it": "it", "айти": "it", "разработ": "it",
  "продаж": "sales", "sales": "sales", "клиент": "sales",
  "произв": "production", "производст": "production",
  "hr": "hr", "кадр": "hr", "персонал": "hr",
};

function findDeptIdInQuery(q: string): string | null {
  for (const [kw, id] of Object.entries(DEPT_KEYWORDS)) {
    if (q.includes(kw)) return id;
  }
  return null;
}

export function answer(query: string, state: RootState): AssistantReply {
  const q = norm(query);
  if (!q) return { text: "Задайте вопрос — например, «найди Ивана» или «моя посещаемость за неделю»." };

  const { employees, list: departments } = state.departments;
  const me = state.user.current;

  // --- Greetings / help
  if (/^(привет|здравств|hi|hello|hey)/.test(q)) {
    return {
      text:
        "Привет! Я ассистент личного кабинета Алютех. Могу найти сотрудников и отделы, " +
        "рассказать о вашей посещаемости и расписании. Попробуйте: «найди Марию», «кто в IT-отделе», " +
        "«мои опоздания», «когда отпуск», «расскажи о компании».",
    };
  }
  if (/(что ты умеешь|помощь|help|команды)/.test(q)) {
    return {
      text: [
        "Я умею:",
        "• Найти сотрудника по имени или должности — «найди Алексея», «кто frontend developer»",
        "• Показать сотрудников отдела — «кто в IT», «сотрудники продаж»",
        "• Контакты отдела — «контакты HR», «телефон производства»",
        "• Ваша посещаемость — «сколько отработано», «опоздания», «переработки»",
        "• Расписание — «мое расписание», «когда отпуск», «события сегодня»",
        "• О компании — «расскажи о компании», «сколько отделов»",
        "• Профиль — «мой кабинет», «мой руководитель»",
      ].join("\n"),
    };
  }

  // --- About me / profile
  if (/(мой кабинет|где я сижу|мой офис)/.test(q) && me) {
    return { text: `Ваш кабинет: ${me.office ?? "—"}. Рабочее место: ${me.workplace ?? "—"}.` };
  }
  if (/(мой руководитель|кто мой начальник)/.test(q) && me) {
    return { text: `Ваш руководитель: ${me.managerName ?? "не указан"}.` };
  }
  if (/(мой график|когда я работаю)/.test(q) && me) {
    return { text: `Ваш график работы: ${me.schedule ?? "—"}.` };
  }
  if (/(мой статус|какой у меня статус)/.test(q) && me) {
    return { text: `Ваш статус: ${employmentStatusLabel[me.status]}.` };
  }

  // --- Attendance
  if (/(посещаемост|опозда|переработ|отработ|сколько часов)/.test(q)) {
    const records = state.attendance.records;
    const total = records.reduce((a, r) => a + r.workedMinutes, 0);
    const late = records.reduce((a, r) => a + r.lateMinutes, 0);
    const overtime = records.reduce((a, r) => a + r.overtimeMinutes, 0);
    const lateDays = records.filter((r) => r.status === "late").length;
    const today = records.find((r) => r.date === "2026-05-25");

    if (/опозда/.test(q)) {
      return {
        text: `За учётный период у вас ${lateDays} опоздан${lateDays === 1 ? "ие" : "ий"}, суммарно ${late} минут.`,
        attachment: {
          kind: "stats",
          stats: [
            { label: "Дней с опозданиями", value: String(lateDays) },
            { label: "Суммарно минут", value: String(late) },
          ],
        },
      };
    }
    if (/переработ/.test(q)) {
      return {
        text: `Суммарная переработка за период — ${overtime} минут (${formatMinutes(overtime)}).`,
        attachment: { kind: "stats", stats: [{ label: "Переработка", value: formatMinutes(overtime) }] },
      };
    }
    return {
      text: `Сводка по посещаемости: отработано ${formatMinutes(total)}, опоздания ${late} мин, переработки ${overtime} мин.${
        today ? ` Сегодня статус: ${attendanceStatusLabel[today.status]}.` : ""
      }`,
      attachment: {
        kind: "stats",
        stats: [
          { label: "Отработано", value: formatMinutes(total) },
          { label: "Опоздания", value: `${late} мин` },
          { label: "Переработки", value: `${overtime} мин` },
          { label: "Сегодня", value: today ? attendanceStatusLabel[today.status] : "нет данных" },
        ],
      },
    };
  }

  // --- Schedule
  if (/(расписан|отпуск|командир|больничн|событ|удален|удалён|встреч)/.test(q)) {
    const today = "2026-05-25";
    let events = state.schedule.events.filter((e) => e.date >= today);
    if (/отпуск/.test(q)) events = events.filter((e) => e.type === "vacation");
    else if (/командир/.test(q)) events = events.filter((e) => e.type === "business_trip");
    else if (/больничн/.test(q)) events = events.filter((e) => e.type === "sick");
    else if (/встреч/.test(q)) events = events.filter((e) => e.type === "meeting");
    else if (/удален|удалён/.test(q)) events = events.filter((e) => e.type === "remote");
    else if (/сегодня/.test(q)) events = state.schedule.events.filter((e) => e.date === today);

    events = events.slice(0, 8);
    if (events.length === 0) return { text: "По вашему запросу событий не найдено." };

    return {
      text: `Найдено событий: ${events.length}.`,
      attachment: {
        kind: "schedule",
        schedule: events.map((e) => ({
          title: e.title,
          date: formatDate(e.date),
          time: e.startTime ? `${e.startTime}–${e.endTime}` : undefined,
          type: scheduleEventLabel[e.type],
        })),
      },
    };
  }

  // --- Department contacts / details
  if (/(контакт|телефон|email|почта)/.test(q)) {
    const deptId = findDeptIdInQuery(q);
    if (deptId) {
      const d = departments.find((x) => x.id === deptId);
      if (d) return { text: `${d.name}: ${d.email}, тел. ${d.phone}.`, attachment: { kind: "departments", departments: [d] } };
    }
  }

  // --- Department members
  if (/(кто|сотрудник|состав|члены|команд|отдел)/.test(q)) {
    const deptId = findDeptIdInQuery(q);
    if (deptId) {
      const dept = departments.find((x) => x.id === deptId);
      const members = employees.filter((e) => e.departmentId === deptId);
      if (dept) {
        return {
          text: `${dept.name} — ${members.length} сотрудник${members.length === 1 ? "" : "ов"}. ${dept.description}`,
          attachment: { kind: "employees", employees: members },
        };
      }
    }
  }

  // --- About company
  if (/(о компани|про компани|расскажи о|алютех|предприят)/.test(q)) {
    const total = employees.length;
    return {
      text:
        `Алютех — промышленное предприятие. В компании ${departments.length} отдела и ${total} сотрудников. ` +
        `Отделы: ${departments.map((d) => d.name).join(", ")}.`,
      attachment: { kind: "departments", departments },
    };
  }
  if (/(сколько отдел|количество отдел)/.test(q)) {
    return { text: `В компании ${departments.length} отдела.` };
  }
  if (/(сколько сотрудник|количество сотрудник|сколько человек)/.test(q)) {
    return { text: `Всего в компании ${employees.length} сотрудников.` };
  }

  // --- Search employee by name / position / email
  const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
  if (tokens.length) {
    const matches = employees.filter((e) => {
      const hay = norm(`${e.fullName} ${e.position} ${e.email}`);
      return tokens.some((t) => hay.includes(t));
    });
    if (matches.length === 1) {
      const e = matches[0];
      return {
        text:
          `${e.fullName} — ${e.position}. Email: ${e.email}. ` +
          `Кабинет ${e.office ?? "—"}. Статус: ${employmentStatusLabel[e.status]}.`,
        attachment: { kind: "employees", employees: [e] },
      };
    }
    if (matches.length > 1 && matches.length <= 20) {
      return {
        text: `Нашёл ${matches.length} совпадений:`,
        attachment: { kind: "employees", employees: matches },
      };
    }
  }

  return {
    text:
      "Не уверен, что понял запрос. Спросите по-другому или напишите «помощь», чтобы увидеть примеры.",
  };
}
