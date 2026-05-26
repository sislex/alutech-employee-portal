import { Bot, Building2, CalendarDays, ClipboardCheck, FileText, Network, Presentation, Settings, UserRound, Users } from "lucide-react";

export const navItems = [
  { to: "/profile", label: "Мой профиль", icon: UserRound },
  { to: "/schedule", label: "Расписание", icon: CalendarDays },
  { to: "/attendance", label: "Посещаемость", icon: ClipboardCheck },
  { to: "/department", label: "Мой отдел", icon: Users },
  { to: "/organization", label: "Оргструктура", icon: Network },
  { to: "/assistant", label: "AI ассистент", icon: Bot },
  { to: "/settings", label: "Настройки", icon: Settings },
  { to: "/spec", label: "Техзадание", icon: FileText },
  { to: "/presentation", label: "Презентация", icon: Presentation },
];

export const brandIcon = Building2;
