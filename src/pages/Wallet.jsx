import { useState } from "react";
import { useNavigate } from "react-router";
import { Page } from "../components/layout/Page";
import { BalanceCardWallet } from "../components/wallet/BalanceCardWallet";
import { WalletSummaryCard } from "../components/wallet/WalletSummaryCard";
import { CoinsCard } from "../components/wallet/CoinsCard";
import { TransactionCard } from "../components/wallet/TransactionCard";
import { LimitsCard } from "../components/wallet/LimitsCard";
import { HelpCard } from "../components/wallet/HelpCard";
import { PixModal } from "../components/wallet/PixModal";

// TODO: trocar pelo saldo real vindo da API
const BALANCE = 48.78;

export function Wallet() {
  const [showPix, setShowPix] = useState(false);
  const navigate = useNavigate();

  return (
    <Page title="Carteira" subtitle="Gerencie seu saldo, saques e transações.">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <BalanceCardWallet
            balance={BALANCE}
            onWithdraw={() => setShowPix(true)}
          />

          <WalletSummaryCard />

          <CoinsCard />

          <TransactionCard onViewAll={() => navigate("/Historic")} />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <LimitsCard />

          <HelpCard />
        </div>
      </div>

      {showPix && (
        <PixModal balance={BALANCE} onClose={() => setShowPix(false)} />
      )}
    </Page>
  );
}
