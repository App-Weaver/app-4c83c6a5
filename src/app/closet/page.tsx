import type { Metadata } from "next";
import Link from "next/link";
import { removeFabricAction } from "@/app/actions/closet";
import CareLevelBadge from "@/components/CareLevelBadge";
import NoteForm from "@/components/NoteForm";
import { requireUser } from "@/lib/auth/session";
import { listSavedFabrics, type SavedFabric } from "@/lib/db";
import { getFabric } from "@/lib/fabrics";

export const metadata: Metadata = { title: "My closet | Fabric Care Guide" };

export default async function ClosetPage() {
  const user = await requireUser("/closet");

  let saved: SavedFabric[] = [];
  let loadError = false;
  try {
    saved = await listSavedFabrics(user.id);
  } catch (error) {
    console.error("Failed to load closet", error instanceof Error ? error.message : error);
    loadError = true;
  }

  const items = saved.flatMap((row) => {
    const fabric = getFabric(row.fabric_slug);
    return fabric ? [{ row, fabric }] : [];
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-stone-900">My closet</h1>
        <p className="text-stone-600">
          Fabrics you own, with quick-reference care and your own notes{user.name ? `, ${user.name}` : ""}.
        </p>
      </header>

      {loadError ? (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-700">
          We couldn&apos;t load your closet right now. Please try again shortly.
        </p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <p className="mb-3 text-stone-600">Your closet is empty.</p>
          <Link href="/#fabrics" className="font-semibold text-teal-700 hover:underline">
            Browse fabrics and save the ones you own
          </Link>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map(({ row, fabric }) => (
            <li key={fabric.slug} className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link href={`/fabrics/${fabric.slug}`} className="text-lg font-semibold text-stone-900 hover:text-teal-700">
                    {fabric.name}
                  </Link>
                  <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{fabric.category}</p>
                </div>
                <CareLevelBadge level={fabric.careLevel} />
              </div>
              <dl className="grid gap-2 text-sm">
                <div>
                  <dt className="font-semibold text-stone-700">Wash</dt>
                  <dd className="text-stone-600">{fabric.care.waterTemp}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-700">Dry</dt>
                  <dd className="text-stone-600">{fabric.care.drying}</dd>
                </div>
              </dl>
              <NoteForm slug={fabric.slug} note={row.note} />
              <form action={removeFabricAction}>
                <input type="hidden" name="slug" value={fabric.slug} />
                <button type="submit" className="text-sm text-stone-500 hover:text-red-700 hover:underline">
                  Remove from closet
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
