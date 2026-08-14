import { ArrowDownToLine } from "lucide-react";
import { ArrowLeftRight } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Coin } from "./Coin";

export function BalanceCardWallet() {
  return (
    <div className="rounded-xl border border-slate-800/40 bg-linear-to-br from-[#1908d1] via-[#0d0655] to-[#050229] p-5">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Saldo */}
        <div className="border-b border-slate-800 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
          <p className="font-medium text-sm text-slate-200">Saldo disponível</p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            R$ 48,78
          </h1>

          <p className="mt-1 font-medium text-sm text-slate-400">
            Valor disponível para saque via PIX
          </p>

          <div className="mt-4 flex gap-2">
            <button className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500">
              <ArrowDownToLine size={15} />
              Sacar agora
            </button>

            <button className="flex items-center gap-2 rounded-md border border-slate-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800/30">
              <ArrowLeftRight size={15} />
              Transferir saldo
            </button>
          </div>
        </div>

        {/* Moedas */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <p className="font-medium text-sm text-slate-200">Meu saldo em moedas</p>
          </div>

          <Coin
            color="bg-purple-500/20 text-purple-300"
            letter="$"
            amount="2.450"
            value="R$ 24,50"
          />

          <Coin
            color="bg-green-500/20 text-green-300"
            letter="$"
            amount="1.250"
            value="R$ 24,25"
          />

          <button className="mt-2 flex w-full items-center justify-between border-t border-slate-800 pt-3 font-medium text-sm text-slate-400 transition hover:text-white">
            <span>Ver conversão de moedas</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
