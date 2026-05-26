import type { Employee, Department } from "../../shared/types";

export type ChatRole = "user" | "assistant";

export interface ChatAttachment {
  kind: "employees" | "departments" | "stats" | "schedule";
  employees?: Employee[];
  departments?: Department[];
  stats?: { label: string; value: string }[];
  schedule?: { title: string; date: string; time?: string; type: string }[];
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  attachment?: ChatAttachment;
  createdAt: number;
}
