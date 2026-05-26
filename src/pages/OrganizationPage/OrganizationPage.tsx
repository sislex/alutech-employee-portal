import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Input } from "../../app/components/ui/input";
import { PageTitle } from "../../shared/ui/PageTitle";
import { EmptyState } from "../../shared/ui/EmptyState";
import { OrganizationChart } from "../../features/organization/OrganizationChart";
import { EmployeeCard } from "../../entities/employee/EmployeeCard";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { selectDepartment } from "../../app/uiSlice";

export function OrganizationPage() {
  const dispatch = useAppDispatch();
  const { list, employees } = useAppSelector((s) => s.departments);
  const selectedId = useAppSelector((s) => s.ui.selectedDepartmentId) ?? list[0]?.id;
  const [query, setQuery] = useState("");

  const matchedEmployees = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return employees.filter((e) => e.fullName.toLowerCase().includes(q));
  }, [query, employees]);
  const matchedDepts = useMemo(() => {
    if (!query.trim()) return list;
    return list.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));
  }, [query, list]);

  const dept = list.find((d) => d.id === selectedId);
  const manager = dept ? employees.find((e) => e.id === dept.managerId) : undefined;
  const members = dept ? employees.filter((e) => e.departmentId === dept.id) : [];

  return (
    <div>
      <PageTitle
        title="Организационная структура"
        description="Иерархия отделов предприятия Алютех"
        actions={
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-8 w-64"
              placeholder="Поиск отдела или сотрудника"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-4">
            <OrganizationChart
              departments={matchedDepts}
              employees={employees}
              selectedId={selectedId ?? null}
              onSelect={(id) => dispatch(selectDepartment(id))}
            />
          </Card>
          {query && matchedEmployees.length > 0 && (
            <Card>
              <CardHeader><CardTitle>Найденные сотрудники</CardTitle></CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                {matchedEmployees.map((e) => <EmployeeCard key={e.id} employee={e} compact />)}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          {!dept ? (
            <Card><CardContent><EmptyState title="Выберите отдел" /></CardContent></Card>
          ) : (
            <>
              <Card>
                <CardHeader><CardTitle>{dept.name}</CardTitle></CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p className="text-muted-foreground">{dept.description}</p>
                  {manager && <p><span className="text-muted-foreground">Руководитель: </span>{manager.fullName}</p>}
                  <p><span className="text-muted-foreground">Сотрудников: </span>{members.length}</p>
                  <p><span className="text-muted-foreground">Email: </span>{dept.email}</p>
                  <p><span className="text-muted-foreground">Телефон: </span>{dept.phone}</p>
                  <div>
                    <p className="text-muted-foreground mb-1">Основные функции:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      {dept.functions.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Сотрудники</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {members.map((e) => (
                    <div key={e.id} className="flex items-center justify-between border-b last:border-0 py-1.5 text-sm">
                      <span>{e.fullName}</span>
                      <span className="text-muted-foreground">{e.position}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
