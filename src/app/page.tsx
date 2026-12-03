import Link from "next/link";
import FabricBrowser from "@/components/FabricBrowser";
import { FABRICS } from "@/lib/fabrics";

const basics = [
  { title: "Read the label", body: "Care labels override general advice. Look for the wash tub, triangle, square, iron and circle symbols." },
  { title: "Sort before you wash", body: "Separate by colour, weight and care level. Keep lint-shedders like towels away from fleece and synthetics." },
  { title: "When in doubt, go cold", body: "Cold water prevents shrinking and fading for most fabrics and saves energy." },
  { title: "Air dry delicates", body: "Heat is the biggest cause of shrinkage and damage. Dry knits flat and keep silk out of the sun." },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-teal-800 to-teal-600 px-6 py-12 text-white sm:px-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-teal-100">Laundry made simple</p>
        <h1 className="mb-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">How to wash every fabric in your wardrobe</h1>
        <p className="mb-6 max-w-2xl text-lg text-teal-50">
          Water temperatures, detergents, drying and ironing advice for {FABRICS.length} common fabrics — plus a closet where
          you can save the fabrics you own with your own notes.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#fabrics" className="rounded-lg bg-white px-4 py-2 font-semibold text-teal-800 hover:bg-teal-50">
            Browse fabrics
          </a>
          <Link href="/garment-care" className="rounded-lg border border-white/60 px-4 py-2 font-semibold hover:bg-white/10">
            Care for a fabric blend
          </Link>
          <Link href="/care-symbols" className="rounded-lg border border-white/60 px-4 py-2 font-semibold hover:bg-white/10">
            Decode care symbols
          </Link>
        </div>
      </section>

      <section aria-labelledby="basics-heading">
        <h2 id="basics-heading" className="mb-4 text-2xl font-bold text-stone-900">Laundry basics</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {basics.map((item) => (
            <li key={item.title} className="rounded-xl border border-stone-200 bg-white p-5">
              <h3 className="mb-1 font-semibold text-stone-900">{item.title}</h3>
              <p className="text-sm text-stone-600">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="fabrics" aria-labelledby="fabrics-heading" className="scroll-mt-6">
        <h2 id="fabrics-heading" className="mb-4 text-2xl font-bold text-stone-900">Fabric guide</h2>
        <FabricBrowser fabrics={FABRICS} />
      </section>
    </div>
  );
}
