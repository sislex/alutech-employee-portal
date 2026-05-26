import { Mail, Phone, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import type { Department, Employee } from "../../shared/types";

interface Props {
  department: Department;
  manager?: Employee;
  membersCount: number;
  onClick?: () => void;
  selected?: boolean;
}

export function DepartmentCard({ department, manager, membersCount, onClick, selected }: Props) {
  return (
    <Card
      onClick={onClick}
      className={`${onClick ? "cursor-pointer transition-colors" : ""} ${selected ? "border-primary ring-2 ring-primary/20" : "hover:border-primary/50"}`}
    >
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span>{department.name}</span>
          <span className="text-sm text-muted-foreground flex items-center gap-1">
            <Users className="h-4 w-4" /> {membersCount}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p className="line-clamp-2">{department.description}</p>
        {manager && <p>Руководитель: <span className="text-foreground">{manager.fullName}</span></p>}
        <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> {department.email}</p>
        <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> {department.phone}</p>
      </CardContent>
    </Card>
  );
}
