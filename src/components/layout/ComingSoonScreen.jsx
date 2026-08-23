import { Construction } from "lucide-react";

export default function ComingSoonScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 bg-linear-to-br from-[#06152d] via-[#020b1d] to-[#010612]">
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
          <Construction className="h-8 w-8 text-blue-600" />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-slate-200">
          Página em desenvolvimento
        </h1>

        <p className="text-sm leading-6 text-gray-500">
          Estamos trabalhando nesta página para trazer uma experiência cada
          vez melhor para você. Em breve ela estará disponível!
        </p>
      </div>
    </div>
  );
}