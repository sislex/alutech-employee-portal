import type { ScheduleEvent } from "../shared/types";
import { CURRENT_USER_ID } from "./employees";

// Generates working shifts for the current week + extra events around "today" (2026-05-25).
// MOCK: Replace with GET /api/schedule?employeeId=...
const today = new Date("2026-05-25");
const iso = (d: Date) => d.toISOString().slice(0, 10);
const add = (n: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + n);
  return d;
};

export const scheduleEvents: ScheduleEvent[] = [
  // This week shifts (Mon-Fri)
  { id: "ev-1", employeeId: CURRENT_USER_ID, type: "shift", title: "Рабочая смена", date: iso(today), startTime: "09:00", endTime: "18:00" },
  { id: "ev-2", employeeId: CURRENT_USER_ID, type: "meeting", title: "Встреча с руководителем", date: iso(today), startTime: "14:00", endTime: "14:30", description: "Обсуждение целей квартала" },
  { id: "ev-3", employeeId: CURRENT_USER_ID, type: "shift", title: "Рабочая смена", date: iso(add(1)), startTime: "09:00", endTime: "18:00" },
  { id: "ev-4", employeeId: CURRENT_USER_ID, type: "remote", title: "Удалённый день", date: iso(add(2)), startTime: "09:00", endTime: "18:00" },
  { id: "ev-5", employeeId: CURRENT_USER_ID, type: "shift", title: "Рабочая смена", date: iso(add(3)), startTime: "09:00", endTime: "18:00" },
  { id: "ev-6", employeeId: CURRENT_USER_ID, type: "shift", title: "Рабочая смена", date: iso(add(4)), startTime: "09:00", endTime: "18:00" },
  // Next week — business trip
  { id: "ev-7", employeeId: CURRENT_USER_ID, type: "business_trip", title: "Командировка в Гомель", date: iso(add(8)), description: "Внедрение системы у клиента" },
  { id: "ev-8", employeeId: CURRENT_USER_ID, type: "business_trip", title: "Командировка в Гомель", date: iso(add(9)) },
  // Vacation chunk
  { id: "ev-9", employeeId: CURRENT_USER_ID, type: "vacation", title: "Отпуск", date: iso(add(20)) },
  { id: "ev-10", employeeId: CURRENT_USER_ID, type: "vacation", title: "Отпуск", date: iso(add(21)) },
  { id: "ev-11", employeeId: CURRENT_USER_ID, type: "vacation", title: "Отпуск", date: iso(add(22)) },
  // Past sick day
  { id: "ev-12", employeeId: CURRENT_USER_ID, type: "sick", title: "Больничный", date: iso(add(-7)) },
  // Past shifts
  { id: "ev-13", employeeId: CURRENT_USER_ID, type: "shift", title: "Рабочая смена", date: iso(add(-1)), startTime: "09:00", endTime: "18:00" },
  { id: "ev-14", employeeId: CURRENT_USER_ID, type: "shift", title: "Рабочая смена", date: iso(add(-2)), startTime: "09:00", endTime: "18:00" },
];
