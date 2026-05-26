import type { AttendanceStatus, EmploymentStatus, ScheduleEventType } from "../types";

export const employmentStatusLabel: Record<EmploymentStatus, string> = {
  working: "Работает",
  vacation: "В отпуске",
  sick: "На больничном",
  business_trip: "Командировка",
  remote: "Удалённо",
};

export const employmentStatusTone: Record<EmploymentStatus, "success" | "warning" | "danger" | "info" | "muted"> = {
  working: "success",
  vacation: "info",
  sick: "danger",
  business_trip: "warning",
  remote: "muted",
};

export const scheduleEventLabel: Record<ScheduleEventType, string> = {
  shift: "Рабочая смена",
  vacation: "Отпуск",
  sick: "Больничный",
  meeting: "Встреча",
  business_trip: "Командировка",
  remote: "Удалённый день",
};

export const scheduleEventColor: Record<ScheduleEventType, string> = {
  shift: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
  vacation: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  sick: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
  meeting: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
  business_trip: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  remote: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
};

export const attendanceStatusLabel: Record<AttendanceStatus, string> = {
  on_time: "Вовремя",
  late: "Опоздание",
  overtime: "Переработка",
  absent: "Отсутствие",
  remote: "Удалённо",
};

export const attendanceStatusTone: Record<AttendanceStatus, "success" | "warning" | "danger" | "info" | "muted"> = {
  on_time: "success",
  late: "warning",
  overtime: "info",
  absent: "danger",
  remote: "muted",
};
