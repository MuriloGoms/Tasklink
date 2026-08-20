import { X } from "lucide-react";

export function CreateMissionModel({ onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 borde border-slate-800/80 bg-black/60">
      <div className="w-full max-w-lg rounded-xl bg-[#121828] p-6">
        <div className="flex items-center justify-between">
          <h2 className=" text-white text-xl font-semibold">Criar missão</h2>
          <button className="text-gray-400 hover:text-white" onClick={onClose}>
            <X />
          </button>
        </div>

        <p className="text-[17px] text-slate-400 py-3">
          Preencha os dados para publicar uma nova missão
        </p>
        <form action="">
          <label className="flex py-1 font-medium">Título</label>
          <input
            className="flex bg-[#0b0f1c] border border-slate-800/80 rounded-md p-3 w-full outline-none"
            placeholder="Ex: Seguir perfil no instagram"
          />

          <label className="flex py-1 pt-3 font-medium">Descrição</label>
          <textarea
            className="flex bg-[#0b0f1c] border border-slate-800/80 rounded-md p-2 w-full h-32 resize-none outline-none"
            placeholder="Explique o que o usuário precisa fazer para concluir a missão"
          />

          <label className="flex py-1 pt-3 font-medium">Tipo</label>
          <div className="flex flex-wrap gap-3 py-2">
            <button
              type="button"
              className="px-3 py-1.5 rounded-full text-xs font-medium text-pink-400 bg-pink-500/10 border border-[#3a3050] hover:bg-pink-500 hover:text-pink-200 active:scale-95"
            >
              Redes Sociais
            </button>

            <button
              type="button"
              class="px-3 py-1.5 rounded-full text-xs font-medium text-red-400 bg-red-500/10 border border-[#4a2530] hover:bg-red-500 hover:text-red-200 active:scale-95"
            >
              Vídeos
            </button>

            <button
              type="button"
              class="px-3 py-1.5 rounded-full text-xs font-medium text-blue-400 bg-blue-500/10 border border-[#203a55] hover:bg-blue-500 hover:text-blue-200 active:scale-95"
            >
              Pesquisas
            </button>

            <button
              type="button"
              class="px-3 py-1.5 rounded-full text-xs font-medium text-green-400 bg-green-500/10 border border-[#204030] hover:bg-green-600 hover: hover:text-green-200 active:scale-95"
            >
              Apps
            </button>
          </div>

          <div className="flex gap-3 border-b pb-6 border-slate-800">
            <div className="flex-1">
              <label className="flex py-1 pt-3 font-medium">Recompensa</label>
              <div className="relative">

                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6f7890] text-sm">R$</span>
                <input
                type="number"
                step="0.01"
                min="0"
                className="w-full bg-[#0b0f1c] border border-slate-800/80 rounded-md p-3 pl-9 pr-3 resize-none outline-none"
                placeholder="0,00"
              />
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-2 pt-3">Data Limite</label>

              <input
                type="date"
                className="w-full bg-[#0b0f1c] border border-slate-800/80 rounded-md p-3 resize-none outline-none scheme:dark"
              />
            </div>

          </div>

          <div className="flex gap-4 justify-end pt-5">
            <button 
            type="button"
            className="border border-slate-800 rounded-md py-2 px-4 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer active:scale-95">
                Cancelar
            </button>
            <button 
            type="button"
            className="bg-blue-700 rounded-md py-2 px-4 text-sm font-semibold text-white hover:bg-blue-600 cursor-pointer active:scale-95">
                Criar Missão
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
