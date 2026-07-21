function DashboardCard({ title, value, detail }) {
  return (
    <article className="rounded-xl border border-white/5 bg-[#07162b]/80 p-5 shadow-xl shadow-black/10 backdrop-blur-sm">
      <p className="text-sm text-slate-300">{title}</p>
      <strong className="mt-2 block text-2xl">{value}</strong>
      <span className="block text-xs mt-5 text-slate-400">{detail}</span>
    </article>
  );
}

export function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none
          absolute inset-0 min-h-screen bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612]" />

      <div className="relative z-10 p-8">
        <h2 className="text-xl font-bold">Bem vindo de volta, Murilin</h2>

        <p className="mt-1 text-sm text-slate-400">
          Complete missões, ganhe recompensas e evolua todos os dias
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 px-5">
        <DashboardCard
          title="Atividades Concluídas"
          value="128"
          detail="+12 essa semana"
        />

        <DashboardCard
          title="Atividades em Andamento"
          value="7"
          detail="2 próximas do prazo"
        />

        <DashboardCard
          title="Recompensas Ganhas"
          value="R$ 2.430,50"
          detail="+R$ 340 essa semana"
        />

        <DashboardCard
          title="Nível Atual"
          value="Nível 18"
          detail="Faltam 320 XP para o nível 19"
        />
      </section>
    </div>
  );
}
