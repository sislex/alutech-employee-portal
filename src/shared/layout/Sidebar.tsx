import { NavLink } from "react-router";
import { navItems } from "./navItems";
import { cn } from "../../app/components/ui/utils";
import { AluLogo } from "../../pages/PresentationPage/components/AluLogo";

export function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-64 border-r bg-sidebar text-sidebar-foreground shrink-0">
      <div className="h-16 px-5 flex items-center border-b">
        <AluLogo className="w-32 h-8" />
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "hover:bg-sidebar-accent/60 text-muted-foreground hover:text-foreground"
              )
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t text-xs text-muted-foreground">
        © {new Date().getFullYear()} Алютех
      </div>
    </aside>
  );
}
