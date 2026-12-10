import { api } from "./client";

export const login = (body) => api("/users/login", { method: "POST", body });
export const register = (body) => api("/users/register", { method: "POST", body });
export const getMe = () => api("/users/getUserData");
export const logout = () => api("/users/logout", { method: "POST" });
