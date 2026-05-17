import axios from "axios";

const api = axios.create({
    baseURL: "http://176.119.157.233:8080/api",
    withCredentials: true
});

export default api;