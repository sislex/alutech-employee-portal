import { Card } from "../../app/components/ui/card";
import { cn } from "../../app/components/ui/utils";
import { scheduleEventColor, scheduleEventLabel } from "../../shared/utils/labels";
import type { ScheduleEvent } from "../../shared/types";

interface Props {
  cursorDate: string;
  events: ScheduleEvent[];
  onSelectEvent: (e: ScheduleEvent) => void;
}

const RU_MONTHS = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
const RU_WEEK = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];

export function ScheduleCalendar({ cursorDate, events, onSelectEvent }: Props) {
  const cur = new Date(cursorDate);
  const year = cur.getFullYear();
  const month = cur.getMonth();

  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7; // Monday-first
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: { date: string | null; day?: number }[] = [];
  for (let i = 0; i < startOffset; i++) cells.push({ date: null });
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ date: iso, day: d });
  }
  while (cells.length % 7) cells.push({ date: null });

  const today = new Date().toISOString().slice(0, 10);

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <p>{RU_MONTHS[month]} {year}</p>
      </div>
      <div className="grid grid-cols-7 gap-1 text-xs text-muted-foreground mb-1">
        {RU_WEEK.map((d) => <div key={d} className="px-2 py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((c, i) => {
          const dayEvents = c.date ? events.filter((e) => e.date === c.date) : [];
          const isToday = c.date === today;
          return (
            <div
              key={i}
              className={cn(
                "min-h-[90px] rounded-md border p-1.5 text-xs flex flex-col gap-1",
                !c.date && "opacity-40",
                isToday && "border-primary bg-primary/5"
              )}
            >
              {c.day && <span className={cn("self-end text-muted-foreground", isToday && "text-primary")}>{c.day}</span>}
              <div className="flex flex-col gap-1 overflow-hidden">
                {dayEvents.slice(0, 3).map((e) => (
                  <button
                    key={e.id}
                    onClick={() => onSelectEvent(e)}
                    className={cn("text-left rounded px-1.5 py-0.5 border truncate", scheduleEventColor[e.type])}
                    title={scheduleEventLabel[e.type]}
                  >
                    {e.startTime ? `${e.startTime} ` : ""}{e.title}
                  </button>
                ))}
                {dayEvents.length > 3 && <span className="text-muted-foreground">+{dayEvents.length - 3}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
