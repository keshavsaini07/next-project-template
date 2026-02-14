import { useQuery } from "@tanstack/react-query";
import { getMe } from "./api";
import { User } from "../../types";

export function useSession() {
  return useQuery<User>({
    queryKey: ["me"],
    queryFn: getMe,
  });
}
