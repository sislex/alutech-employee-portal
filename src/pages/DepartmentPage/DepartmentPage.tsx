import { useMemo, useState } from "react";
import { FileText, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Input } from "../../app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../app/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../../app/components/ui/sheet";
import { PageTitle } from "../../shared/ui/PageTitle";
import { EmptyState } from "../../shared/ui/EmptyState";
import { EmployeeCard } from "../../entities/employee/EmployeeCard";
import { useAppSelector } from "../../app/store";
import type { Employee } from "../../shared/types";
import { employmentStatusLabel } from "../../shared/utils/labels";

export function DepartmentPage() {
  const me = useAppSelector((s) => s.user.current);
  const { list, employees } = useAppSelector((s) => s.departments);
  const [query, setQuery] = useState("");
  const [posFilter, setPosFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Employee | null>(null);

  const dept = list.find((d) => d.id === me?.departmentId);
  const manager = employees.find((e) => e.id === dept?.managerId);
  const members = employees.filter((e) => e.departmentId === me?.departmentId);

  const positions = useMemo(() => Array.from(new Set(members.map((m) => m.position))), [members]);
  const filtered = members.filter(
    (m) =>
      (posFilter === "all" || m.position === posFilter) &&
      (m.fullName.toLowerCase().includes(query.toLowerCase()) ||
        m.email.toLowerCase().includes(query.toLowerCase()))
  );

  if (!dept) return <EmptyState title="Отдел не найден" />;

  return (
    <div>
      <PageTitle title="Мой отдел" description={dept.name} />

      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>{dept.name}</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-muted-foreground">{dept.description}</p>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div>
                <p className="text-muted-foreground">Email</p>
                <p>{dept.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Телефон</p>
                <p>{dept.phone}</p>
              </div>
            </div>
            <div>
              <p className="text-muted-foreground mb-2">Основные задачи отдела</p>
              <ul className="list-disc pl-5 space-y-1">
                {dept.functions.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </CardContent>
        </Card>
        {manager && (
          <Card>
            <CardHeader><CardTitle>Руководитель</CardTitle></CardHeader>
            <CardContent>
              <EmployeeCard employee={manager} onClick={setSelected} />
            </CardContent>
          </Card>
        )}
      </div>

      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap">
          <CardTitle>Сотрудники отдела ({members.length})</CardTitle>
          <div className="flex gap-2 flex-wrap">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input className="pl-8 w-56" placeholder="Поиск" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <Select value={posFilter} onValueChange={setPosFilter}>
              <SelectTrigger className="w-52"><SelectValue placeholder="Должность" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все должности</SelectItem>
                {positions.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <EmptyState title="Никто не найден" description="Попробуйте изменить фильтр" />
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((e) => <EmployeeCard key={e.id} employee={e} onClick={setSelected} />)}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Документы отдела</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {dept.documents.map((d) => (
            <div key={d.id} className="flex items-center justify-between border-b last:border-0 py-2">
              <p className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" />{d.title}</p>
              <span className="text-sm text-muted-foreground">{d.date}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent>
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>{selected.fullName}</SheetTitle>
                <SheetDescription>{selected.position}</SheetDescription>
              </SheetHeader>
              <div className="space-y-2 mt-4 text-sm px-6">
                <p><span className="text-muted-foreground">Email: </span>{selected.email}</p>
                {selected.workPhone && <p><span className="text-muted-foreground">Телефон: </span>{selected.workPhone}</p>}
                {selected.office && <p><span className="text-muted-foreground">Кабинет: </span>{selected.office}</p>}
                <p><span className="text-muted-foreground">Статус: </span>{employmentStatusLabel[selected.status]}</p>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
