import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/layout/Header";
import { useState, useEffect } from "react";

import { MissionCard } from "../components/missions/MissionCard";
import { MissionProgress } from "../components/missions/MissionProgress";
import { MissionTips } from "../components/missions/MissionTips";
import { CreateMissionModel } from "../components/missions/CreateMissionModel";
import * as TaskService from "../service/taskService.js";
import { Toast } from "../components/ui/MyToast";
import { toast } from "@/components/ui/toast";

import {
  Search,
  ClipboardList,
  Smartphone,
  Users,
  Trophy,
  ChevronDown,
  Gift,
  CalendarDays,
  ChartLine,
} from "lucide-react";


export function MyMission() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const [createMissionModel, setCreateMissionModel] = useState(false);
  const [notification, setNotification] = useState({
    message: "",
    type: "success",
    visible: false,
  });

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await TaskService.getMyTasks();

        setTasks(response.rows);
        
      } catch (error) {
        console.log("Erro ao carregar as Tasks: ", error);
        
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, []);

  const categories = [
    "Todas",
    "Em andamento",
    "Concluídas",
    "Pausadas",
    "Em análise",
    "Rascunhos",
  ];

  const tips = [
    {
      icon: Users,
      iconColor: "text-blue-500",
      background: "bg-blue-500/10",
      title: "Seja claro nas instruções",
      description:
        "Missões com instruções mais claras tem maior taxa de conclusão.",
    },

    {
      icon: Gift,
      iconColor: "text-green-500",
      background: "bg-green-500/10",
      title: "Ofereça recompensas justas",
      description: "Recompensas mais competitivas atraem mais participantes.",
    },

    {
      icon: CalendarDays,
      iconColor: "text-purple-400",
      background: "bg-purple-500/10",
      title: "Defina prazos realistas",
      description: "Prazos adequados aumentam o engajamento e a qualidade.",
    },
    {
      icon: ChartLine,
      iconColor: "text-yellow-400",
      background: "bg-yellow-500/10",
      title: "Acompanhe os resultados",
      description: "Monitore o desempenho e otimeze suas próximas missões.",
    },
  ];


  function showNotification() {
    toast.add({
      description: "Missão criada com sucesso.",
      type: "success"
    });
  }

  // Filtro de pesquisas
  const filteredMissions = tasks.filter((task) => {
    const matchesCategory =
      selectedCategory === "Todas" || task.mission_status === selectedCategory;

    const matchesSearch = task.mission_title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612] text-white">
      <Header />

      <Sidebar />

      <main className="min-h-screen px-8 py-7">
        <div className="grid grid-cols-[minmax(0,2.1fr)_minmax(320px,1fr)] gap-8">
          <section>
            <div>
              <div className="flex space justify-between">
                <h1 className="text-[27px] font-bold text-white">
                  Minhas Missões
                </h1>

                <button
                  className="bg-blue-600 px-5 py-2 text-sm font-medium text-white rounded-lg hover:bg-blue-500"
                  onClick={() => setCreateMissionModel(true)}
                >
                  + Criar missão
                </button>

                {createMissionModel && (
                  <CreateMissionModel
                    onClose={() => setCreateMissionModel(false)}
                    showNotification={showNotification}
                  />
                )}
                {useEffect(() => {
                  if (createMissionModel) {
                    document.body.style.overflow = "hidden";
                  } else {
                    document.body.style.overflow = "auto";
                  }

                  return () => {
                    document.body.style.overflow = "auto";
                  };
                }, [createMissionModel])}
              </div>

              <p className="mt-1 text-[15px] text-slate-400">
                Gerencie e acompanhe todas as missões ativas.
              </p>
            </div>

            {/* Categorias */}
            <div className="mt-7 flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg border px-4 py-2 text-sm transition-all duration-200 active:scale-95 ${
                    selectedCategory === category
                      ? `border-blue-600 bg-blue-600 text-white`
                      : `border-slate-800 bg-transparent text-slate-40 hover:border-slate-700 hover:bg-slate-800/40 hover:text-white`
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Missões */}
            <div className="mt-5 flex flex-col gap-3">
              {filteredMissions.map((task) => (
                <MissionCard
                  key={task.mission_id}
                  taskId={task.mission_id}
                  title={task.mission_title}
                  description={task.mission_description}
                  reward={task.mission_reward}
                  type={task.mission_type}
                  deadline={task.mission_deadline}
                  showAcceptButton={false}
                  dots={true}
                />
              ))}

              {filteredMissions.length === 0 && (
                <div className="flex min-h-40 items-center justify-center rounded-xl border border-slate-800 bg-[#07172b]">
                  <p className="text-slate-400">Nenhuma missão encontrada.</p>
                </div>
              )}
            </div>

            {/* Carregar mais */}
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#07172b] py-3 text-sm text-slate-300 transition hover:bg-slate-800/50">
              Carregar mais missões
              <ChevronDown size={17} />
            </button>
          </section>

          <aside className="flex flex-col gap-5 mt-38.25">
            <MissionProgress />

            <MissionTips title={"Dica para criadores"} tips={tips} />
          </aside>
        </div>
      </main>
    </div>
  );
}
