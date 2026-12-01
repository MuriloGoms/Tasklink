import { toast } from "@/components/ui/toast";
import { Page } from "../components/layout/Page";
import { Card, SectionTitle, Tag, btnOutline, btnPrimary } from "../components/ui/Surface";

// TODO: trocar pelo catálogo real quando existir na API
const catalog = [
  { id: 1, name: "Cartão-presente R$ 10", cost: "1.000 moedas verdes", locked: false },
  { id: 2, name: "Boost de XP 2x (24h)", cost: "500 moedas roxas", locked: false },
  { id: 3, name: "Saque prioritário", cost: "800 moedas roxas", locked: false },
  { id: 4, name: "Selo de perfil", cost: "1.200 XP", locked: false },
  { id: 5, name: "Missão exclusiva", cost: "2.000 XP", locked: true },
  { id: 6, name: "Moldura de avatar", cost: "1.500 XP", locked: true },
];

const daily = [
  { text: "Complete 1 missão", done: true },
  { text: "Convide 1 amigo", done: true },
  { text: "Entre no app hoje", done: false },
];

export function Reward() {
  function redeem(item) {
    // TODO: chamar a API de resgate
    toast.add({ title: "Resgate solicitado", description: item.name, type: "success" });
  }

  return (
    <Page title="Recompensas" subtitle="Troque seus pontos e moedas por benefícios.">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <h2 className="mb-3.5 font-semibold">Catálogo</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {catalog.map((item) => (
              <Card key={item.id} className="flex flex-col gap-1.5">
                <span className="mb-2.5 flex size-11 items-center justify-center rounded-xl border border-tl-bd text-sm font-semibold">
                  R
                </span>

                <b className="text-[15px]">{item.name}</b>

                <p className="text-xs text-tl-mu">{item.cost}</p>

                <button
                  type="button"
                  disabled={item.locked}
                  onClick={() => redeem(item)}
                  className={`${item.locked ? btnOutline : btnPrimary} mt-3 disabled:cursor-not-allowed`}
                >
                  {item.locked ? "Bloqueado · nível 20" : "Resgatar"}
                </button>
              </Card>
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-5">
          <section className="rounded-3xl bg-tl-tx p-6 text-tl-bg">
            <p className="text-xs opacity-70">Bônus diário</p>

            <h2 className="mb-4 mt-1.5 text-2xl font-semibold">Sequência de 12 dias</h2>

            <button
              type="button"
              onClick={() => redeem({ name: "Bônus diário" })}
              className="w-full cursor-pointer rounded-xl bg-tl-bg py-3 text-sm font-semibold text-tl-tx transition hover:opacity-90 active:scale-95"
            >
              Resgatar bônus de hoje
            </button>
          </section>

          <Card>
            <SectionTitle>Missões diárias</SectionTitle>

            {daily.map((d) => (
              <div key={d.text} className="flex items-center justify-between border-t border-tl-bd py-3 text-sm">
                <span>{d.text}</span>

                <Tag variant={d.done ? "filled" : "default"}>{d.done ? "Feito" : "Pendente"}</Tag>
              </div>
            ))}
          </Card>
        </aside>
      </div>
    </Page>
  );
}
