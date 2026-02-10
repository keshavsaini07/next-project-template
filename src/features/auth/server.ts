import { cookies } from "next/headers";

export async function fetchServerMe() {
  const cookieStore = cookies();

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
    headers: {
      Cookie: cookieStore.toString(),
    },
    cache: "no-store", // 🔐 auth must NEVER be cached
  });

  if (!res.ok) return null;
  return res.json();
}
