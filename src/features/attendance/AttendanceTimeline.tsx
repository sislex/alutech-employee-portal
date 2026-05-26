import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import type { AttendanceRecord } from "../../shared/types";

interface Props { record?: AttendanceRecord }

export function AttendanceTimeline({ record }: Props) {
  const points = [
    { label: "Пришёл", time: record?.checkIn },
    { label: "Вышел на перерыв", time: record?.breakOut },
    { label: "Вернулся", time: record?.breakIn },
    { label: "Ушёл", time: record?.checkOut },
  ];
  return (
    <Card>
      <CardHeader><CardTitle>Timeline сегодня</CardTitle></CardHeader>
      <CardContent>
        <ol className="relative border-l ml-3 space-y-4">
          {points.map((p, i) => (
            <li key={i} className="ml-4">
              <span className="absolute -left-1.5 h-3 w-3 rounded-full bg-primary" />
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-muted-foreground" />{p.label}</p>
                <span className="text-muted-foreground">{p.time || "—"}</span>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
