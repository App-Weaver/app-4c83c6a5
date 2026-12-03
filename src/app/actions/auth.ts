"use server";

import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth/server";

export type AuthFormState = { error?: string; email?: string; name?: string };

function safeNext(value: FormDataEntryValue | null): string {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/closet";
}

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function signInAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = readField(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "Enter your email and password.", email };

  try {
    const { error } = await getAuth().signIn.email({ email, password });
    if (error) return { error: error.message || "Invalid email or password.", email };
  } catch {
    return { error: "Sign in is temporarily unavailable. Please try again.", email };
  }

  redirect(safeNext(formData.get("next")));
}

export async function signUpAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const name = readField(formData, "name");
  const email = readField(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name) return { error: "Enter your name.", email, name };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email address.", email, name };
  if (password.length < 8) return { error: "Password must be at least 8 characters.", email, name };

  try {
    const { error } = await getAuth().signUp.email({ name, email, password });
    if (error) return { error: error.message || "Could not create your account.", email, name };
  } catch {
    return { error: "Sign up is temporarily unavailable. Please try again.", email, name };
  }

  redirect(safeNext(formData.get("next")));
}

export async function signOutAction() {
  try {
    await getAuth().signOut();
  } catch {
    // Session cookies are cleared by the SDK; ignore upstream failures.
  }
  redirect("/");
}
