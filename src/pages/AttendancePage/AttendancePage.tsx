import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../app/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../../app/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../app/components/ui/table";
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { PageTitle } from "../../shared/ui/PageTitle";
import { StatusBadge } from "../../shared/ui/StatusBadge";
import { AttendanceTimeline } from "../../features/attendance/AttendanceTimeline";
import { attendanceStatusLabel, attendanceStatusTone } from "../../shared/utils/labels";
import { formatDate, formatMinutes } from "../../shared/utils/formatters";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { setPeriod, type AttendancePeriod } from "../../features/attendance/attendanceSlice";

export function AttendancePage() {
  const dispatch = useAppDispatch();
  const { records, period } = useAppSelector((s) => s.attendance);

  const today = records.find((r) => r.date === "2026-05-25");
  const periodRecords = useMemo(() => {
    if (period === "day") return today ? [today] : [];
    if (period === "week") return records.slice(0, 5);
    return records;
  }, [period, records, today]);

  const chartData = records
    .slice(0, 7)
    .reverse()
    .map((r) => ({ day: r.date.slice(8), hours: +(r.workedMinutes / 60).toFixed(1) }));

  const summary = [
    { label: "Отработано сегодня", value: today ? formatMinutes(today.workedMinutes) : "—" },
    { label: "Опоздание", value: today ? `${today.lateMinutes} мин` : "0 мин" },
    { label: "Переработка", value: today ? `${today.overtimeMinutes} мин` : "0 мин" },
    { label: "Статус дня", value: today ? attendanceStatusLabel[today.status] : "—" },
  ];

  return (
    <div>
      <PageTitle
        title="Посещаемость"
        description="Учёт рабочего времени, опозданий и переработок"
        actions={
          <Tabs value={period} onValueChange={(v) => dispatch(setPeriod(v as AttendancePeriod))}>
            <TabsList>
              <TabsTrigger value="day">День</TabsTrigger>
              <TabsTrigger value="week">Неделя</TabsTrigger>
              <TabsTrigger value="month">Месяц</TabsTrigger>
            </TabsList>
          </Tabs>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {summary.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-muted-foreground text-sm">{s.label}</p>
              <p className="mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>Отработанные часы (неделя)</CardTitle></CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="day" stroke="currentColor" className="text-muted-foreground" />
                  <YAxis stroke="currentColor" className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                    }}
                  />
                  <Bar dataKey="hours" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        <AttendanceTimeline record={today} />
      </div>

      <Card>
        <CardHeader><CardTitle>История посещений</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Дата</TableHead>
                  <TableHead>Пришёл</TableHead>
                  <TableHead>Перерыв</TableHead>
                  <TableHead>Ушёл</TableHead>
                  <TableHead>Опоздание</TableHead>
                  <TableHead>Переработка</TableHead>
                  <TableHead>Отработано</TableHead>
                  <TableHead>Статус</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {periodRecords.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{formatDate(r.date)}</TableCell>
                    <TableCell>{r.checkIn || "—"}</TableCell>
                    <TableCell>{r.breakOut && r.breakIn ? `${r.breakOut}–${r.breakIn}` : "—"}</TableCell>
                    <TableCell>{r.checkOut || "—"}</TableCell>
                    <TableCell>{r.lateMinutes} мин</TableCell>
                    <TableCell>{r.overtimeMinutes} мин</TableCell>
                    <TableCell>{formatMinutes(r.workedMinutes)}</TableCell>
                    <TableCell>
                      <StatusBadge tone={attendanceStatusTone[r.status]}>
                        {attendanceStatusLabel[r.status]}
                      </StatusBadge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
