import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppFrame } from "@/components/app/app-frame";
import { getOptionalUser } from "@/lib/http";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  const user = await getOptionalUser();
  if (!user) redirect("/login");
  return <AppFrame user={{ id: user.id, name: user.name, email: user.email, image: user.image }}>{children}</AppFrame>;
}
