import axios from "axios"
import { obterToken } from "../services/sessaoService"

export const api = axios.create({
    baseURL: "https://vozzy-api2.onrender.com/api"
})

api.interceptors.request.use((config) => {
    const token = obterToken()
    if (token) config.headers.Authorization = `Bearer ${token}`;

    return config
})