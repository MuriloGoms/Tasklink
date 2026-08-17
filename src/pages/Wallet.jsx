import { Header } from "../components/layout/Header.jsx";
import { Sidebar } from "../components/layout/Sidebar.jsx";
import { DashboardCard } from "../components/dashboard/DashboardCard.jsx";
import { BalanceCardWallet } from "../components/wallet/BalanceCardWallet.jsx";
import { TransactionCard } from "../components/wallet/TransactionCard.jsx";
import { LimitsCard } from "../components/wallet/LimitsCard.jsx";
import { PixCard } from "../components/wallet/PixCard.jsx";
import { HelpCard } from "../components/wallet/HelpCard.jsx";
import { CoinsCard } from "../components/wallet/CoinsCard.jsx";
import {
  BanknoteArrowDown,
  BanknoteArrowUp,
  RotateCw,
  WalletIcon,
} from "lucide-react";
import { WalletSummaryCard } from "../components/wallet/WalletSummaryCard.jsx";

export function Wallet() {
  return (
    <div className='min-h-screen bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612] "'>
      <Header />

      <Sidebar />

      <main className="px-8">
        <div>
          <h2 className="font-bold text-[27px] text-white">Carteira</h2>

          <p className="text-slate-400">
            Gerencie seu saldo, saques e transações.
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-2 lg:grid-cols-[45fr_55fr]">
          <BalanceCardWallet />

          <WalletSummaryCard />
        </section>

        <section className="pt-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,1fr)]">
            {/* Coluna esquerda */}
            <div className="space-y-4">
              <CoinsCard />
              <TransactionCard />
            </div>

            {/* Coluna direita */}
            <div className="space-y-4">
              <LimitsCard />
              <HelpCard />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
