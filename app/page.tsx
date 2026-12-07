import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { HomeView } from "@/components/home-view";
import { env } from "@/lib/env";

export default async function Home() {
  const user = (await auth())?.user;
  if (!user) redirect("/login");

  return <HomeView user={user} ssoUrl={env.ssoIssuer} />;
}
