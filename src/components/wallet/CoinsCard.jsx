import { CircleDollarSign, Info, RefreshCw, ArrowRight } from "lucide-react";

const coins = [
  {
    name: "Moeda Roxa",
    amount: "2.450 moedas",
    value: "R$ 24,50",
    icon: CircleDollarSign,
    iconColor: "text-white",
    iconBg: "bg-purple-600",
    borderColor: "border-purple-500/40",
    hoverColor: "hover:bg-purple-500/10",
  },
  {
    name: "Moeda Verde",
    amount: "1.250 moedas",
    value: "R$ 24,25",
    icon: CircleDollarSign,
    iconColor: "text-white",
    iconBg: "bg-emerald-500",
    borderColor: "border-emerald-500/40",
    hoverColor: "hover:bg-emerald-500/10",
  },
];

export function CoinsCard() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-800 bg-[#07182d]">

      {/* Cabeçalho */}
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-2">
          <h2 className=" font-semibold text-white">
            Meu saldo em moedas
          </h2>

          <Info
            size={15}
            className="text-slate-500"
          />
        </div>

        {/* Conversão */}
        <div className="rounded-md bg-slate-500/10 px-2 py-1">
          <p className="text-xs text-slate-400">
            100 moedas = R$ 0,01
          </p>
        </div>
      </div>

      {/* Moedas */}
      <div className="mt-2">
        {coins.map((coin, index) => {
          const Icon = coin.icon;

          return (
            <div
              key={coin.name}
              className={`flex items-center gap-3 border-b border-slate-800 px-4 py-2.5 ${index === 0 ? "" : ""}`}
            >
              {/* Ícone */}
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${coin.iconBg}`}
              >
                <Icon
                  size={18}
                  className={coin.iconColor}
                />
              </div>

              {/* Nome e quantidade */}
              <div className="min-w-0 flex-1">
                <h5 className="text-sm font-medium text-slate-200">
                  {coin.name}
                </h5>

                <p className="mt-0.5 text-sm text-slate-500">
                  {coin.amount}
                </p>
              </div>

              {/* Valor */}
              <p className="text-sm font-semibold text-slate-200">
                {coin.value}
              </p>

              {/* Converter */}
              <button
                className={`flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium text-slate-300 transition ${coin.borderColor} ${coin.hoverColor}`}
              >
                <RefreshCw size={12} />
                Converter
              </button>
            </div>
          );
        })}
      </div>

      {/* Rodapé */}
      <button className="flex w-full items-center justify-between px-4 py-3 text-sm text-slate-400 transition hover:text-white">
        <span>Ver todas as moedas e conversões</span>

        <ArrowRight size={14} />
      </button>
    </div>
  );
}
