import { useEffect, useState } from "react";

import {
  Search,
  ClipboardList,
  Smartphone,
  Users,
  Trophy,
  ChevronDown,
  Clock3,
  CircleCheck,
  Star,
} from "lucide-react";

import { MissionCard } from "../components/missions/MissionCard";
import { MissionProgress } from "../components/missions/MissionProgress";
import { MissionTips } from "../components/missions/MissionTips";
import * as TaskService from "../service/taskService.js";
import { Toast } from "../components/ui/Toast.jsx";

import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/layout/Header";

export default function SearchMission() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState({
    message: "",
    type: "success",
    visible: false,
  });

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await TaskService.getAvaliableTasks();

        console.log(response.rows);
        setTasks(response.rows);
        
      } catch (error) {
        console.log("Erro ao carregar as missões: ", error);
        showNotification("Parece que acabaram as tasks :(", "error");
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, []);

  const categories = [
    "Todas",
    "Redes Sociais",
    "Vídeos",
    "Pesquisas",
    "Apps",
    "Indique e Ganhe",
    "Especiais",
  ];

  const tips = [
    {
      icon: Clock3,
      iconColor: "text-blue-500",
      background: "bg-blue-500/10",
      title: "Fique atento aos prazos",
      description:
        "Complete as missões dentro do prazo para garantir sua recompensa.",
    },

    {
      icon: CircleCheck,
      iconColor: "text-green-500",
      background: "bg-green-500/10",
      title: "Leia as instruções",
      description:
        "Leia atentamente os requisitos de cada missão para cumprir corretamente.",
    },

    {
      icon: Star,
      iconColor: "text-yellow-400",
      background: "bg-yellow-500/10",
      title: "Seja consistente",
      description: "Complete missões regularmente e aumente seus ganhos!",
    },
  ];

  // Filtro de pesquisas
  const filteredMissions = tasks.filter((task) => {
    const matchesCategory =
      selectedCategory === "Todas" || task.mission_type === selectedCategory;

    const matchesSearch = task.mission_title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function removeTaskFromArray(taskId){
    setTasks((previousTask) => 
      previousTask.filter(
        (task) => task.mission_id !== taskId
      )
    );
  }

  function showNotification(message, type = "success") {
    setNotification({
      message,
      type,
      visible: true,
    });

    setTimeout(() => {
      setNotification((previous) => ({
        ...previous,
        visible: false,
      }));
    }, 3000);
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612] text-white">
      <Toast
        className=""
        message={notification.message}
        type={notification.type}
        visible={notification.visible}
        onClose={() =>
          setNotification((previous) => ({
            ...previous,
            visible: false,
          }))
        }
      />
      <Header />

      <Sidebar />

      <main className="min-h-screen px-8 py-7">
        <div className="grid grid-cols-[minmax(0,2.1fr)_minmax(320px,1fr)] gap-8">
          <section>
            <div>
              <h1 className="text-[27px] font-bold text-white">
                Explorar Missões
              </h1>

              <p className="mt-1 text-[15px] text-slate-400">
                Descubra novas missões e ganhe recompensas incríveis. Complete
                atividades e evolua seu perfil!
              </p>
            </div>

            {/* Categorias */}
            <div className="mt-7 flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg border px-4 py-2 text-sm transition-all duration-300 active:scale-95 ${
                    selectedCategory === category
                      ? `border-blue-600 bg-blue-600 text-white`
                      : `border-slate-800 bg-transparent text-slate-400 hover:border-slate-700 hover:bg-slate-800/40 hover:text-white`
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Missões */}
            <div className="mt-5 flex flex-col gap-3">
              {tasks.map((task) => (
                <MissionCard
                  key={task.mission_id}
                  taskId={task.mission_id}
                  title={task.mission_title}
                  description={task.mission_description}
                  reward={task.mission_reward}
                  type={task.mission_type}
                  deadline={task.mission_deadline}
                  onAcceptedMission={removeTaskFromArray}
                  showNotification={showNotification}
                />
              ))}

              {filteredMissions.length === 0 && (
                <div className="flex min-h-40 items-center justify-center rounded-xl border border-slate-800 bg-[#07162b]">
                  <p className="text-slate-400">Nenhuma missão encontrada.</p>
                </div>
              )}
            </div>

            {/* Carregar mais */}
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#07162b] py-3 text-sm text-slate-300 transition hover:bg-slate-800/50">
              Carregar mais missões
              <ChevronDown size={17} />
            </button>
          </section>

          <section className="flex flex-col gap-5 mt-21.75">
            {/* Busca */}
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar missões..."
                className="w-full rounded-xl border border-slate-800 bg-transparent py-3 pl-4 pr-11 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500"
              />

              <Search
                size={19}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <MissionTips title={"Dicas"} tips={tips} />
          </section>
        </div>
      </main>
    </div>
  );
}
