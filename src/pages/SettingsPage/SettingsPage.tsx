import { useEffect } from "react";
import { Button } from "../../app/components/ui/button";
import { Switch } from "../../app/components/ui/switch";
import { Label } from "../../app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../app/components/ui/select";
import { Card, CardContent } from "../../app/components/ui/card";
import { Alert, AlertDescription } from "../../app/components/ui/alert";
import { PageTitle } from "../../shared/ui/PageTitle";
import { SettingsSection } from "../../features/settings/SettingsSection";
import { useAppDispatch, useAppSelector } from "../../app/store";
import {
  clearSaveStatus,
  resetSettings,
  saveSettings,
  updateNotifications,
  updateSettings,
} from "../../features/settings/settingsSlice";
import type { DensityMode, FontSizeMode, Language, ThemeMode } from "../../shared/types";

export function SettingsPage() {
  const dispatch = useAppDispatch();
  const s = useAppSelector((st) => st.settings);

  useEffect(() => {
    if (s.saveStatus === "success") {
      const t = setTimeout(() => dispatch(clearSaveStatus()), 2500);
      return () => clearTimeout(t);
    }
  }, [s.saveStatus, dispatch]);

  return (
    <div>
      <PageTitle
        title="Настройки интерфейса"
        description="Тема, язык, плотность и уведомления"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => dispatch(resetSettings())}>Сбросить</Button>
            <Button onClick={() => dispatch(saveSettings())}>Сохранить настройки</Button>
          </div>
        }
      />

      {s.saveStatus === "success" && (
        <Alert className="mb-4 border-emerald-500/40 bg-emerald-500/10">
          <AlertDescription>Настройки сохранены.</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <SettingsSection title="Внешний вид" description="Тема и язык интерфейса">
          <div className="flex items-center justify-between">
            <Label>Тема</Label>
            <Select value={s.theme} onValueChange={(v) => dispatch(updateSettings({ theme: v as ThemeMode }))}>
              <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Светлая</SelectItem>
                <SelectItem value="dark">Тёмная</SelectItem>
                <SelectItem value="system">Системная</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label>Язык</Label>
            <Select value={s.language} onValueChange={(v) => dispatch(updateSettings({ language: v as Language }))}>
              <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ru">Русский</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label>Размер шрифта</Label>
            <Select value={s.fontSize} onValueChange={(v) => dispatch(updateSettings({ fontSize: v as FontSizeMode }))}>
              <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="sm">Маленький</SelectItem>
                <SelectItem value="md">Стандартный</SelectItem>
                <SelectItem value="lg">Крупный</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label>Плотность интерфейса</Label>
            <Select value={s.density} onValueChange={(v) => dispatch(updateSettings({ density: v as DensityMode }))}>
              <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="compact">Компактная</SelectItem>
                <SelectItem value="standard">Стандартная</SelectItem>
                <SelectItem value="comfortable">Комфортная</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </SettingsSection>

        <SettingsSection title="Уведомления" description="Каналы и типы уведомлений">
          {[
            { key: "email", label: "Email уведомления" },
            { key: "push", label: "Push уведомления" },
            { key: "schedule", label: "Уведомления о расписании" },
            { key: "attendance", label: "Уведомления о посещаемости" },
            { key: "department", label: "Уведомления от отдела" },
          ].map((n) => (
            <div key={n.key} className="flex items-center justify-between">
              <Label>{n.label}</Label>
              <Switch
                checked={(s.notifications as any)[n.key]}
                onCheckedChange={(v) => dispatch(updateNotifications({ [n.key]: v } as any))}
              />
            </div>
          ))}
        </SettingsSection>

        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <p className="mb-3">Превью</p>
            <div className="rounded-lg border bg-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p>Карточка интерфейса</p>
                <span className="text-sm text-muted-foreground">Тема: {s.theme}</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Так будет выглядеть текст и элементы при выбранных размерах и плотности.
              </p>
              <div className="flex gap-2">
                <Button>Основная</Button>
                <Button variant="outline">Вторичная</Button>
                <Button variant="ghost">Прозрачная</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
