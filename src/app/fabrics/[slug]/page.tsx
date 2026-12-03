import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { removeFabricAction, saveFabricAction } from "@/app/actions/closet";
import CareLevelBadge from "@/components/CareLevelBadge";
import { getCurrentUser } from "@/lib/auth/session";
import { getSavedFabric } from "@/lib/db";
import { getFabric } from "@/lib/fabrics";

export async function generateMetadata({ params }: PageProps<"/fabrics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const fabric = getFabric(slug);
  return fabric
    ? { title: `How to wash ${fabric.name} | Fabric Care Guide`, description: fabric.summary }
    : { title: "Fabric not found" };
}

const careRows = [
  ["washMethod", "How to wash"],
  ["waterTemp", "Water temperature"],
  ["detergent", "Detergent"],
  ["bleach", "Bleach"],
  ["drying", "Drying"],
  ["ironing", "Ironing"],
  ["dryClean", "Dry cleaning"],
] as const;

async function SaveControl({ slug }: { slug: string }) {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Link
        href={`/auth/sign-in?next=${encodeURIComponent(`/fabrics/${slug}`)}`}
        className="inline-block rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50"
      >
        Sign in to save to your closet
      </Link>
    );
  }

  let saved = false;
  try {
    saved = Boolean(await getSavedFabric(user.id, slug));
  } catch (error) {
    console.error("Failed to load saved fabric", error instanceof Error ? error.message : error);
    return <p className="text-sm text-stone-500">Your closet is unavailable right now.</p>;
  }

  return saved ? (
    <div className="flex flex-wrap items-center gap-3">
      <span className="rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800">In your closet</span>
      <Link href="/closet" className="text-sm font-semibold text-teal-700 hover:underline">View closet</Link>
      <form action={removeFabricAction}>
        <input type="hidden" name="slug" value={slug} />
        <button type="submit" className="text-sm text-stone-500 hover:text-red-700 hover:underline">Remove</button>
      </form>
    </div>
  ) : (
    <form action={saveFabricAction}>
      <input type="hidden" name="slug" value={slug} />
      <button type="submit" className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800">
        Save to my closet
      </button>
    </form>
  );
}

export default async function FabricPage({ params }: PageProps<"/fabrics/[slug]">) {
  const { slug } = await params;
  const fabric = getFabric(slug);
  if (!fabric) notFound();

  return (
    <article className="space-y-8">
      <Link href="/#fabrics" className="text-sm font-medium text-teal-700 hover:underline">← All fabrics</Link>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-bold tracking-tight text-stone-900">{fabric.name}</h1>
          <CareLevelBadge level={fabric.careLevel} />
        </div>
        <p className="text-sm font-medium uppercase tracking-wide text-stone-500">{fabric.category}</p>
        <p className="max-w-3xl text-lg text-stone-700">{fabric.summary}</p>
        <SaveControl slug={fabric.slug} />
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="overflow-hidden rounded-xl border border-stone-200 bg-white lg:col-span-2">
          <h2 className="border-b border-stone-200 bg-stone-50 px-5 py-3 text-lg font-semibold text-stone-900">Washing instructions</h2>
          <dl className="divide-y divide-stone-100">
            {careRows.map(([key, label]) => (
              <div key={key} className="grid gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="text-sm font-semibold text-stone-700">{label}</dt>
                <dd className="text-sm text-stone-600 sm:col-span-2">{fabric.care[key]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <h2 className="mb-3 text-lg font-semibold text-stone-900">Characteristics</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-stone-600">
              {fabric.characteristics.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <h2 className="mb-3 text-lg font-semibold text-emerald-900">Tips</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-emerald-900">
              {fabric.tips.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
            <h2 className="mb-3 text-lg font-semibold text-rose-900">Avoid</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm text-rose-900">
              {fabric.avoid.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}
