import { Page } from "../components/layout/Page";
import { Card, ProgressBar, SectionTitle, Tag, btnPrimary } from "../components/ui/Surface";
import { useAuth } from "../context/AuthContext";

// TODO: trocar pelos dados da API
const stats = [
  { label: "Missões concluídas", value: "128" },
  { label: "Taxa de aprovação", value: "98%" },
  { label: "Sequência atual", value: "12 dias" },
  { label: "Ganhos totais", value: "R$ 2.480" },
];

const achievements = [
  { name: "Primeira missão", done: true },
  { name: "10 missões", done: true },
  { name: "Sequência de 7 dias", done: true },
  { name: "Primeiro saque", done: true },
  { name: "100 missões", done: false },
  { name: "Top 10 do ranking", done: false },
  { name: "10 amigos", done: false },
  { name: "Nível 25", done: false },
];

const recent = [
  { text: "Seguir perfil no Instagram", when: "Hoje", value: "+ R$ 3,50" },
  { text: "Bônus de amigos", when: "Ontem", value: "+ R$ 5,00" },
  { text: "Avaliar aplicativo", when: "25/11", value: "+ R$ 4,00" },
];

export function Profile() {
  const { user } = useAuth();

  const account = [
    ["Nome", user?.name ?? "—"],
    ["E-mail", user?.email ?? "—"],
    ["Chave PIX", "CPF · ***.123.456-**"],
    ["Senha", "Alterar"],
  ];

  return (
    <Page
      title="Meu perfil"
      subtitle="Seus dados, conquistas e estatísticas."
      actions={<button type="button" className={btnPrimary}>Editar perfil</button>}
    >
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <div className="flex flex-col gap-5">
          <Card className="p-7 text-center">
            <div className="mx-auto mb-3.5 flex size-24 items-center justify-center rounded-full bg-tl-tx text-4xl font-semibold text-tl-bg">
              {user?.name?.[0]?.toUpperCase() ?? "?"}
            </div>

            <h2 className="text-xl font-semibold">{user?.name}</h2>

            <p className="mb-3.5 mt-1 text-xs text-tl-mu">São Paulo, SP</p>

            <Tag variant="filled">Nível 18</Tag>

            <div className="mb-2 mt-5 flex justify-between text-xs">
              <span>1.680 / 2.000 XP</span>
              <span className="text-tl-mu">Faltam 320</span>
            </div>

            <ProgressBar value={84} label="Progresso de XP" />
          </Card>

          <Card>
            <SectionTitle>Dados da conta</SectionTitle>

            {account.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-t border-tl-bd py-3 text-sm">
                <span className="text-tl-mu">{label}</span>
                <span className="truncate">{value}</span>
              </div>
            ))}
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label}>
                <p className="text-xs text-tl-mu">{s.label}</p>
                <p className="mt-1.5 text-2xl font-bold">{s.value}</p>
              </Card>
            ))}
          </div>

          <Card>
            <SectionTitle>Conquistas</SectionTitle>

            <div className="grid grid-cols-2 gap-5 py-2 sm:grid-cols-4">
              {achievements.map((a) => (
                <div key={a.name} className="text-center">
                  <div
                    className={`mx-auto mb-2 flex size-16 items-center justify-center rounded-2xl border text-xl ${
                      a.done ? "border-tl-tx bg-tl-tx text-tl-bg" : "border-tl-bd text-tl-mu"
                    }`}
                  >
                    {a.done ? "★" : "—"}
                  </div>

                  <p className="text-xs text-tl-mu">{a.name}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionTitle>Atividade recente</SectionTitle>

            {recent.map((r) => (
              <div key={r.text} className="grid grid-cols-[minmax(0,1fr)_80px_100px] gap-3 border-t border-tl-bd py-3 text-sm">
                <span className="truncate">{r.text}</span>
                <span className="text-xs text-tl-mu">{r.when}</span>
                <b className="text-right">{r.value}</b>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </Page>
  );
}
