import { useState } from "react";
import { Page } from "../components/layout/Page";
import { Card, Chip, ProgressBar, SectionTitle } from "../components/ui/Surface";

// TODO: trocar pelos dados da API (os períodos usam um fator só para o exemplo)
const players = [
  { name: "Lucas P.", level: 24, xp: 5340 },
  { name: "Marina T.", level: 23, xp: 4820 },
  { name: "João V.", level: 22, xp: 4410 },
  { name: "Paula R.", level: 20, xp: 3980 },
  { name: "Rafael S.", level: 19, xp: 3740 },
  { name: "Camila F.", level: 17, xp: 3520 },
];

const periods = [
  { id: "week", label: "Esta semana", factor: 1 },
  { id: "month", label: "Este mês", factor: 3.2 },
  { id: "all", label: "Geral", factor: 11 },
];

const prizes = [
  { pos: 1, text: "R$ 100,00 + selo exclusivo" },
  { pos: 2, text: "R$ 50,00" },
  { pos: 3, text: "R$ 25,00" },
];

export function Ranking() {
  const [periodId, setPeriodId] = useState("week");

  const period = periods.find((p) => p.id === periodId);

  const ranked = players.map((p, i) => ({
    ...p,
    pos: i + 1,
    xp: Math.round(p.xp * period.factor),
  }));

  const podium = [ranked[1], ranked[0], ranked[2]];
  const heights = ["h-48", "h-60", "h-40"];

  return (
    <Page title="Ranking" subtitle="Veja quem mais se destacou nas missões.">
      <div className="flex flex-wrap gap-2.5">
        {periods.map((p) => (
          <Chip key={p.id} active={periodId === p.id} onClick={() => setPeriodId(p.id)}>
            {p.label}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-3 items-end gap-4">
            {podium.map((p, i) => (
              <div
                key={p.pos}
                className={`flex ${heights[i]} flex-col items-center justify-end gap-1 rounded-2xl border p-4 text-center ${
                  p.pos === 1 ? "border-tl-tx bg-tl-tx text-tl-bg" : "border-tl-bd bg-tl-sf"
                }`}
              >
                <span className="text-3xl font-bold">#{p.pos}</span>
                <b>{p.name}</b>
                <span className="text-xs opacity-70">{p.xp.toLocaleString("pt-BR")} XP</span>
              </div>
            ))}
          </div>

          <Card>
            {ranked.slice(3).map((p) => (
              <div key={p.pos} className="grid grid-cols-[50px_minmax(0,1fr)_110px] items-center gap-3 border-t border-tl-bd py-3.5 text-sm first:border-t-0 first:pt-0">
                <b>#{p.pos}</b>

                <div>
                  <b>{p.name}</b>
                  <p className="text-xs text-tl-mu">Nível {p.level}</p>
                </div>

                <b className="text-right">{p.xp.toLocaleString("pt-BR")} XP</b>
              </div>
            ))}

            <div className="mt-2 grid grid-cols-[50px_minmax(0,1fr)_110px] items-center gap-3 rounded-xl bg-tl-s2 px-3 py-3.5 text-sm">
              <b>#42</b>

              <div>
                <b>Você</b>
                <p className="text-xs text-tl-mu">Nível 18</p>
              </div>

              <b className="text-right">{Math.round(1680 * period.factor).toLocaleString("pt-BR")} XP</b>
            </div>
          </Card>
        </div>

        <aside className="flex flex-col gap-5">
          <Card>
            <p className="text-xs text-tl-mu">Sua posição</p>

            <p className="my-1.5 text-5xl font-bold tracking-tight">#42</p>

            <p className="text-xs text-tl-mu">Subiu 3 posições esta semana</p>

            <div className="mb-2 mt-5 flex justify-between text-xs">
              <span>Para o top 40</span>
              <span className="text-tl-mu">320 XP</span>
            </div>

            <ProgressBar value={84} label="Progresso para o top 40" />
          </Card>

          <Card>
            <SectionTitle>Prêmios do mês</SectionTitle>

            {prizes.map((prize) => (
              <div key={prize.pos} className="grid grid-cols-[50px_1fr] border-t border-tl-bd py-3 text-sm">
                <b>#{prize.pos}</b>
                <span>{prize.text}</span>
              </div>
            ))}
          </Card>
        </aside>
      </div>
    </Page>
  );
}
