import { ArrowRight } from "lucide-react";
import { Upload } from "lucide-react";
import { Gift } from "lucide-react";
import { ArrowLeftRight } from "lucide-react";

const transactions = [
  {
    icon: <Upload size={18} />,
    iconColor: "bg-green-500/20 text-green-400",
    title: "Saque via PIX",
    description: 'Para: ***.123.456-**',
    value: "- R$ 30,00",
    valueColor: "text-red-400",
    date: "Hoje, 14:32",
  },
  {
    icon: <Gift size={18} />,
    iconColor: "bg-purple-500/20 text-purple-400",
    title: "Recompensa de missão",
    description: "Atividade: Seguir perfil no Instagram",
    value: "+ R$ 3,50",
    valueColor: "text-green-400",
    date: "Hoje, 11:05",
  },
  {
    icon: <Gift size={18} />,
    iconColor: "bg-purple-500/20 text-purple-400",
    title: "Bônus de amigos",
    description: "+2 amigos ativos",
    value: "+ R$ 5,00",
    valueColor: "text-green-400",
    date: "Ontem, 18:45",
  },
  {
    icon: <Upload size={18} />,
    iconColor: "bg-green-500/20 text-green-400",
    title: "Saque via PIX",
    description: 'Para: ***.123.456-**',
    value: "- R$ 50,00",
    valueColor: "text-red-400",
    date: "28/07/2026",
  },
  {
    icon: <ArrowLeftRight size={18} />,
    iconColor: "bg-purple-500/20 text-purple-400",
    title: "Conversão de moedas",
    description: "1.000 Moeda Roxa → R$ 10,00",
    value: "+ R$ 10,00",
    valueColor: "text-green-400",
    date: "27/07/2026",
  },
];

export function TransactionCard() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#07162b]">
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
        <h2 className="text-sm font-semibold text-white">Últimas transações</h2>

        <button className="rounded-md border border-slate-800 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-slate-800">
          Ver todas
        </button>
      </div>

      <div>
        {transactions.map((transaction, index) => (
          <div
            key={index}
            className="flex items-center gap-3 border-b border-slate-800/80 px-5 py-3 last:border-b-0"
          >
            {/* Ícone */}
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${transaction.iconColor}`}
            >
              {transaction.icon}
            </div>

            {/* Informações */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-200">
                {transaction.title}
              </p>

              <p className="mt-0.5 truncate text-[12px] text-slate-500">
                {transaction.description}
              </p>
            </div>

            {/* Valor */}
            <div className="w-24 text-right">
              <p className={`text-sm font-semibold ${transaction.valueColor}`}>
                {transaction.value}
              </p>

            </div>

            {/* Data */}
            <div className="hidden w-20 text-right sm:block">
              <p className="text-[11px] text-slate-400">{transaction.date}</p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
