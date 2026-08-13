import { Search } from "lucide-react"
import { BalanceCard } from "../dashboard/BalanceCard"
import { NotifyButtom } from "../ui/NotifyButtom"
import { GiftButtom } from "../ui/GiftButtom"
import { ProfilePreview } from "../dashboard/ProfilePreview"

export function Header(){
    return(
        //Header config
        <header className="relative z-10 flex w-full flex-col gap-4 px-6 pt-4 sm:flex-row sm:items-center sm:justify-end">
            {/* Balance card call */}
            <BalanceCard balance={1543.67}/>
            <GiftButtom />
            <NotifyButtom />
            <ProfilePreview />
        </header>
    )
}