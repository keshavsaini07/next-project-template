import { redirect } from "next/navigation";
import { dehydrate } from "@tanstack/react-query";

import { createQueryClient } from "@/lib/query-client";
import { ReactQueryProvider } from "@/lib/react-query-provider";
import { fetchServerMe } from "../../features/auth/server";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const queryClient = createQueryClient();

  const user = await fetchServerMe();

  if (!user) {
    redirect("/");
  }

  // Seed the React Query cache
  queryClient.setQueryData(["me"], user);

  const dehydratedState = dehydrate(queryClient);

  return (
    <ReactQueryProvider state={dehydratedState}>{children}</ReactQueryProvider>
  );
}
