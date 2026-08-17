import { ChevronDown, Flame, MapPin, Star, Wallet } from 'lucide-react'
import profileAvatar from '../../assets/shhh.jpg'
import { ProfileStats } from './ProfileStats';
import { useAuth } from "../../context/AuthContext";

export function ProfileCard(){
    const currentXp = 1680;
    const maxXp = 2000;
    const progres = (currentXp / maxXp) * 100;
    const remainingXp = maxXp - currentXp;
    const { user } = useAuth();

    return(
        <section className="rounded-xl border border-slate-800/60 bg-[#07172b] p-5">
            <div className='flex justify-between'>
                    <span className='text-white text-lg font-semibold pb-1'>
                        Seu Perfil
                    </span>

                    <span className='text-blue-400 hover:text-blue-300 text-sm font-medium cursor-pointer'>
                        Ver perfil completo
                    </span>
                </div>
            <div className="flex items-center px-5">
                <img src={profileAvatar} alt="avatar" className='h-20 w-20 rounded-full items-center'/>

                <div className='flex flex-col p-5'>
                    <div className='flex gap-2 items-center'>
                        <span className='font-semibold text-white'>
                            {user?.name}
                        </span>

                        <span className='flex justify-center w-16 h-5 items-center bg-blue-500 text-[12px] text-white rounded-[10px] font-semibold'>
                        Nivel 18
                        </span>
                    </div>

                    <span className='flex items-center gap-1 text-sm text-slate-400 cursor-pointer py-1'>
                        {user?.email}
                    </span>
                    <span className='flex items-center gap-1 text-slate-400 text-sm py-1'>
                        <MapPin size={15}/>
                        São Paulo, SP
                    </span>
                </div>
            </div>

            <div className='flex items-center gap-3'>
                {/* Nivel atual */}
                <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-sm font-semibold text-white'>
                    18
                </div>

                {/* bar content */}
                <div className='flex-1'>
                    <p className='mb-2 text-slate-300 text-sx'>
                        {currentXp.toLocaleString("pt-BR")} / {" "}
                        {maxXp.toLocaleString("pt-BR")} XP
                    </p>

                    <div className='h-2 w-full overflow-hidden rounded-full bg-slate-800'>
                        <div className='h-full rounded-full bg-blue-500 transition-all duration-500' style={{width: `${progres}%`}}/>
                    </div>

                    <p className='mt-2 text-xs text-slate-400'>
                        Faltam {remainingXp.toLocaleString("pt-BR")} XP para o próximo nível
                    </p>
                </div>
                {/* Next Level */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-sm font-semibold text-slate-300">
                        19
                </div>
            </div>

            <div className='mt-6 border-t border-slate-800 pt-5'>
                <div className='flex justify-between gap-3'>
                    <ProfileStats 
                        icon={Flame}
                        title="Sequência atual"
                        value="12 dias"
                        iconBg="bg-orange-500/15"
                        iconColor="text-orange-500"
                        valueColor="text-white"
                    />

                    <ProfileStats 
                        icon={Star}
                        title="XP ganho hoje"
                        value="+185 XP"
                        iconBg="bg-yellow-500/15"
                        iconColor="text-yellow-400"
                        valueColor="text-green-400"
                    />

                    <ProfileStats 
                        icon={Wallet}
                        title="Ganhos esta semana"
                        value="R$ 48,78"
                        iconBg="bg-green-500/15"
                        iconColor="text-green-500"
                        valueColor="text-green-400"
                    />

                </div>

            </div>
        </section>
    )
}