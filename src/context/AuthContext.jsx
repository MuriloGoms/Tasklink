import { createContext, useContext, useEffect, useState } from "react";
import * as AuthService from "../service/authService"
import { apiRequest } from "../service/api";

const AuthContext = createContext();

export function AuthProvider({ children }){
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');

        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Evita de reenviar o usuario pra tela de login caso ele atualize a pagina ( Aguarda a autenticação )
    async function loadUser(){
        try{
            const data = await apiRequest("/users/me");

            setUserData(data.userData);
        }
        catch(error){
            console.error(error);

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setUserData(null);
        } 
    }

    useEffect(() => {
        const token = localStorage.getItem("token");

        if(token){
            loadUser();
        }
        else{
            setLoading(false);
        }
    }, []);

    async function login(email, password){
        const data = await AuthService.login(email, password);

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);

        return data;
    }

    return (
        <AuthContext.Provider value={{user, setUser, login, userData}} >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    return useContext(AuthContext)
}