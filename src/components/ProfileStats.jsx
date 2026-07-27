export function ProfileStats({icon: Icon, title, value, iconBg, iconColor, valueColor}){
    return(
        <div className="flex items-center gap-3">
            <div className={`flex h-13 w-13 items-center justify-center rounded-xl ${iconBg}`}>
                <Icon className={`h-7 w-7 ${iconColor}`}/>
            </div>

            <div>
                <p className="text-xs text-slate-400">
                    {title}
                </p>

                <p className={`text-lg font-semibold ${valueColor}`}>
                    {value}
                </p>
            </div>
        </div>
    )
}