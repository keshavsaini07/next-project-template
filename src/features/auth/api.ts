import { apiFetch } from "@/lib/api-client";

export const getMe = () => apiFetch("/auth/me");
export const logout = () => apiFetch("/auth/logout", { method: "POST" });
