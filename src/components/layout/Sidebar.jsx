import {
  Home,
  Search,
  ClipboardList,
  Wallet,
  History,
  Users,
  Mail,
  BarChart3,
  Gift,
  Shield,
  Headphones,
} from "lucide-react";
import { NavLink } from "react-router";

const menuItems = [
  { label: "Início", icon: Home, path: "/home" },
  { label: "Explorar Missões", icon: Search, path: "/search-mission" },
  { label: "Minhas Missões", icon: ClipboardList, path: "/my-mission" },
  { label: "Carteira", icon: Wallet, path: "/Wallet" },
  { label: "Histórico", icon: History, path: "/Historic" },
  { label: "Amigos", icon: Users, path: "/Friends" },
  { label: "Mensagens", icon: Mail, path: "/Message" },
  { label: "Ranking", icon: BarChart3, path: "/Ranking" },
  { label: "Recompensas", icon: Gift, path: "/Reward" },
  { label: "Assinatura", icon: Shield, path: "/Plans" },
];

// Rótulo que só aparece quando a barra expande (hover ou foco por teclado)
const labelClass =
  "whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100";

export function Sidebar() {
  return (
    <aside className="group fixed left-0 top-0 z-40 flex h-screen w-19 flex-col overflow-hidden border-r border-tl-bd bg-tl-bg px-4 py-6 text-tl-tx transition-[width] duration-300 ease-out hover:w-64 hover:shadow-2xl focus-within:w-64">
      <div className="mb-6 flex h-11 items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-tl-tx text-lg font-bold text-tl-bg">
          T
        </div>

        <span className={`${labelClass} text-xl font-bold`}>Tasklink</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              aria-label={item.label}
              className={({ isActive }) =>
                `flex h-11 items-center gap-3 rounded-xl transition-colors ${
                  isActive
                    ? "bg-tl-s2 text-tl-tx"
                    : "text-tl-mu hover:bg-tl-s2 hover:text-tl-tx"
                }`
              }
            >
              <span className="flex size-11 shrink-0 items-center justify-center">
                <Icon size={20} />
              </span>

              <span className={labelClass}>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <button
        type="button"
        aria-label="Suporte"
        className="flex h-11 cursor-pointer items-center gap-3 rounded-xl text-tl-mu transition-colors hover:bg-tl-s2 hover:text-tl-tx"
      >
        <span className="flex size-11 shrink-0 items-center justify-center">
          <Headphones size={20} />
        </span>

        <span className={labelClass}>Suporte</span>
      </button>
    </aside>
  );
}
