import { ChevronDown } from 'lucide-react'
import profileAvatar from '../../assets/shhh.jpg'
import { useAuth } from "../../context/AuthContext";

export function ProfilePreview(){
    const { user } = useAuth();
    return(
        <div className="flex items-center px-5 gap-3">
            <img src={profileAvatar} alt="avatar" className='h-12 w-12 rounded-full cursor-pointer '/>

            <div className='flex flex-col'>
                <span className='font-semibold text-white'>{user?.name}</span>

                <button className='flex items-center gap-1 text-sm text-slate-400 cursor-pointer'>
                Ver Perfil
                <ChevronDown size={15}/>
                </button>
            </div>

        </div>
    )
}