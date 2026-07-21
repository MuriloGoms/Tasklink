import {Home, Search, ClipboardList, Wallet, History, Users, Mail, BarChart3, Gift, Shield, Headphones, User, Headset, Icon} from "lucide-react";

const menuItems = [
    {label: "Início", icon: Home},
    {label: "Explorar Missões", icon: Search},
    {label: "Minhas Missões", icon: ClipboardList},
    {label: "Carteira", icon: Wallet },
    {label: "Histórico", icon: History},
    {label: "Amigos", icon: User},
    {label: "Mensagens", icon: Mail},
    {label: "Ranking", icon: BarChart3},
    {label: "Recompensas", icon: Gift},
    {label: "Assinatura", icon: Shield},
];

export function Sidebar(){
    return(
        <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/5 bg-[#020a18] px-4 py-6">
            <div className="mb-8 flex items-center gap-3 px-2">
                <div className="flex size-9 items-center justify-center rounded-full bg-blue-600">
                    @
                </div>

                <h1 className="text-2xl font-bold">Tasklink</h1> 
            </div>

            <nav className="flex flex-1 flex-col gap-1">
                {menuItems.map((item, index) => {
                    const isActive = index === 0
                    const Icon = item.icon

                    return(
                        <button key={item.label} className={`flex w-full items-center gap-4 rouded-xl px-4 py-3 text-left text-sm transition-colors rounded-md ${
                            isActive ? "bg-blue-700" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}>
                                <Icon size={20}/>
                                <span>{item.label}</span>
                        </button>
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