import { Users } from "lucide-react";
import { cn } from "../../app/components/ui/utils";
import type { Department, Employee } from "../../shared/types";

interface Props {
  departments: Department[];
  employees: Employee[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function OrganizationChart({ departments, employees, selectedId, onSelect }: Props) {
  const ceo = departments[0]?.id;
  // Simple hierarchy: top "Алютех", under it 4 departments.
  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <div className="rounded-lg border bg-primary text-primary-foreground px-6 py-3 shadow-sm">
          <p>Алютех</p>
          <p className="text-xs opacity-80">Предприятие</p>
        </div>
      </div>

      <div className="hidden md:block">
        <svg viewBox="0 0 800 80" className="w-full h-16" preserveAspectRatio="none">
          <line x1="400" y1="0" x2="400" y2="30" stroke="currentColor" strokeOpacity="0.3" />
          <line x1="100" y1="30" x2="700" y2="30" stroke="currentColor" strokeOpacity="0.3" />
          <line x1="100" y1="30" x2="100" y2="60" stroke="currentColor" strokeOpacity="0.3" />
          <line x1="300" y1="30" x2="300" y2="60" stroke="currentColor" strokeOpacity="0.3" />
          <line x1="500" y1="30" x2="500" y2="60" stroke="currentColor" strokeOpacity="0.3" />
          <line x1="700" y1="30" x2="700" y2="60" stroke="currentColor" strokeOpacity="0.3" />
        </svg>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        {departments.map((d) => {
          const manager = employees.find((e) => e.id === d.managerId);
          const count = employees.filter((e) => e.departmentId === d.id).length;
          const isSelected = d.id === selectedId;
          return (
            <button
              key={d.id}
              onClick={() => onSelect(d.id)}
              className={cn(
                "text-left rounded-lg border bg-card p-4 transition-colors hover:border-primary/60",
                isSelected && "border-primary ring-2 ring-primary/20"
              )}
            >
              <p className="mb-1">{d.name}</p>
              <p className="text-muted-foreground text-sm line-clamp-2">{d.description}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-4 w-4" />{count}
                </span>
                {manager && <span className="text-muted-foreground truncate ml-2">{manager.fullName}</span>}
              </div>
              {d.id === ceo && <span className="sr-only">root</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
