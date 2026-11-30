import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-tl-bg text-tl-tx">
      <Sidebar />

      <div className="flex-1">
        {/* pl-19 = largura da barra lateral recolhida (76px) */}
        <main className="pl-19">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
