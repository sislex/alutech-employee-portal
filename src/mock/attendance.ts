import type { AttendanceRecord } from "../shared/types";
import { CURRENT_USER_ID } from "./employees";

// MOCK: Replace with GET /api/attendance?employeeId=...&from=...&to=...
const base = new Date("2026-05-25");
const iso = (d: Date) => d.toISOString().slice(0, 10);
const shift = (n: number) => {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
};

export const attendanceRecords: AttendanceRecord[] = [
  { id: "att-0", employeeId: CURRENT_USER_ID, date: iso(shift(0)),  checkIn: "08:55", breakOut: "13:00", breakIn: "13:45", checkOut: "", lateMinutes: 0,  overtimeMinutes: 0,  workedMinutes: 360, status: "on_time" },
  { id: "att-1", employeeId: CURRENT_USER_ID, date: iso(shift(-1)), checkIn: "09:12", breakOut: "13:00", breakIn: "13:50", checkOut: "18:30", lateMinutes: 12, overtimeMinutes: 30, workedMinutes: 530, status: "late" },
  { id: "att-2", employeeId: CURRENT_USER_ID, date: iso(shift(-2)), checkIn: "08:58", breakOut: "12:30", breakIn: "13:15", checkOut: "19:10", lateMinutes: 0,  overtimeMinutes: 70, workedMinutes: 570, status: "overtime" },
  { id: "att-3", employeeId: CURRENT_USER_ID, date: iso(shift(-3)), checkIn: "09:02", breakOut: "13:00", breakIn: "13:45", checkOut: "18:05", lateMinutes: 2,  overtimeMinutes: 5,  workedMinutes: 498, status: "on_time" },
  { id: "att-4", employeeId: CURRENT_USER_ID, date: iso(shift(-4)), checkIn: "09:00", breakOut: "13:00", breakIn: "13:45", checkOut: "18:00", lateMinutes: 0,  overtimeMinutes: 0,  workedMinutes: 495, status: "remote" },
  { id: "att-5", employeeId: CURRENT_USER_ID, date: iso(shift(-7)), checkIn: "",      checkOut: "",     lateMinutes: 0,  overtimeMinutes: 0,  workedMinutes: 0,  status: "absent" },
  { id: "att-6", employeeId: CURRENT_USER_ID, date: iso(shift(-8)), checkIn: "08:50", breakOut: "13:00", breakIn: "13:30", checkOut: "18:00", lateMinutes: 0,  overtimeMinutes: 0,  workedMinutes: 520, status: "on_time" },
  { id: "att-7", employeeId: CURRENT_USER_ID, date: iso(shift(-9)), checkIn: "09:25", breakOut: "13:00", breakIn: "13:45", checkOut: "18:00", lateMinutes: 25, overtimeMinutes: 0,  workedMinutes: 470, status: "late" },
];
