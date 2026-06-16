import axios from "axios";

const api = axios.create({
    baseURL: "https://phonebook-backend-production-c630.up.railway.app/api"
});

export default api;