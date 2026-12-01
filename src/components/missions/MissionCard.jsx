import { useState } from "react";
import { toast } from "@/components/ui/toast";
import * as taskService from "../../service/taskService.js";
import { Tag, btnPrimary } from "../ui/Surface";
import { MissionIcon } from "./MissionIcon";
import { getMissionType } from "./missionTypes";
import { formatDateSafe, formatReais, isOverdue } from "../home/format";

// Card da tela Explorar Missões
export function MissionCard({
  taskId,
  title,
  description,
  type,
  reward,
  deadline,
  onAcceptedMission,
}) {
  const [loading, setLoading] = useState(false);

  const expired = deadline ? isOverdue(String(deadline).slice(0, 10)) : false;

  async function handleAcceptMission() {
    setLoading(true);

    try {
      await taskService.acceptTask(taskId);

      onAcceptedMission?.(taskId);

      toast.add({ description: "Missão aceita com sucesso!", type: "success" });
    } catch (error) {
      console.error("Erro ao aceitar a missão: ", error);

      toast.add({
        description: error.message || "Não foi possível aceitar a missão.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className="grid grid-cols-1 items-center gap-4 rounded-2xl border border-tl-bd bg-tl-sf p-4 transition hover:border-tl-mu/50 lg:grid-cols-[44px_minmax(0,1fr)_100px_110px_120px] lg:px-5">
      <MissionIcon type={type} />

      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold">{title}</h3>

        <p className="mt-0.5 truncate text-xs text-tl-mu">{description}</p>

        <Tag className="mt-2">{getMissionType(type).label}</Tag>
      </div>

      <div>
        <p className="text-sm font-semibold">{formatReais(reward)}</p>
        <span className="text-xs text-tl-mu">Recompensa</span>
      </div>

      <div>
        <p className={`text-sm font-semibold ${expired ? "underline" : ""}`}>
          {formatDateSafe(deadline)}
        </p>
        <span className="text-xs text-tl-mu">Entrega até</span>
      </div>

      <div className="lg:text-right">
        <button
          type="button"
          onClick={handleAcceptMission}
          disabled={loading}
          className={btnPrimary}
        >
          {loading ? "Aceitando..." : "Aceitar"}
        </button>
      </div>
    </article>
  );
}
