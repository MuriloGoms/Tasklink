import { Clock, EllipsisIcon, User, Smartphone, ClipboardList, Trophy } from "lucide-react";
import * as taskService from "../../service/taskService.js"
import { showNotification } from "../ui/Toast.jsx";

const missionTypes = {
  apps: {
    icon: Smartphone,
    iconColor: "text-green-500",
    iconBackground: "bg-green-500/10",
    typeColor: "text-green-400",
    typeBackground: "bg-green-500/10",
  },

  pesquisa: {
    icon: ClipboardList,
    iconColor: "text-purple-500",
    iconBackground: "bg-purple-500/10",
    typeColor: "text-purple-400",
    typeBackground: "bg-purple-500/10",
  },

  redes_sociais: {
    icon: User,
    iconColor: "text-blue-500",
    iconBackground: "bg-blue-500/10",
    typeColor: "text-blue-400",
    typeBackground: "bg-blue-500/10",
  },

  especiais: {
    icon: Trophy,
    iconColor: "text-yellow-500",
    iconBackground: "bg-yellow-500/10",
    typeColor: "text-yellow-400",
    typeBackground: "bg-yellow-500/10",
  },
};

export function MissionCard({
  title,
  description,
  type,
  reward,
  deadline,
  deadlineExpired = false,
  showAcceptButton = true,
  dots = false,
  taskId,
  onAcceptedMission,
  showNotification,
}) {
  const config = missionTypes[type] || missionTypes["apps"];
  const Icon = config.icon;

  async function handleAcceptMission(taskId){
    console.log("ID da missão que será aceita:", taskId)
    try{
      const response = await taskService.acceptTask(taskId);

      onAcceptedMission(taskId);
      console.log("Missão aceita com sucesso!: ", response );
      showNotification("Missão aceita com sucesso!", "success");
    }
    catch(error){
      console.error("Erro ao aceitar a missão: ", error);
    }
  }
  return (
    <div className="grid grid-cols-[1.8fr_0.8fr_0.9fr_0.9fr] items-center gap-5 rounded-xl border border-slate-800 bg-[#07172b] px-5 py-4 transition-all duration-300 hover:border-slate-700 hover:bg-slate-800/20">
      {/* Informações da missão */}
      <div className="flex items-center gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${config.iconBackground} `}>
          <Icon size={30} className={config.iconColor} />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-white">{title}</h3>

          <p className="text-sm text-slate-400">{description}</p>

          <div>
            <span
              className={`inline-flex rounded-md px-2 py-1 text-xs ${config.typeColor} ${config.typeBackground}`}
            >
              {type}
            </span>
          </div>
        </div>
      </div>

      {/* Recompensa */}
      <div>
        <p className="text-lg font-semibold text-white">R$ {reward}</p>

        <span className="text-xs text-slate-500">Recompensa</span>
      </div>

      {/* Progresso */}
      <div className="flex flex-col gap-2">
        {/*<span className="text-sm font-medium text-white">{progress}%</span>*/ }

        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-500"
            style={{
              width: `${50}%`,
            }}
          />
        </div>
      </div>

      {/* Prazo + botão */}
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <Clock size={13} />
              <span>Entrega até</span>
            </div>

            <span
              className={`text-sm font-medium ${
                deadlineExpired ? "text-red-400" : "text-white"
              }`}
            >
              {deadline}
            </span>
          </div>

          {dots && (
            <button 
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-400/10 hover:text-white">
              <EllipsisIcon size={20} />
            </button>
          )}
        </div>

        {showAcceptButton && (
          <button 
          onClick={() => handleAcceptMission(taskId)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-500 active:scale-95">
            Aceitar Missão
          </button>
        )}
      </div>
    </div>
  );
}
