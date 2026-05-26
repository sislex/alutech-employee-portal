import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../../app/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../app/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../app/components/ui/dialog";
import { PageTitle } from "../../shared/ui/PageTitle";
import { StatusBadge } from "../../shared/ui/StatusBadge";
import { ScheduleCalendar } from "../../features/schedule/ScheduleCalendar";
import { scheduleEventColor, scheduleEventLabel } from "../../shared/utils/labels";
import { formatDate } from "../../shared/utils/formatters";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { setTypeFilter, setViewMode } from "../../features/schedule/scheduleSlice";
import type { ScheduleEvent, ScheduleEventType } from "../../shared/types";

const TYPES: (ScheduleEventType | "all")[] = ["all", "shift", "meeting", "remote", "business_trip", "vacation", "sick"];

export function SchedulePage() {
  const dispatch = useAppDispatch();
  const { events, viewMode, cursorDate, typeFilter } = useAppSelector((s) => s.schedule);
  const [selected, setSelected] = useState<ScheduleEvent | null>(null);

  const filtered = useMemo(
    () => (typeFilter === "all" ? events : events.filter((e) => e.type === typeFilter)),
    [events, typeFilter]
  );

  const today = "2026-05-25";
  const todayEvents = events.filter((e) => e.date === today);
  const thisWeekEnd = new Date(today);
  thisWeekEnd.setDate(thisWeekEnd.getDate() + 7);
  const weekEvents = events
    .filter((e) => e.date >= today && e.date <= thisWeekEnd.toISOString().slice(0, 10))
    .sort((a, b) => a.date.localeCompare(b.date));

  const upcoming = events
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  return (
    <div>
      <PageTitle
        title="Расписание"
        description="Календарь рабочих смен, отпусков, встреч и командировок"
        actions={
          <div className="flex gap-2">
            <Select value={typeFilter} onValueChange={(v) => dispatch(setTypeFilter(v as ScheduleEventType | "all"))}>
              <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
              <SelectContent>
                {TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t === "all" ? "Все события" : scheduleEventLabel[t as ScheduleEventType]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Tabs value={viewMode} onValueChange={(v) => dispatch(setViewMode(v as "day" | "week" | "month"))}>
              <TabsList>
                <TabsTrigger value="day">День</TabsTrigger>
                <TabsTrigger value="week">Неделя</TabsTrigger>
                <TabsTrigger value="month">Месяц</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ScheduleCalendar cursorDate={cursorDate} events={filtered} onSelectEvent={setSelected} />
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle>Сегодня</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {todayEvents.length === 0 && <p className="text-muted-foreground">Нет событий</p>}
              {todayEvents.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setSelected(e)}
                  className={`w-full text-left rounded-md border px-3 py-2 ${scheduleEventColor[e.type]}`}
                >
                  <div className="flex justify-between gap-2">
                    <span>{e.title}</span>
                    {e.startTime && <span className="text-xs">{e.startTime}–{e.endTime}</span>}
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Эта неделя</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {weekEvents.map((e) => (
                <div key={e.id} className="flex items-center justify-between border-b last:border-0 py-1.5">
                  <div>
                    <p className="text-sm">{e.title}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(e.date)}</p>
                  </div>
                  <StatusBadge tone="info">{scheduleEventLabel[e.type]}</StatusBadge>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Ближайшие события</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {upcoming.map((e) => (
                <div key={e.id} className="text-sm flex justify-between border-b last:border-0 py-1.5">
                  <span>{e.title}</span>
                  <span className="text-muted-foreground">{formatDate(e.date)}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{scheduleEventLabel[selected.type]} · {formatDate(selected.date)}</DialogDescription>
              </DialogHeader>
              <div className="space-y-2 text-sm">
                {selected.startTime && <p><span className="text-muted-foreground">Время: </span>{selected.startTime} – {selected.endTime}</p>}
                {selected.description && <p>{selected.description}</p>}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
