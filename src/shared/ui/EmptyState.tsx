import { Inbox } from "lucide-react";

interface Props {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title = "Нет данных", description, icon }: Props) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 text-muted-foreground">
      <div className="mb-3 rounded-full bg-muted p-3">{icon ?? <Inbox className="h-6 w-6" />}</div>
      <p className="text-foreground">{title}</p>
      {description && <p className="mt-1">{description}</p>}
    </div>
  );
}
