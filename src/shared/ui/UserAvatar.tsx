import { Avatar, AvatarFallback, AvatarImage } from "../../app/components/ui/avatar";
import { initials } from "../utils/formatters";
import { cn } from "../../app/components/ui/utils";

interface Props {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
  xl: "h-24 w-24",
};

export function UserAvatar({ name, src, size = "md", className }: Props) {
  return (
    <Avatar className={cn(sizeMap[size], className)}>
      {src && <AvatarImage src={src} alt={name} />}
      <AvatarFallback className="bg-primary/10 text-primary">{initials(name)}</AvatarFallback>
    </Avatar>
  );
}
