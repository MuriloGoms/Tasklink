import { apiRequest } from "./api";

export async function register(name, email, password, confirmPassword){
    return apiRequest("/user/register", {
        method: "POST",

        body: JSON.stringify({
            name,
            email,
            password,
            confirmPassword,
        }),
    });
}