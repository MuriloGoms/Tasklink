import { Clipboard, ClipboardCheck, Gem, Trophy } from "lucide-react";
import { DashboardCard } from "../components/DashboardCard";
import { Header } from "../components/Header/Header";


export function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 min-h-screen bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612]" />
      <Header />

      <div className="relative z-10 p-8">
        <h2 className="text-[27px] font-bold">Bem vindo de volta, Chefe</h2>

        <p className="mt-1 text-[16px] text-slate-400">
          Complete missões, ganhe recompensas e evolua todos os dias.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 px-5">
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

        {/*Trocar esse card futuramente*/}
        <DashboardCard
          title="Recompensas Ganhas"
          value="R$ 2.430,50"
          detail="+R$ 340 essa semana"
          icon={Trophy}
          color="yellow"
        />
      </section>
    </div>
  );
}
