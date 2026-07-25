import { Bell } from "lucide-react"

export function GiftButtom(){
    return(
        //Gift card config
        <div className="flex h-11.25 items-center justify-center rounded-xl border border-slate-800 bg-[#061326] px-4 sm:w-11.25 cursor-pointer">
            <div className="flex h-7 w-7 items-center justify-center">
                <Bell size={22} className="text-white "/>
            </div>

        </div>
    )
}