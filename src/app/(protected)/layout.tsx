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

  // const isAuthDisabled = true;
  const isAuthDisabled = process.env.NEXT_PUBLIC_DISABLE_AUTH === "true";

  let user = null;

  if (!isAuthDisabled) {
    user = await fetchServerMe();

    if (!user) {
      redirect("/");
    }
  } else {
    // DEV-ONLY mock user
    user = {
      id: "dev-user",
      email: "dev@example.com",
      firstName: "Dev",
      role: "admin",
    };
  }

  // Seed the React Query cache
  queryClient.setQueryData(["me"], user);

  const dehydratedState = dehydrate(queryClient);

  return (
    <ReactQueryProvider state={dehydratedState}>{children}</ReactQueryProvider>
  );
}
