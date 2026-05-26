// Shared domain types. When backend API is connected, these should match server DTOs.

export type EmploymentStatus =
  | "working"
  | "vacation"
  | "sick"
  | "business_trip"
  | "remote";

export type DepartmentId = "production" | "sales" | "it" | "hr";

export interface EmergencyContact {
  name: string;
  phone: string;
  relation: string;
}

export interface Employee {
  id: string;
  fullName: string;
  position: string;
  email: string;
  personalPhone?: string;
  workPhone?: string;
  birthDate?: string;
  employeeNumber?: string;
  hireDate?: string;
  managerName?: string;
  departmentId: DepartmentId;
  schedule?: string;
  status: EmploymentStatus;
  workplace?: string;
  office?: string;
  avatarUrl?: string;
  emergencyContact?: EmergencyContact;
}

export interface Department {
  id: DepartmentId;
  name: string;
  description: string;
  managerId: string;
  parentId?: DepartmentId;
  phone: string;
  email: string;
  functions: string[];
  documents: { id: string; title: string; date: string }[];
  tasks: { id: string; title: string; due: string; status: "open" | "done" | "in_progress" }[];
}

export type ScheduleEventType =
  | "shift"
  | "vacation"
  | "sick"
  | "meeting"
  | "business_trip"
  | "remote";

export interface ScheduleEvent {
  id: string;
  employeeId: string;
  type: ScheduleEventType;
  title: string;
  date: string; // ISO yyyy-mm-dd
  startTime?: string; // HH:mm
  endTime?: string;
  description?: string;
}

export type AttendanceStatus =
  | "on_time"
  | "late"
  | "overtime"
  | "absent"
  | "remote";

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  breakOut?: string;
  breakIn?: string;
  lateMinutes: number;
  overtimeMinutes: number;
  workedMinutes: number;
  status: AttendanceStatus;
}

export type ThemeMode = "light" | "dark" | "system";
export type Language = "ru" | "en";
export type FontSizeMode = "sm" | "md" | "lg";
export type DensityMode = "compact" | "standard" | "comfortable";

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  schedule: boolean;
  attendance: boolean;
  department: boolean;
}

export interface UiSettings {
  theme: ThemeMode;
  language: Language;
  fontSize: FontSizeMode;
  density: DensityMode;
  notifications: NotificationSettings;
}
