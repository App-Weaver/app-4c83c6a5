import Link from "next/link";
import { signOutAction } from "@/app/actions/auth";
import { getCurrentUser } from "@/lib/auth/session";

export default async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-stone-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-stone-900">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-teal-700 text-sm text-white">
            FC
          </span>
          Fabric Care Guide
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-stone-700">
          <Link href="/" className="hover:text-teal-700">Fabrics</Link>
          <Link href="/garment-care" className="hover:text-teal-700">Garment blends</Link>
          <Link href="/care-symbols" className="hover:text-teal-700">Care symbols</Link>
          <Link href="/closet" className="hover:text-teal-700">My closet</Link>
          {user ? (
            <form action={signOutAction} className="flex items-center gap-3">
              <span className="hidden text-stone-500 sm:inline">{user.name || user.email}</span>
              <button type="submit" className="rounded-lg border border-stone-300 px-3 py-1.5 hover:border-teal-600">
                Sign out
              </button>
            </form>
          ) : (
            <>
              <Link href="/auth/sign-in" className="hover:text-teal-700">Sign in</Link>
              <Link href="/auth/sign-up" className="rounded-lg bg-teal-700 px-3 py-1.5 text-white hover:bg-teal-800">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
