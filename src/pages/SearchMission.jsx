import { useEffect, useState } from "react";
import { CircleCheck, Clock3, Search, Star } from "lucide-react";
import { Page } from "../components/layout/Page";
import { MissionCard } from "../components/missions/MissionCard";
import { MissionTips } from "../components/missions/MissionTips";
import { missionCategories } from "../components/missions/missionTypes";
import { Card, Chip, inputClass } from "../components/ui/Surface";
import * as TaskService from "../service/taskService.js";

const tips = [
  {
    icon: Clock3,
    title: "Fique atento aos prazos",
    description:
      "Complete as missões dentro do prazo para garantir sua recompensa.",
  },
  {
    icon: CircleCheck,
    title: "Leia as instruções",
    description:
      "Leia atentamente os requisitos de cada missão para cumprir corretamente.",
  },
  {
    icon: Star,
    title: "Seja consistente",
    description: "Complete missões regularmente e aumente seus ganhos!",
  },
];

export default function SearchMission() {
  const [category, setCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await TaskService.getAvaliableTasks();

        setTasks(response.rows ?? []);
      } catch (error) {
        console.log("Erro ao carregar as Tasks: ", error);
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  const filteredMissions = tasks.filter((task) => {
    const matchesCategory = !category || task.mission_type === category;

    const matchesSearch = task.mission_title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function removeTaskFromArray(taskId) {
    setTasks((previous) => previous.filter((task) => task.mission_id !== taskId));
  }

  return (
    <Page
      title="Explorar Missões"
      subtitle="Descubra novas missões e ganhe recompensas incríveis."
      actions={
        <div className="relative hidden w-72 sm:block">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar missões..."
            aria-label="Buscar missões"
            className={`${inputClass} pr-10`}
          />

          <Search
            size={17}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-tl-mu"
          />
        </div>
      }
    >
      <div className="flex flex-wrap gap-2.5">
        {missionCategories.map((item) => (
          <Chip
            key={item.label}
            active={category === item.value}
            onClick={() => setCategory(item.value)}
          >
            {item.label}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-3">
          {loading && (
            <p className="py-10 text-center text-sm text-tl-mu">
              Carregando missões...
            </p>
          )}

          {!loading &&
            filteredMissions.map((task) => (
              <MissionCard
                key={task.mission_id}
                taskId={task.mission_id}
                title={task.mission_title}
                description={task.mission_description}
                reward={task.mission_reward}
                type={task.mission_type}
                deadline={task.mission_deadline}
                onAcceptedMission={removeTaskFromArray}
              />
            ))}

          {!loading && filteredMissions.length === 0 && (
            <div className="flex min-h-40 items-center justify-center rounded-2xl border border-tl-bd bg-tl-sf">
              <p className="text-sm text-tl-mu">Nenhuma missão encontrada.</p>
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-5">
          <MissionTips title="Dicas" tips={tips} />

          <section className="rounded-2xl bg-tl-tx p-5 text-tl-bg">
            <p className="text-xs opacity-70">Disponíveis agora</p>

            <p className="my-1.5 text-4xl font-bold">{tasks.length}</p>

            <p className="text-xs opacity-70">missões abertas para você</p>
          </section>
        </aside>
      </div>
    </Page>
  );
}
