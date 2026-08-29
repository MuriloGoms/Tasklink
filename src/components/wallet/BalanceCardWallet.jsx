import { ArrowDownToLine } from "lucide-react";
import { ArrowLeftRight } from "lucide-react";
import { ArrowRight } from "lucide-react";
import logoPix from '../../assets/logo_pix.png'

export function BalanceCardWallet() {
  return (
    <div className="rounded-xl border border-slate-800/60 bg-[#07172b] p-5">
      <div className="flex w-full items-center justify-between p-2">
        <div>
          <h3 className="text-sm text-slate-300 font-medium pb-2">Saldo disponível</h3>

          <h1 className="text-4xl font-bold pb-2 text-green-400">R$ 48,78</h1>

          <p className="text-slate-400">Disponível para saque</p>
        </div>

        <div className="items-center">
          <button 
          className="flex bg-blue-700 px-7 py-3 rounded-lg min-h-1.5 text-white font-medium items-center hover:bg-blue-600">
            <img src={logoPix} alt="logo pix" className="h-5 w-5 flex"/>
            <p className="flex px-4 items-center">Sacar via PIX</p>
          </button>

        </div>
      </div>
    </div>
  );
}
