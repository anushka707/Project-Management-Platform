import {
  Bell,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Moon,
  Search,
  Sun,
  UserRound,
} from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

import { Button } from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useDarkMode } from "../hooks/useDarkMode";
import { brandName } from "../assets/brand";
import { cn } from "../utils/cn";

const navItems = [
  { label: "Dashboard", path: "/app", icon: LayoutDashboard },
  { label: "Projects", path: "/app/projects", icon: FolderKanban },
  { label: "Board", path: "/app/board", icon: ListTodo },
  { label: "Profile", path: "/app/profile", icon: UserRound },
];

const breadcrumbs: Record<string, string> = {
  "/app": "Dashboard",
  "/app/projects": "Projects",
  "/app/board": "Kanban Board",
  "/app/profile": "Profile",
};

export function AppLayout() {
  const { user, logout } = useAuth();
  const { isDark, setIsDark } = useDarkMode();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-panel text-ink dark:bg-slate-950 dark:text-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 lg:block">
        <div className="flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand font-black text-white">P</div>
          <div>
            <p className="text-sm font-bold">{brandName}</p>
            <p className="text-xs text-slate-500">Delivery OS</p>
          </div>
        </div>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/app"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900",
                  isActive && "bg-blue-50 text-brand dark:bg-blue-950/40 dark:text-blue-200",
                )
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
          <div className="flex min-h-16 items-center gap-3 px-4 lg:px-8">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-slate-500">Workspace / {breadcrumbs[location.pathname] ?? "ProjectHub"}</p>
              <h1 className="truncate text-lg font-semibold">{breadcrumbs[location.pathname] ?? "ProjectHub"}</h1>
            </div>
            <div className="hidden min-w-[280px] items-center rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900 md:flex">
              <Search size={16} className="text-slate-500" />
              <span className="ml-2 text-sm text-slate-500">Search issues, projects, labels</span>
            </div>
            <Button variant="ghost" aria-label="Toggle dark mode" className="h-10 w-10 px-0" onClick={() => setIsDark(!isDark)}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <Button variant="ghost" aria-label="Notifications" className="h-10 w-10 px-0">
              <Bell size={18} />
            </Button>
            <div className="hidden items-center gap-2 md:flex">
              <div className="grid h-9 w-9 place-items-center rounded-md bg-mint text-sm font-bold text-white">
                {user?.name?.[0] ?? "U"}
              </div>
              <span className="text-sm font-medium">{user?.name}</span>
            </div>
            <Button
              variant="ghost"
              aria-label="Logout"
              className="h-10 w-10 px-0"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              <LogOut size={18} />
            </Button>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t border-slate-200 px-3 py-2 dark:border-slate-800 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/app"}
                className={({ isActive }) =>
                  cn(
                    "flex min-w-max items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-600 dark:text-slate-300",
                    isActive && "bg-blue-50 text-brand dark:bg-blue-950/40",
                  )
                }
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

