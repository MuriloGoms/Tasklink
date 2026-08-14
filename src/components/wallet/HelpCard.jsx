import { CircleHelp, ShieldCheck, Clock3, ArrowRight  } from "lucide-react";

export function HelpCard() {
  const questions = [
    "Como funciona o saque?",
    "Qual o prazo para receber?",
    "Quais são os limites?",
    "Problemas com meu saque",
  ];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#07162b]">
      <div className="border-b border-slate-800 px-4 py-3">
        <h2 className="text-sm font-semibold text-white">
          Dúvidas sobre saques?
        </h2>
      </div>

      <div>
        {questions.map((question, index) => (
          <button
            key={index}
            className="flex w-full items-center gap-3 border-b border-slate-800/80 px-4 py-3 text-left last:border-b-0 transition hover:bg-slate-800/30 hover:text-white"
          >
            {index === 0 ? (
              <CircleHelp size={14} className="text-slate-400" />
            ) : index === 3 ? (
              <ShieldCheck size={14} className="text-slate-400" />
            ) : (
              <Clock3 size={14} className="text-slate-400" />
            )}

            <span className="flex-1 font-semibold text-[12px] text-slate-300 hover:cursor-pointer">
              {question}
            </span>

            <ArrowRight size={14} className="text-slate-500 " />
          </button>
        ))}
      </div>
    </div>
  );
}
