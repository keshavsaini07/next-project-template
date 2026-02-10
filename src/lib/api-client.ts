import { toast } from "sonner";

export async function apiFetch<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    if (res.status === 401) {
      toast.error("Session expired. Please log in again.");
    } else {
      toast.error("Something went wrong");
    }
    throw new Error("API error");
  }

  // ✅ Single, intentional assertion at the network boundary
  return res.json() as Promise<T>;
}
