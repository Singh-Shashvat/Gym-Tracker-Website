import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./SideBar";
import Topbar from "./Topbar";

export default function MainLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex bg-bg text-white min-h-screen overflow-x-hidden">
      <Sidebar open={open} setOpen={setOpen} />

      <div className="flex-1 flex flex-col md:ml-64">
        <Topbar setOpen={setOpen} />

        <div className="pt-16 p-4 flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
