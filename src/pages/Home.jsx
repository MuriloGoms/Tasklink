import { Clipboard, ClipboardCheck, Gem, Trophy } from "lucide-react";
import { DashboardCard } from "../components/DashboardCard";
import { Header } from "../components/Header/Header";
import { PerformanceCard } from "../components/PerformanceCard";
import { ProfileCard } from "../components/ProfileCard";


export function Home() {
  return (
    <div className="relative min-h-screen bg-[#010612]">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612]" />
      <div className="relative z-10">
        <Header />

        <main className="px-5 pb-8">
          <section className="py-8">
            <h2 className="text-[27px] font-bold text-white">
              Bem-vindo de volta, Chefe
            </h2>

            <p className="mt-1 text-[16px] text-slate-400">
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

          <section className="mt-6 grid grid-cols-1 md:grid-cols-2">
            <PerformanceCard />
            <div className="flex flex-col px-5">
              <ProfileCard />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
