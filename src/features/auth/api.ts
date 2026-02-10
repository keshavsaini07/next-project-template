import { apiFetch } from "@/lib/api-client";
import { User } from "../../types";

export const getMe = async (): Promise<User> => {
  return await apiFetch("/auth/me");
};

export const logout = () => apiFetch("/auth/logout", { method: "POST" });
