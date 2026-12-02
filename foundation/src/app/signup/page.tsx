import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";
import { auth, oauthAvailability } from "@/lib/auth";

export const metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <SignupGate />
    </Suspense>
  );
}

async function SignupGate() {
  await connection();
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user) redirect("/dashboard");
  return <AuthForm mode="signup" oauth={oauthAvailability} />;
}
