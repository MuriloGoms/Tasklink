import { Header } from "../components/layout/Header.jsx";
import { Sidebar } from "../components/layout/Sidebar.jsx";
import { DashboardCard } from "../components/dashboard/DashboardCard.jsx";
import { BalanceCardWallet } from "../components/wallet/BalanceCardWallet.jsx";
import { TransactionCard } from "../components/wallet/TransactionCard.jsx";
import { LimitsCard } from "../components/wallet/LimitsCard.jsx";
import { PixCard } from "../components/wallet/PixCard.jsx";
import { HelpCard } from "../components/wallet/HelpCard.jsx";
import {BanknoteArrowDown, BanknoteArrowUp, RotateCw, WalletIcon} from "lucide-react";

export function Wallet() {
  return (
    <div className='min-h-screen bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612] text-white"'>
      <Header />

      <Sidebar />

      <main className="px-8">
        <section className="grid grid-cols-1 gap-4 py-8 md:grid-cols-2 xl:grid-cols-4">
          <DashboardCard
            title="Saldo disponível"
            value="R$ 48,78"
            detail="Disponível para saque"
            icon={WalletIcon}
            color="blue"
          />

          <DashboardCard
            title="Total ganho"
            value="R$ 2.480,50"
            detail="+R$ 340 essa semana"
            icon={BanknoteArrowDown}
            color="green"
          />

          <DashboardCard
            title="Total sacado"
            value="R$ 1250,00"
            detail="+R$ 120,00 essa semana"
            icon={BanknoteArrowUp}
            color="purple"
          />

          <DashboardCard
            title="Em processo"
            value="R$ 132,40"
            detail="2 saques em andamento"
            icon={RotateCw}
            color="yellow"
          />
        </section>

        <div>
          <h2 className="font-bold text-[27px] text-white">Carteira</h2>

          <p className="text-slate-400">
            Gerencie seu saldo, saques e transações.
          </p>
        </div>

        <section className="py-5">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,1fr)]">
            {/* Coluna esquerda */}
            <div className="space-y-4">
              <BalanceCardWallet />
              <TransactionCard />
            </div>

            {/* Coluna direita */}
            <div className="space-y-4">
              <LimitsCard />
              <PixCard />
              <HelpCard />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
