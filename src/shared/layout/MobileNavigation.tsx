import { NavLink } from "react-router";
import { navItems } from "./navItems";
import { cn } from "../../app/components/ui/utils";

export function MobileNavigation() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t bg-card">
      <ul className="grid grid-cols-8">
        {navItems.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center py-2 gap-1 text-[10px]",
                  isActive ? "text-primary" : "text-muted-foreground"
                )
              }
            >
              <Icon className="h-5 w-5" />
              <span className="truncate max-w-[60px]">{label.split(" ")[0]}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
