"use client";
import { useSession } from "@/features/auth/hooks";

export default function DashboardPage() {
  const { data } = useSession();

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
