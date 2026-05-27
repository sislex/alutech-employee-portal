import { useLocation, useNavigate } from "react-router";
import { LogOut } from "lucide-react";
import { Button } from "../../app/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../app/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";
import { UserAvatar } from "../ui/UserAvatar";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { logout } from "../../features/auth/authSlice";
import { navItems } from "./navItems";

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.user.current);
  const current = navItems.find((n) => location.pathname.startsWith(n.to));

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-4 md:px-6 shrink-0">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">Алютех</p>
        <p className="truncate">{current?.label ?? "Личный кабинет"}</p>
      </div>
      <div className="flex items-center gap-1 md:gap-2">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-muted">
              <UserAvatar name={user?.fullName ?? "?"} size="sm" />
              <div className="hidden md:flex flex-col items-start leading-tight">
                <span>{user?.fullName ?? "Гость"}</span>
                <span className="text-xs text-muted-foreground">{user?.position ?? ""}</span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>{user?.fullName}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("/profile")}>Мой профиль</DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/settings")}>Настройки</DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/spec")}>Техзадание</DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/presentation")}>Презентация</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                dispatch(logout());
                navigate("/login");
              }}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Выйти
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export { Button };
