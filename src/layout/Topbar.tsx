import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/routine": "Routine",
  "/meals": "Meals",
  "/progress": "Progress",
  "/profile": "Profile",
};

type Props = {
  setOpen: (val: boolean) => void;
};

export default function Topbar({ setOpen }: Props) {
  const location = useLocation();
  const title = titles[location.pathname] || "FitTrack";

  return (
    <div className="fixed top-0 left-0 md:left-64 right-0 z-40 h-14 flex items-center justify-between px-4 border-b border-white/10 bg-zinc-900/80 backdrop-blur-md shadow-sm">
      <div className="flex items-center gap-3">
        <button onClick={() => setOpen(true)} className="md:hidden">
          <Menu />
        </button>

        <h1 className="text-lg font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-black font-bold">
          S
        </div>
      </div>
    </div>
  );
}
