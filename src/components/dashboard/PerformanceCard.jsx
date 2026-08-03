import { PerformanceChart } from "./PerformanceChart";

export function PerformanceCard(){
    return(
        <section className="rounded-xl border border-slate-800/60 bg-[#07172b] p-5"> {/* Card config */}
            <div className="mb-5 flex items-center justify-between"> {/* Info Config */}
                <h2 className="text-lg font-semibold text-white ">
                    Seu Desempenho
                </h2>

                <select className="rounded-lg border border-slate-800  bg-[#07172b] px-3 py-2 text-xs text-slate-300 outline-none">
                    <option value="">Esta semana</option>
                    <option value="">Este mês</option>
                    <option value="">Este ano</option>
                </select>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[120px_1fr]">
                <div className="flex flex-col justify-around gap-5">
                    <PerformanceStat 
                    title="Missões Concluídas"
                    value="12"
                    growth="+4%" 
                    />

                    <PerformanceStat 
                    title="Recompensas"
                    value="5"
                    growth="+10%"
                    />

                    <PerformanceStat 
                    title="Taxa de Aprovação"
                    value="98%"
                    growth="+20%"
                    />
                </div>
                <PerformanceChart />
            </div>
        </section>
    )
}

function PerformanceStat({title, value, growth}){
    return(
        <div>
            <p className="text-xs text-slate-400">{title}</p>
            <div className="mt-1 flex items-center justify-between">
                {value && (
                    <strong className="text-lg text-white">
                        {value}
                    </strong>
                )}

                <span className="text-xs font-semibold text-green-400">
                    {growth}
                </span>
            </div>
        </div>
    )
}