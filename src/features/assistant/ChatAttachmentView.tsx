import { Card, CardContent } from "../../app/components/ui/card";
import { UserAvatar } from "../../shared/ui/UserAvatar";
import { StatusBadge } from "../../shared/ui/StatusBadge";
import { employmentStatusLabel, employmentStatusTone } from "../../shared/utils/labels";
import type { ChatAttachment } from "./types";

export function ChatAttachmentView({ attachment }: { attachment: ChatAttachment }) {
  if (attachment.kind === "employees" && attachment.employees) {
    return (
      <div className="grid gap-2 mt-3 sm:grid-cols-2">
        {attachment.employees.map((e) => (
          <Card key={e.id}>
            <CardContent className="p-3 flex gap-3 items-center">
              <UserAvatar name={e.fullName} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate">{e.fullName}</p>
                <p className="text-xs text-muted-foreground truncate">{e.position}</p>
                <p className="text-xs text-muted-foreground truncate">{e.email}</p>
              </div>
              <StatusBadge tone={employmentStatusTone[e.status]}>
                {employmentStatusLabel[e.status]}
              </StatusBadge>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (attachment.kind === "departments" && attachment.departments) {
    return (
      <div className="grid gap-2 mt-3 sm:grid-cols-2">
        {attachment.departments.map((d) => (
          <Card key={d.id}>
            <CardContent className="p-3 space-y-1">
              <p>{d.name}</p>
              <p className="text-xs text-muted-foreground line-clamp-2">{d.description}</p>
              <p className="text-xs"><span className="text-muted-foreground">Email: </span>{d.email}</p>
              <p className="text-xs"><span className="text-muted-foreground">Тел: </span>{d.phone}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (attachment.kind === "stats" && attachment.stats) {
    return (
      <div className="grid gap-2 mt-3 sm:grid-cols-2 lg:grid-cols-4">
        {attachment.stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (attachment.kind === "schedule" && attachment.schedule) {
    return (
      <div className="mt-3 space-y-1.5">
        {attachment.schedule.map((e, i) => (
          <div key={i} className="flex items-center justify-between gap-2 rounded-md border bg-card px-3 py-2 text-sm">
            <div className="min-w-0">
              <p className="truncate">{e.title}</p>
              <p className="text-xs text-muted-foreground">{e.date}{e.time ? ` · ${e.time}` : ""}</p>
            </div>
            <StatusBadge tone="info">{e.type}</StatusBadge>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
