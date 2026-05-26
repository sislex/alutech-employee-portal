import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import { UserAvatar } from "../../shared/ui/UserAvatar";
import { StatusBadge } from "../../shared/ui/StatusBadge";
import { employmentStatusLabel, employmentStatusTone } from "../../shared/utils/labels";
import { formatDate } from "../../shared/utils/formatters";
import type { Employee } from "../../shared/types";

interface Row { label: string; value?: string | null }
const Field = ({ label, value }: Row) => (
  <div className="flex flex-col py-2 border-b last:border-b-0 md:flex-row md:justify-between md:gap-4">
    <span className="text-muted-foreground">{label}</span>
    <span className="text-foreground md:text-right">{value || "—"}</span>
  </div>
);

interface Props { employee: Employee }

export function ProfileView({ employee }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardContent className="p-6 flex flex-col items-center text-center gap-3">
          <UserAvatar name={employee.fullName} size="xl" />
          <div>
            <p>{employee.fullName}</p>
            <p className="text-muted-foreground">{employee.position}</p>
          </div>
          <StatusBadge tone={employmentStatusTone[employee.status]}>
            {employmentStatusLabel[employee.status]}
          </StatusBadge>
          <div className="w-full pt-4 text-sm text-left space-y-1">
            <Field label="Табельный номер" value={employee.employeeNumber} />
            <Field label="Дата приёма" value={formatDate(employee.hireDate)} />
            <Field label="График работы" value={employee.schedule} />
          </div>
        </CardContent>
      </Card>

      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader><CardTitle>Рабочая информация</CardTitle></CardHeader>
          <CardContent className="text-sm">
            <Field label="Отдел" value={employee.departmentId} />
            <Field label="Руководитель" value={employee.managerName} />
            <Field label="Рабочее место" value={employee.workplace} />
            <Field label="Кабинет" value={employee.office} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Контактная информация</CardTitle></CardHeader>
          <CardContent className="text-sm">
            <Field label="Email" value={employee.email} />
            <Field label="Рабочий телефон" value={employee.workPhone} />
            <Field label="Личный телефон" value={employee.personalPhone} />
            <Field label="Дата рождения" value={formatDate(employee.birthDate)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Экстренный контакт</CardTitle></CardHeader>
          <CardContent className="text-sm">
            <Field label="Контактное лицо" value={employee.emergencyContact?.name} />
            <Field label="Телефон" value={employee.emergencyContact?.phone} />
            <Field label="Кем приходится" value={employee.emergencyContact?.relation} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
