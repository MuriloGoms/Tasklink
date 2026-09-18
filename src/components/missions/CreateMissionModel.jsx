import { X } from "lucide-react";
import { useState } from "react";
import { createTask } from "../../service/taskService";
import { Toast } from "../ui/MyToast";

export function CreateMissionModel({ onClose, showNotification}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [reward, setReward] = useState("");
  const [deadline, setDeadline] = useState("");
  const [notification, setNotification] = useState({
    message: "",
    type: "success",
    visible: false,
  });

  async function handleSubmit(event) {
  event.preventDefault();

  const taskData = { title, description, type, reward, deadline };

  try {
      await createTask(taskData);
      showNotification("Missão criada com sucesso!", "success");
      onClose()
  } 
  catch (error) {
    showNotification("Erro ao criar a missão", "error");
    console.error("Erro ao criar a missão: ", error);
  }
}
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 borde border-slate-800/80 bg-black/60">
      <div className="w-full max-w-lg rounded-xl bg-[#121828] p-6">
        <div className="flex items-center justify-between">
          <h2 className=" text-white text-xl font-semibold">Criar missão</h2>
          <button
            className="text-gray-400 hover:text-white hover:bg-red-500 border border-slate-800 rounded-md py-0.5 px-2 active:scale-95"
            onClick={onClose}
          >
            <X />
          </button>
        </div>

        <p className="text-[17px] text-slate-400 py-3">
          Preencha os dados para publicar uma nova missão
        </p>

        <form onSubmit={handleSubmit}>
          <label className="flex py-1 font-medium">Título</label>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="flex bg-[#0b0f1c] border border-slate-800/80 rounded-md p-3 w-full outline-none"
            placeholder="Ex: Seguir perfil no instagram"
          />

          <label className="flex py-1 pt-3 font-medium">Descrição</label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="flex bg-[#0b0f1c] border border-slate-800/80 rounded-md p-2 w-full h-32 resize-none outline-none"
            placeholder="Explique o que o usuário precisa fazer para concluir a missão"
          />

          <label className="flex py-1 pt-3 font-medium">Tipo</label>
          <div className="flex flex-wrap gap-3 py-2">
            <button
              value={type}
              onClick={() => setType("redes_sociais")}
              type="button"
              className={`px-3 py-1.5 rounded-full text-xs font-medium border active:scale-95 ${
                type === "redes_sociais"
                  ? "text-pink-200 bg-pink-500 border-pink-400"
                  : "text-pink-400 bg-pink-500/10 border-[#3a3050] hover:bg-pink-500 hover:text-pink-200"
              }`}
            >
              Redes Sociais
            </button>

            <button
              value={type}
              onClick={() => setType("videos")}
              type="button"
              className={`px-3 py-1.5 rounded-full text-xs font-medium border active:scale-95 ${
                type === "videos"
                  ? "text-red-200 bg-red-500 border-red-400"
                  : "text-red-400 bg-red-500/10 border-[#4a2530] hover:bg-red-500 hover:text-red-200"
              }`}
            >
              Vídeos
            </button>

            <button
              value={type}
              onClick={() => setType("pesquisa")}
              type="button"
              className={`px-3 py-1.5 rounded-full text-xs font-medium border active:scale-95 ${
                type === "pesquisa"
                  ? "text-blue-200 bg-blue-500 border-blue-400"
                  : "text-blue-400 bg-blue-500/10 border-[#203a55] hover:bg-blue-500 hover:text-blue-200"
              }`}
            >
              Pesquisas
            </button>

            <button
              value={type}
              onClick={() => setType("apps")}
              type="button"
              className={`px-3 py-1.5 rounded-full text-xs font-medium border active:scale-95 ${
                type === "apps"
                  ? "text-green-200 bg-green-600 border-green-400"
                  : "text-green-400 bg-green-500/10 border-[#204030] hover:bg-green-600 hover:text-green-200"
              }`}
            >
              Apps
            </button>
          </div>

          <div className="flex gap-3 border-b pb-6 border-slate-800">
            <div className="flex-1">
              <label className="flex py-1 pt-3 font-medium">Recompensa</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6f7890] text-sm">
                  R$
                </span>

                <input
                  value={reward}
                  onChange={(event) => setReward(event.target.value)}
                  type="number"
                  step="0.01"
                  min="0"
                  className="w-full bg-[#0b0f1c] border border-slate-800/80 rounded-md p-3 pl-9 pr-3 resize-none outline-none"
                  placeholder="0,00"
                />
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-2 pt-3">
                Data Limite
              </label>

              <input
                value={deadline}
                onChange={(event) => setDeadline(event.target.value)}
                type="date"
                className="w-full bg-[#0b0f1c] border border-slate-800/80 rounded-md p-3 resize-none outline-none scheme:dark"
              />
            </div>
          </div>

          <div className="flex gap-4 justify-end pt-5">
            <button
              onClick={onClose}
              type="button"
              className="border border-slate-800 rounded-md py-2 px-4 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer active:scale-95"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-blue-700 rounded-md py-2 px-4 text-sm font-semibold text-white hover:bg-blue-600 cursor-pointer active:scale-95"
            >
              Criar Missão
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
