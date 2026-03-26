import api from "./api";

export const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    //keep at local storage

    if (response.data.token) {
        localStorage.setItem("token", response.data.token)
    }

    return response.data;
}

export const register = async (input) => {
    try {
        const response = await api.post("/auth/register", input);

        if (response.data.token) {
            localStorage.setItem("token", response.data.token)
        }

        return response.data;
        
    } catch (err) {
        console.error(err.response?.data || err.message);
        throw err; 
    }
}

export const logout = () => {
    localStorage.removeItem("token")
}