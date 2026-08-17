import { Clipboard, ClipboardCheck, Gem, Trophy } from "lucide-react";
import { DashboardCard } from "../components/dashboard/DashboardCard";
import { PerformanceCard } from "../components/dashboard/PerformanceCard";
import { ActivitiesInProgress } from "../components/activities/ActivitiesInProgress";
import { ActivitiesCompleted } from "../components/activities/ActivitiesCompleted";
import { Header } from "../components/layout/Header";
import { ProfileCard } from "../components/dashboard/ProfileCard";
import { useAuth } from "../context/AuthContext";


const mockActivities = [
  {
    id: 1,
    title: "Seguir perfil no Instagram",
    description: "Siga o perfil @murilin.chefe no Instagram",
    type: "instagram",
    rewardInCents: 350,
    progress: 80,
    deadline: "2026-08-10",
  },
  {
    id: 2,
    title: "Assistir vídeo no YouTube",
    description: "Assista ao vídeo completo e comente",
    type: "youtube",
    rewardInCents: 280,
    progress: 50,
    deadline: "2026-08-11",
  },
  {
    id: 3,
    title: "Responder pesquisa",
    description: "Pesquisa sobre comportamento do consumidor",
    type: "survey",
    rewardInCents: 500,
    progress: 20,
    deadline: "2026-07-30",
  },
];

const completedAcitivity = [
  {
    id: 1,
    title: "Curtir vídeo no Tiktok",
    description: "Curta o vídeo e deixe um comentário",
    type: "tiktok",
    rewardInCents: 250,
    state: "Concluido",
    endDate: "2026-05-10",
  },
  {
    id: 2,
    title: "Compartilhar post no X (Twitter)",
    description: "Compartilhe o post na sua conta",
    type: "twitter",
    rewardInCents: 300,
    state: "Concluido",
    endDate: "2026-03-20",
  },
  {
    id: 3,
    title: "Avaliar aplicativo",
    description: "Avalie o app com 5 estrelas na loja",
    type: "rate",
    rewardInCents: 400,
    state: "Concluido",
    endDate: "2026-02-08",
  },
  {
    id: 4,
    title: "Assistir vídeo no Youtube",
    description: "Assita o vídeo completo",
    type: "youtube",
    rewardInCents: 280,
    state: "Concluido",
    endDate: "2026-07-05",
  }
]

export function Home() {
  const { user } = useAuth();
  function handleViewAllActivities() {
    console.log("Abrir páginas com todas as atividades");
  }
  return (
    <div className="relative min-h-screen bg-[#010612]">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612]" />
      <div className="relative z-10">
        <Header />

        <main className="px-8 pb-8">
          <section className="py-8">
            <h2 className="text-[27px] font-bold text-white">
              Bem-vindo de volta, {user?.name}
            </h2>

            <p className="mt-1 text-[15px] text-slate-400">
              Complete missões, ganhe recompensas e evolua todos os dias.
            </p>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <DashboardCard
              title="Atividades Concluídas"
              value="128"
              detail="+12 essa semana"
              icon={Clipboard}
              color="blue"
            />

            <DashboardCard
              title="Atividades Concluídas"
              value="128"
              detail="+12 essa semana"
              icon={ClipboardCheck}
              color="green"
            />

            <DashboardCard
              title="Atividades em Andamento"
              value="7"
              detail="2 próximas do prazo"
              icon={Gem}
              color="purple"
            />

            <DashboardCard
              title="Recompensas Ganhas"
              value="R$ 2.430,50"
              detail="+R$ 340 essa semana"
              icon={Trophy}
              color="yellow"
            />
          </section>

          <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="min-w-0">
              <PerformanceCard />
            </div>

            <div className="min-w-0">
              <ProfileCard />
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 xl:col-span-2 xl:grid-cols-2">
              <ActivitiesInProgress
                activities={mockActivities}
                onViewAll={handleViewAllActivities}
              />
              <ActivitiesCompleted 
              activities={completedAcitivity} 
              onViewAll={handleViewAllActivities}/>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
