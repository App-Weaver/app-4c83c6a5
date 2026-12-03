"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthFormState } from "@/app/actions/auth";

type Props = {
  mode: "sign-in" | "sign-up";
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  next?: string;
};

const inputClass =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 shadow-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20";

export default function AuthForm({ mode, action, next }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const isSignUp = mode === "sign-up";
  const nextQuery = next ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <form action={formAction} className="space-y-4">
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {isSignUp ? (
        <label className="block space-y-1">
          <span className="text-sm font-medium text-stone-700">Name</span>
          <input name="name" type="text" autoComplete="name" required defaultValue={state.name} className={inputClass} />
        </label>
      ) : null}
      <label className="block space-y-1">
        <span className="text-sm font-medium text-stone-700">Email</span>
        <input name="email" type="email" autoComplete="email" required defaultValue={state.email} className={inputClass} />
      </label>
      <label className="block space-y-1">
        <span className="text-sm font-medium text-stone-700">Password</span>
        <input
          name="password"
          type="password"
          autoComplete={isSignUp ? "new-password" : "current-password"}
          minLength={isSignUp ? 8 : undefined}
          required
          className={inputClass}
        />
        {isSignUp ? <span className="text-xs text-stone-500">At least 8 characters.</span> : null}
      </label>

      {state.error ? (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-teal-700 px-4 py-2.5 font-semibold text-white transition hover:bg-teal-800 disabled:opacity-60"
      >
        {pending ? "Please wait…" : isSignUp ? "Create account" : "Sign in"}
      </button>

      <p className="text-center text-sm text-stone-600">
        {isSignUp ? "Already have an account? " : "New here? "}
        <Link
          href={`${isSignUp ? "/auth/sign-in" : "/auth/sign-up"}${nextQuery}`}
          className="font-semibold text-teal-700 hover:underline"
        >
          {isSignUp ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
