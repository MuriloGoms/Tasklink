import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { UserMenu } from "../components/dashboard/UserMenu";
import { FeaturedMission } from "../components/home/FeaturedMission";
import { InProgressMissions } from "../components/home/InProgressMissions";
import { WeekStreak } from "../components/home/WeekStreak";
import { BalanceCardHome } from "../components/home/BalanceCardHome";
import { LevelCard } from "../components/home/LevelCard";
import { RecentCompleted } from "../components/home/RecentCompleted";

// Datas relativas a hoje, para o mock não ficar sempre "atrasado"
function daysFromNow(days) {
  const date = new Date();

  date.setDate(date.getDate() + days);

  return date.toLocaleDateString("sv-SE"); // AAAA-MM-DD
}

// TODO: trocar pelos dados da API
const mockActivities = [
  {
    id: 1,
    title: "Seguir perfil no Instagram",
    description:
      "Siga o perfil indicado, curta as 3 últimas publicações e envie o comprovante.",
    rewardInCents: 350,
    progress: 80,
    deadline: daysFromNow(3),
  },
  {
    id: 2,
    title: "Assistir vídeo no YouTube",
    description: "Assista ao vídeo completo e comente.",
    rewardInCents: 280,
    progress: 50,
    deadline: daysFromNow(4),
  },
  {
    id: 3,
    title: "Responder pesquisa",
    description: "Pesquisa sobre comportamento do consumidor.",
    rewardInCents: 500,
    progress: 20,
    deadline: daysFromNow(-2),
  },
  {
    id: 4,
    title: "Avaliar aplicativo",
    description: "Avalie o app com 5 estrelas na loja.",
    rewardInCents: 400,
    progress: 0,
    deadline: daysFromNow(6),
  },
];

const mockCompleted = [
  { id: 1, title: "Curtir vídeo no TikTok", rewardInCents: 250 },
  { id: 2, title: "Compartilhar post no X", rewardInCents: 300 },
  { id: 3, title: "Avaliar aplicativo", rewardInCents: 400 },
];

export function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const firstName = user?.name?.split(" ")[0];

  // Missão em destaque: a que está mais perto de ser concluída
  const featured = [...mockActivities].sort(
    (a, b) => b.progress - a.progress,
  )[0];

  // As demais ficam na lista "Em andamento"
  const others = mockActivities.filter(
    (activity) => activity.id !== featured.id,
  );

  return (
    <div className="min-h-screen bg-tl-bg px-6 py-8 text-tl-tx lg:px-10">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">
            Olá{firstName ? `, ${firstName}` : ""}
          </h1>

          <p className="mt-1.5 text-sm text-tl-mu">
            Complete missões, ganhe recompensas e evolua todos os dias.
          </p>
        </div>

        <UserMenu />
      </header>

      <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-6">
          <FeaturedMission
            mission={featured}
            onContinue={() => navigate("/my-mission")}
          />

          <InProgressMissions
            activities={others}
            onViewAll={() => navigate("/my-mission")}
          />

          <WeekStreak
            activeDays={[true, true, true, true, true, false, false]}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <BalanceCardHome
            balanceInCents={154367}
            totalEarnedInCents={243050}
            weekEarnedInCents={34000}
            onWithdraw={() => navigate("/Wallet")}
          />

          <LevelCard level={18} currentXp={1680} maxXp={2000} />

          <RecentCompleted
            activities={mockCompleted}
            onViewAll={() => navigate("/Historic")}
          />
        </div>
      </div>
    </div>
  );
}
