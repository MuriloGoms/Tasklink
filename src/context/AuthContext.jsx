import { createContext, useContext, useState } from "react";
import * as AuthService from "../service/authService"

const AuthContext = createContext();

export function AuthProvider({ children }){
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');

        return savedUser ? JSON.parse(savedUser) : null;
    });

    async function login(email, password){
        const data = await AuthService.login(email, password);

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);

        return data;
    }

    return (
        <AuthContext.Provider value={{user, setUser, login}} >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    return useContext(AuthContext)
}