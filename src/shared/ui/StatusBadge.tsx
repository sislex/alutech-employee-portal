import { Badge } from "../../app/components/ui/badge";
import { cn } from "../../app/components/ui/utils";

export type StatusTone = "success" | "warning" | "danger" | "info" | "muted";

interface Props {
  tone: StatusTone;
  children: React.ReactNode;
  className?: string;
}

const toneClass: Record<StatusTone, string> = {
  success: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  danger: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
  info: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
  muted: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
};

export function StatusBadge({ tone, children, className }: Props) {
  return (
    <Badge variant="outline" className={cn("border", toneClass[tone], className)}>
      {children}
    </Badge>
  );
}
