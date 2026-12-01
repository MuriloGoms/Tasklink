import { RefreshCw } from "lucide-react";
import { Card, btnOutline } from "../ui/Surface";

const coins = [
  { name: "Moeda Roxa", amount: "2.450 moedas", value: "R$ 24,50" },
  { name: "Moeda Verde", amount: "1.250 moedas", value: "R$ 24,25" },
];

export function CoinsCard() {
  return (
    <Card>
      <header className="mb-2 flex items-center justify-between">
        <h2 className="font-semibold">Meu saldo em moedas</h2>

        <span className="text-xs text-tl-mu">100 moedas = R$ 0,01</span>
      </header>

      <ul>
        {coins.map((coin) => (
          <li
            key={coin.name}
            className="flex items-center gap-4 border-t border-tl-bd py-3.5"
          >
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-tl-bd text-xs font-semibold"
            >
              M
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{coin.name}</p>
              <p className="text-xs text-tl-mu">{coin.amount}</p>
            </div>

            <p className="text-sm font-semibold">{coin.value}</p>

            <button type="button" className={`${btnOutline} flex items-center gap-1.5`}>
              <RefreshCw size={13} />
              Converter
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
