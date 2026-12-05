import type { Metadata } from "next";
import { DesktopEnvironment } from "@/components/os/DesktopEnvironment";

export const metadata: Metadata = {
  title: "OS Desktop",
  description:
    "Interactive multi-user portfolio desktop with persona-scoped filesystem, Bash shell, and live system sandboxes.",
};

type OsPageProps = {
  searchParams: Promise<{ user?: string | string[] }>;
};

export default async function OsPage({ searchParams }: OsPageProps) {
  const params = await searchParams;
  const rawUser = Array.isArray(params.user) ? params.user[0] : params.user;
  return <DesktopEnvironment initialUser={rawUser} />;
}
