import "server-only";
import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { getAuth } from "./server";

export type CurrentUser = {
  id: string;
  email: string;
  name: string;
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  await cookies();
  try {
    const { data } = await getAuth().getSession();
    const user = data?.user;
    if (!user?.id) return null;
    return { id: user.id, email: user.email, name: user.name ?? "" };
  } catch (error) {
    unstable_rethrow(error);
    console.error("Failed to verify session", error instanceof Error ? error.message : error);
    return null;
  }
}

export async function requireUser(redirectTo = "/closet"): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/auth/sign-in?next=${encodeURIComponent(redirectTo)}`);
  }
  return user;
}
