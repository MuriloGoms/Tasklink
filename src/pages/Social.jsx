import { toast } from "@/components/ui/toast";
import { Page } from "../components/layout/Page";
import { Card, SectionTitle, Tag } from "../components/ui/Surface";
import { useAuth } from "../context/AuthContext";

// TODO: trocar pelos dados da API
const friends = [
  { id: 1, name: "Ana Souza", level: 22, active: true, bonus: "+ R$ 5,00" },
  { id: 2, name: "Bruno Lima", level: 15, active: true, bonus: "+ R$ 5,00" },
  { id: 3, name: "Carla Mendes", level: 9, active: true, bonus: "+ R$ 5,00" },
  { id: 4, name: "Diego Rocha", level: 1, active: false, bonus: "—" },
  { id: 5, name: "Eduarda Alves", level: 4, active: false, bonus: "—" },
];

export function Social() {
  const { user } = useAuth();

  const slug = (user?.name ?? "convite").split(" ")[0].toLowerCase();
  const link = `tasklink.app/i/${slug}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);

      toast.add({ description: "Link copiado!", type: "success" });
    } catch {
      toast.add({ description: "Não foi possível copiar o link.", type: "error" });
    }
  }

  const activeCount = friends.filter((f) => f.active).length;

  return (
    <Page
      title="Amigos"
      subtitle="Convide amigos e ganhe bônus por cada um que completar missões."
    >
      <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-tl-tx p-7 text-tl-bg">
        <div>
          <p className="text-xs opacity-70">Ganhe R$ 5,00 por amigo ativo</p>

          <h2 className="mt-1.5 text-2xl font-semibold">Convide e ganhe juntos</h2>

          <p className="mt-1 text-sm opacity-70">
            Seu amigo recebe R$ 2,00 de bônus ao completar a primeira missão.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-xl border border-tl-bg/40 px-4 py-3 text-sm">{link}</span>

          <button
            type="button"
            onClick={copyLink}
            className="cursor-pointer rounded-xl bg-tl-bg px-5 py-3 text-sm font-semibold text-tl-tx transition hover:opacity-90 active:scale-95"
          >
            Copiar link
          </button>
        </div>
      </section>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <p className="text-xs text-tl-mu">Amigos convidados</p>
          <p className="mt-1.5 text-3xl font-bold">{friends.length}</p>
        </Card>

        <Card>
          <p className="text-xs text-tl-mu">Amigos ativos</p>
          <p className="mt-1.5 text-3xl font-bold">{activeCount}</p>
        </Card>

        <Card>
          <p className="text-xs text-tl-mu">Bônus ganho</p>
          <p className="mt-1.5 text-3xl font-bold">R$ {(activeCount * 5).toFixed(2).replace(".", ",")}</p>
        </Card>
      </div>

      <Card className="mt-5">
        <SectionTitle>Seus amigos</SectionTitle>

        <ul>
          {friends.map((friend) => (
            <li key={friend.id} className="grid grid-cols-[44px_minmax(0,1fr)_90px_90px] items-center gap-3 border-t border-tl-bd py-3 text-sm">
              <span className="flex size-10 items-center justify-center rounded-full border border-tl-bd text-sm font-semibold">
                {friend.name[0]}
              </span>

              <div className="min-w-0">
                <p className="truncate font-medium">{friend.name}</p>
                <p className="text-xs text-tl-mu">Nível {friend.level}</p>
              </div>

              <Tag variant={friend.active ? "filled" : "default"} className="justify-self-start">
                {friend.active ? "Ativo" : "Pendente"}
              </Tag>

              <p className="text-right font-semibold">{friend.bonus}</p>
            </li>
          ))}
        </ul>
      </Card>
    </Page>
  );
}
