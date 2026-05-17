import { defineStore } from "pinia";
import { ref } from "vue";
import api from "@/api";

export const useAuthStore = defineStore("auth", () => {
    const user = ref(null);
    const isAuth = ref(false);
    const loading = ref(false);

    const login = async (username, password) => {
        loading.value = true;

        try {
            const form = new URLSearchParams();
            form.append("username", username);
            form.append("password", password);

            await api.post("/user/login", form);

            const response = await api.get("/user/me");
            user.value = response.data;
            isAuth.value = true;

            return true;
        } catch (e) {
            isAuth.value = false;
            user.value = null;
            return false;
        } finally {
            loading.value = false;
        }
    };

    const logout = async () => {
        await api.post("/user/logout");

        user.value = null;
        isAuth.value = false;
    };

    const checkAuth = async () => {
        try {
            const response = await api.get("/user/me");

            user.value = response.data;
            isAuth.value = true;
        } catch {
            user.value = null;
            isAuth.value = false;
        }
    };

    return {
        user,
        isAuth,
        loading,
        login,
        logout,
        checkAuth
    };
});