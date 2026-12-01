import { Card, SectionTitle } from "../ui/Surface";

const transactions = [
  { title: "Saque via PIX", description: "Para: ***.123.456-**", value: "− R$ 30,00", date: "Hoje, 14:32" },
  { title: "Recompensa de missão", description: "Atividade: Seguir perfil no Instagram", value: "+ R$ 3,50", date: "Hoje, 11:05" },
  { title: "Bônus de amigos", description: "+2 amigos ativos", value: "+ R$ 5,00", date: "Ontem, 18:45" },
  { title: "Saque via PIX", description: "Para: ***.123.456-**", value: "− R$ 50,00", date: "28/11/2026" },
  { title: "Conversão de moedas", description: "1.000 Moeda Roxa → R$ 10,00", value: "+ R$ 10,00", date: "27/11/2026" },
];

export function TransactionCard({ onViewAll }) {
  return (
    <Card>
      <SectionTitle action="Ver todas" onAction={onViewAll}>
        Últimas transações
      </SectionTitle>

      <ul>
        {transactions.map((item, index) => (
          <li
            key={index}
            className="grid grid-cols-[minmax(0,1fr)_100px] items-center gap-3 border-t border-tl-bd py-3 sm:grid-cols-[minmax(0,1fr)_100px_110px]"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{item.title}</p>
              <p className="truncate text-xs text-tl-mu">{item.description}</p>
            </div>

            <p className="text-right text-sm font-semibold">{item.value}</p>

            <p className="hidden text-right text-xs text-tl-mu sm:block">
              {item.date}
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
