import { Home, Dumbbell, Utensils, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

type SidebarProps = {
  open: boolean;
  setOpen: (val: boolean) => void;
};

type NavItem = {
  name: string;
  path: string;
  icon: React.ElementType;
};

const links: NavItem[] = [
  { name: "Dashboard", path: "/dashboard", icon: Home },
  { name: "Routine", path: "/routine", icon: Dumbbell },
  { name: "Meals", path: "/meals", icon: Utensils },
  { name: "Profile", path: "/profile", icon: User },
];

export default function Sidebar({ open, setOpen }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64
          bg-zinc-900/80 backdrop-blur-lg border-r border-white/10
          transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="h-14 flex items-center px-5 border-b border-white/10">
          <h1 className="text-lg font-semibold tracking-wide">⚡ FitTrack</h1>
        </div>

        <nav className="p-3 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200
                  ${
                    isActive
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "text-zinc-300 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                <Icon
                  size={18}
                  className={`transition ${
                    isActive
                      ? "text-green-400"
                      : "text-zinc-400 group-hover:text-white"
                  }`}
                />

                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-0 w-full px-4">
          <div className="bg-zinc-800/60 border border-white/10 rounded-xl p-3 text-xs text-zinc-400">
            Stay consistent 💪
          </div>
        </div>
      </aside>
    </>
  );
}
