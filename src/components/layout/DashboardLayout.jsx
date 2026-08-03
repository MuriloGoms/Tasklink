import { Outlet } from "react-router";
import { Header } from "../Header/Header";
import { Sidebar } from "../Sidebar";

export function DashboardLayout(){
    return(
        <div className="flex min-h-screen text-white">
            <Sidebar />
            <div className="flex-1">
                <main className="pl-64">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}