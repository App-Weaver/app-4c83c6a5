import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { signUpAction } from "@/app/actions/auth";
import AuthForm from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Create an account | Fabric Care Guide" };

function safeNext(next: string | string[] | undefined) {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : undefined;
}

export default async function SignUpPage({ searchParams }: PageProps<"/auth/sign-up">) {
  const next = safeNext((await searchParams).next);
  if (await getCurrentUser()) redirect(next ?? "/closet");

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
      <h1 className="mb-1 text-2xl font-bold text-stone-900">Create your account</h1>
      <p className="mb-6 text-sm text-stone-600">Save the fabrics you own and keep personal care notes.</p>
      <AuthForm mode="sign-up" action={signUpAction} next={next} />
    </div>
  );
}
