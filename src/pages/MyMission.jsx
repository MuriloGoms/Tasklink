import { useEffect, useState } from "react";
import { CalendarDays, ChartLine, Gift, Users } from "lucide-react";
import { Page } from "../components/layout/Page";
import { MyMissionCard } from "../components/missions/MyMissionCard";
import { MissionProgress } from "../components/missions/MissionProgress";
import { MissionTips } from "../components/missions/MissionTips";
import { CreateMissionModel } from "../components/missions/CreateMissionModel";
import { statusFilters } from "../components/missions/missionTypes";
import { Chip, btnPrimary } from "../components/ui/Surface";
import { DeliverMissionModal } from "../components/missions/DeliverMissionModal";
import { ReviewMissions } from "../components/missions/ReviewMissions";
import { MissionDetailsModal } from "../components/missions/MissionDetailsModal";
import * as TaskService from "../service/taskService.js";

const tips = [
  {
    icon: Users,
    title: "Seja claro nas instruções",
    description:
      "Missões com instruções mais claras têm maior taxa de conclusão.",
  },
  {
    icon: Gift,
    title: "Ofereça recompensas justas",
    description: "Recompensas mais competitivas atraem mais participantes.",
  },
  {
    icon: CalendarDays,
    title: "Defina prazos realistas",
    description: "Prazos adequados aumentam o engajamento e a qualidade.",
  },
  {
    icon: ChartLine,
    title: "Acompanhe os resultados",
    description: "Monitore o desempenho e otimize suas próximas missões.",
  },
];

export function MyMission() {
  const [status, setStatus] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  const [delivering, setDelivering] = useState(null);

  const [selected, setSelected] = useState(null);

  async function loadTasks() {
    try {
      const response = await TaskService.getMyTasks();

      setTasks(response.rows ?? []);
    } catch (error) {
      console.log("Erro ao carregar as Tasks: ", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const needsReview = (task) =>
    task.role === "creator" && task.mission_status === "IN_REVIEW";

  const toReview = tasks.filter(needsReview);

  // As que esperam análise ficam só na área própria
  const filteredMissions = tasks.filter(
    (task) => !needsReview(task) && (!status || task.mission_status === status),
  );

  const count = (value) =>
    tasks.filter((task) => task.mission_status === value).length;

  return (
    <Page
      title="Minhas Missões"
      subtitle="Gerencie e acompanhe todas as missões ativas."
      actions={
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className={btnPrimary}
        >
          + Criar missão
        </button>
      }
    >
      <div className="flex flex-wrap gap-2.5">
        {statusFilters.map((item) => (
          <Chip
            key={item.label}
            active={status === item.value}
            onClick={() => setStatus(item.value)}
          >
            {item.label}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-3">
          <ReviewMissions missions={toReview} onReviewed={loadTasks} />

          {loading && (
            <p className="py-10 text-center text-sm text-tl-mu">
              Carregando missões...
            </p>
          )}

          {!loading &&
            filteredMissions.map((task) => (
              <MyMissionCard
                key={task.mission_id}
                title={task.mission_title}
                description={task.mission_description}
                reward={task.mission_reward}
                type={task.mission_type}
                deadline={task.mission_deadline}
                status={task.mission_status}
                progress={task.progress}
                reviewMessage={task.role === "participant" ? task.review_message : null}
                onOpen={() => setSelected(task)}
              />
            ))}

          {!loading && filteredMissions.length === 0 && (
            <div className="flex min-h-40 items-center justify-center rounded-2xl border border-tl-bd bg-tl-sf">
              <p className="text-sm text-tl-mu">Nenhuma missão encontrada.</p>
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-5">
          <MissionProgress
            total={tasks.length}
            inProgress={count("IN_PROGRESS")}
            done={count("COMPLETED")}
            review={count("IN_REVIEW")}
          />

          <MissionTips title="Dicas para criadores" tips={tips} />
        </aside>
      </div>

      {selected && (
        <MissionDetailsModal
          mission={selected}
          onClose={() => setSelected(null)}
          onDeliver={() => {
            setDelivering(selected);
            setSelected(null);
          }}
          onAbandoned={loadTasks}
        />
      )}

      {delivering && (
        <DeliverMissionModal
          mission={delivering}
          onClose={() => setDelivering(null)}
          onDelivered={loadTasks}
        />
      )}

      {showCreate && (
        <CreateMissionModel
          onClose={() => setShowCreate(false)}
          onCreated={loadTasks}
        />
      )}
    </Page>
  );
}
