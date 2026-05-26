import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent } from "../../app/components/ui/card";
import { UserAvatar } from "../../shared/ui/UserAvatar";
import { StatusBadge } from "../../shared/ui/StatusBadge";
import { employmentStatusLabel, employmentStatusTone } from "../../shared/utils/labels";
import type { Employee } from "../../shared/types";

interface Props {
  employee: Employee;
  onClick?: (e: Employee) => void;
  compact?: boolean;
}

export function EmployeeCard({ employee, onClick, compact }: Props) {
  return (
    <Card
      className={onClick ? "cursor-pointer hover:border-primary/50 transition-colors" : ""}
      onClick={() => onClick?.(employee)}
    >
      <CardContent className="p-4 flex gap-4">
        <UserAvatar name={employee.fullName} size={compact ? "md" : "lg"} />
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate">{employee.fullName}</p>
              <p className="text-muted-foreground text-sm truncate">{employee.position}</p>
            </div>
            <StatusBadge tone={employmentStatusTone[employee.status]}>
              {employmentStatusLabel[employee.status]}
            </StatusBadge>
          </div>
          {!compact && (
            <div className="text-sm text-muted-foreground space-y-1 pt-1">
              <p className="flex items-center gap-2 truncate"><Mail className="h-3.5 w-3.5" /> {employee.email}</p>
              {employee.workPhone && (
                <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> {employee.workPhone}</p>
              )}
              {employee.office && (
                <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> Кабинет {employee.office}</p>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
