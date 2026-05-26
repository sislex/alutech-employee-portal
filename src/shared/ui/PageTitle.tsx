interface Props {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export function PageTitle({ title, description, actions }: Props) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-6">
      <div>
        <h1>{title}</h1>
        {description && <p className="text-muted-foreground mt-1">{description}</p>}
      </div>
      {actions && <div className="flex gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}
