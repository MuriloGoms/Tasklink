import { useState } from "react";
import { Page } from "../components/layout/Page";
import { Card, Chip, Tag, btnOutline } from "../components/ui/Surface";
import { formatReais } from "../components/home/format";

// TODO: trocar pelos dados da API
const entries = [
  { id: 1, date: "Hoje, 14:32", title: "Saque via PIX", type: "Saque", value: -30, status: "Em processo" },
  { id: 2, date: "Hoje, 11:05", title: "Seguir perfil no Instagram", type: "Recompensa", value: 3.5, status: "Concluído" },
  { id: 3, date: "Ontem, 18:45", title: "Bônus de amigos", type: "Bônus", value: 5, status: "Concluído" },
  { id: 4, date: "28/11", title: "Saque via PIX", type: "Saque", value: -50, status: "Concluído" },
  { id: 5, date: "27/11", title: "1.000 Moeda Roxa → R$ 10,00", type: "Conversão", value: 10, status: "Concluído" },
  { id: 6, date: "26/11", title: "Responder pesquisa", type: "Recompensa", value: 5, status: "Concluído" },
  { id: 7, date: "25/11", title: "Avaliar aplicativo", type: "Recompensa", value: 4, status: "Concluído" },
];

const filters = [
  { label: "Tudo", value: "Tudo" },
  { label: "Recompensas", value: "Recompensa" },
  { label: "Saques", value: "Saque" },
  { label: "Conversões", value: "Conversão" },
  { label: "Bônus", value: "Bônus" },
];

export function Historic() {
  const [filter, setFilter] = useState("Tudo");

  const visible = entries.filter((e) => filter === "Tudo" || e.type === filter);

  const income = visible.filter((e) => e.value > 0).reduce((s, e) => s + e.value, 0);
  const outcome = visible.filter((e) => e.value < 0).reduce((s, e) => s - e.value, 0);

  return (
    <Page
      title="Histórico"
      subtitle="Todas as suas movimentações e atividades."
      actions={<button type="button" className={btnOutline}>Exportar CSV</button>}
    >
      <div className="flex flex-wrap gap-2.5">
        {filters.map((item) => (
          <Chip key={item.value} active={filter === item.value} onClick={() => setFilter(item.value)}>
            {item.label}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <p className="text-xs text-tl-mu">Entradas no período</p>
          <p className="mt-1.5 text-2xl font-bold">{formatReais(income)}</p>
        </Card>

        <Card>
          <p className="text-xs text-tl-mu">Saídas no período</p>
          <p className="mt-1.5 text-2xl font-bold">{formatReais(outcome)}</p>
        </Card>

        <Card>
          <p className="text-xs text-tl-mu">Movimentações</p>
          <p className="mt-1.5 text-2xl font-bold">{visible.length}</p>
        </Card>
      </div>

      <Card className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-xs text-tl-mu">
              <th className="pb-3 font-normal">Data</th>
              <th className="pb-3 font-normal">Descrição</th>
              <th className="pb-3 font-normal">Tipo</th>
              <th className="pb-3 text-right font-normal">Valor</th>
              <th className="pb-3 pl-6 font-normal">Status</th>
            </tr>
          </thead>

          <tbody>
            {visible.map((e) => (
              <tr key={e.id} className="border-t border-tl-bd">
                <td className="py-3.5 text-tl-mu">{e.date}</td>
                <td className="py-3.5 font-medium">{e.title}</td>
                <td className="py-3.5 text-tl-mu">{e.type}</td>
                <td className="py-3.5 text-right font-semibold">
                  {e.value > 0 ? "+ " : "− "}
                  {formatReais(Math.abs(e.value))}
                </td>
                <td className="py-3.5 pl-6">
                  <Tag variant={e.status === "Concluído" ? "filled" : "dashed"}>{e.status}</Tag>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visible.length === 0 && (
          <p className="py-8 text-center text-sm text-tl-mu">Nenhuma movimentação encontrada.</p>
        )}
      </Card>
    </Page>
  );
}
