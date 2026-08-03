import { Search } from "lucide-react"
import { BalanceCard } from "../dashboard/BalanceCard"
import { NotifyButtom } from "../ui/NotifyButtom"
import { GiftButtom } from "../ui/GiftButtom"
import { ProfilePreview } from "../dashboard/ProfilePreview"

export function Header(){
    return(
        //Header config
        <header className="relative z-10 flex w-full flex-col gap-4 px-6 pt-4 sm:flex-row sm:items-center sm:justify-end">
            {/* input div config */}
            <div className="flex h-13 w-full items-center gap-3 rounded-xl border border-slate-800 bg-[#061326] px-4 sm:max-w-78">
                {/* input config */}
                <Search size={22} className="shrink-0 text-slate-400"/>
                <input type="text" placeholder="Buscar Missões..." className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"/>
            </div>
            {/* Balance card call */}
            <BalanceCard balance={1543.67}/>
            <GiftButtom />
            <NotifyButtom />
            <ProfilePreview />
        </header>
    )
}