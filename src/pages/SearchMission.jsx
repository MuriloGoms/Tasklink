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

import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/layout/Header";

export default function SearchMission() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [loading, setLoadingla] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadTasks() {
      try {
        await TaskService.getAvaliableTasks();

        setTasks(tasks);
      } catch (error) {
        console.error("Erro ao carregar as missões: ", error);
        setError("Nao foi possível carregar a missão.");
      } finally {
        setLoadingla(false);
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

  //Provisório, futuramente puxar dados da API
  /*const missions = [
    {
      id: 1,
      icon: Users,
      title: "Seguir perfil no Instagram",
      description: "Siga o perfil @startup.br no Instagram",
      type: "Redes Sociais",
      reward: "R$ 3,50",
      progress: 80,
      deadline: "10/08/2026",
      iconColor: "text-pink-500",
      iconBackground: "bg-pink-500/10",
      typeColor: "text-pink-400 bg-pink-500/10",
    },

    {
      id: 2,
      icon: Users,
      title: "Assistir vídeo no YouTube",
      description: "Assista ao vídeo completo e comente",
      type: "Vídeos",
      reward: "R$ 2,80",
      progress: 50,
      deadline: "11/08/2026",
      iconColor: "text-red-500",
      iconBackground: "bg-red-500/10",
      typeColor: "text-red-400 bg-red-500/10",
    },

    {
      id: 3,
      icon: ClipboardList,
      title: "Responder pesquisa",
      description: "Pesquisa sobre comportamento do consumidor",
      type: "Pesquisas",
      reward: "R$ 5,00",
      progress: 20,
      deadline: "30/07/2026",
      deadlineExpired: true,
      iconColor: "text-blue-500",
      iconBackground: "bg-blue-500/10",
      typeColor: "text-blue-400 bg-blue-500/10",
    },

    {
      id: 4,
      icon: Smartphone,
      title: "Baixar e testar aplicativo",
      description: "Baixe o app, abra e use por 3 minutos",
      type: "Apps",
      reward: "R$ 4,20",
      progress: 35,
      deadline: "15/08/2026",
      iconColor: "text-green-500",
      iconBackground: "bg-green-500/10",
      typeColor: "text-green-400 bg-green-500/10",
    },

    {
      id: 5,
      icon: Users,
      title: "Indique um amigo",
      description: "Convide um amigo para se cadastrar",
      type: "Indique e Ganhe",
      reward: "R$ 6,00",
      progress: 0,
      deadline: "22/08/2026",
      iconColor: "text-yellow-400",
      iconBackground: "bg-yellow-500/10",
      typeColor: "text-yellow-400 bg-yellow-500/10",
    },

    {
      id: 6,
      icon: Trophy,
      title: "Missão bônus especial",
      description: "Complete 5 missões esta semana",
      type: "Especiais",
      reward: "R$ 10,00",
      progress: 60,
      deadline: "17/08/2026",
      iconColor: "text-purple-500",
      iconBackground: "bg-purple-500/10",
      typeColor: "text-purple-400 bg-purple-500/10",
    },
  ]; */

  console.log(tasks);
  // Filtro de pesquisas
  const filteredMissions = tasks.filter((task) => {
    const matchesCategory =
      selectedCategory === "Todas" || task.mission_type === selectedCategory;

    const matchesSearch = task.mission_title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612] text-white">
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
                      : `border-slate-800 bg-transparent text-slate-40 hover:border-slate-700 hover:bg-slate-800/40 hover:text-white`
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
