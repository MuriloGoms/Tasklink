import {Home, Search, ClipboardList, Wallet, History, Users, Mail, BarChart3, Gift, Shield, Headphones, User, Headset, Icon} from "lucide-react";
import LogoBlackBg from '../../assets/Logo_fundo_transparente.png';
import { NavLink } from "react-router";

const menuItems = [
    {label: "Início", icon: Home, path: "/Home"},
    {label: "Explorar Missões", icon: Search, path: "/Search_Mission"},
    {label: "Minhas Missões", icon: ClipboardList, path: "/My_Mission"},
    {label: "Carteira", icon: Wallet, path: "/Wallet"},
    {label: "Histórico", icon: History, path: "/Historic"},
    {label: "Amigos", icon: User, path: "/Friends"},
    {label: "Mensagens", icon: Mail, path: "/Message"},
    {label: "Ranking", icon: BarChart3, path: "/Ranking"},
    {label: "Recompensas", icon: Gift, path: "/Reward"},
    {label: "Assinatura", icon: Shield, path: "/Plans"},
];

export function Sidebar(){
    return(
        <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/5 bg-[#020a18] px-4 py-6">
            <div className="mb-8 flex items-center">
                <div className="flex size-13 items-center justify-center">
                    <img src={LogoBlackBg} alt="logo" className="h-16 w-16 object-contain rounded-2xl" />
                </div>

                <h1 className="text-2xl font-bold">Tasklink</h1> 
            </div>

            <nav className="flex flex-1 flex-col gap-1">
                {menuItems.map((item, index) => {
                    const isActive = index === 0
                    const Icon = item.icon

                    return(
                        <NavLink 
                        key={item.label} 
                        to={item.path} 
                        className={({ isActive }) =>
                            `flex w-full items-center gap-4 rouded-xl px-4 py-3 text-left text-sm transition-colors rounded-md ${
                            isActive ? "bg-blue-700 cursor-pointer text-white" : "text-slate-300 hover:bg-white/5 hover:text-white cursor-pointer"}`}>
                                <Icon size={20}/>
                                <span>{item.label}</span>
                        </NavLink>
                    )
                })}
            </nav>
            <div className="border-t border-white/10 pt-5">
                <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5">
                    <Headphones size={20}/>
                    <span>Suporte</span>
                </button>
            </div>

        </aside>
    )
}