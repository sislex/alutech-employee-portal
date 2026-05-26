import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Input } from "../../app/components/ui/input";
import { Label } from "../../app/components/ui/label";
import { Button } from "../../app/components/ui/button";
import type { Employee } from "../../shared/types";

interface Props {
  employee: Employee;
  errors: Record<string, string>;
  onSubmit: (data: Partial<Employee>) => void;
  onCancel: () => void;
}

export function ProfileForm({ employee, errors, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<Employee>(employee);

  const set = (k: keyof Employee) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const setEC = (k: keyof NonNullable<Employee["emergencyContact"]>) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({
      ...form,
      emergencyContact: { ...(form.emergencyContact ?? { name: "", phone: "", relation: "" }), [k]: e.target.value },
    });

  const field = (id: keyof Employee, label: string, type = "text") => (
    <div className="space-y-1.5">
      <Label htmlFor={id as string}>{label}</Label>
      <Input id={id as string} type={type} value={(form[id] as string) ?? ""} onChange={set(id)} />
      {errors[id as string] && <p className="text-destructive text-xs">{errors[id as string]}</p>}
    </div>
  );

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <Card>
        <CardHeader><CardTitle>Контактная информация</CardTitle></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {field("email", "Email", "email")}
          {field("personalPhone", "Личный телефон")}
          {field("workPhone", "Рабочий телефон")}
          {field("birthDate", "Дата рождения", "date")}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Рабочая информация</CardTitle></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {field("position", "Должность")}
          {field("office", "Кабинет")}
          {field("workplace", "Рабочее место")}
          {field("schedule", "График работы")}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Экстренный контакт</CardTitle></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <Label>Имя</Label>
            <Input value={form.emergencyContact?.name ?? ""} onChange={setEC("name")} />
          </div>
          <div className="space-y-1.5">
            <Label>Телефон</Label>
            <Input value={form.emergencyContact?.phone ?? ""} onChange={setEC("phone")} />
          </div>
          <div className="space-y-1.5">
            <Label>Кем приходится</Label>
            <Input value={form.emergencyContact?.relation ?? ""} onChange={setEC("relation")} />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>Отменить</Button>
        <Button type="submit">Сохранить</Button>
      </div>
    </form>
  );
}
