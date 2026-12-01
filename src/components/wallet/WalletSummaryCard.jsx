import { Card } from "../ui/Surface";

const items = [
  { title: "Total ganho", value: "R$ 2.480,50", detail: "+R$ 340 na semana" },
  { title: "Total sacado", value: "R$ 1.250,00", detail: "+R$ 120 na semana" },
  { title: "Em processo", value: "R$ 132,40", detail: "2 saques" },
];

export function WalletSummaryCard() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Card key={item.title}>
          <p className="text-xs text-tl-mu">{item.title}</p>

          <p className="mt-1.5 text-2xl font-bold tracking-tight">
            {item.value}
          </p>

          <p className="mt-1 text-xs text-tl-mu">{item.detail}</p>
        </Card>
      ))}
    </div>
  );
}
