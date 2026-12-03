import type { Metadata } from "next";
import CareSymbol, { type SymbolKind } from "@/components/CareSymbol";

export const metadata: Metadata = { title: "Laundry care symbols | Fabric Care Guide" };

type Entry = { kind: SymbolKind; dots?: number; crossed?: boolean; temp?: string; name: string; meaning: string };

const groups: { title: string; intro: string; items: Entry[] }[] = [
  {
    title: "Washing",
    intro: "The wash tub shows whether and how an item can be washed. Dots or a number show the maximum water temperature.",
    items: [
      { kind: "wash", dots: 1, name: "Cold wash", meaning: "Machine wash at up to 30 °C." },
      { kind: "wash", dots: 2, name: "Warm wash", meaning: "Machine wash at up to 40 °C." },
      { kind: "wash", dots: 3, name: "Hot wash", meaning: "Machine wash at up to 50–60 °C." },
      { kind: "wash", temp: "40", name: "Max temperature", meaning: "Wash at or below the number shown, in °C." },
      { kind: "handwash", name: "Hand wash", meaning: "Wash gently by hand in cool or lukewarm water." },
      { kind: "wash", crossed: true, name: "Do not wash", meaning: "Not washable with water — usually dry clean." },
    ],
  },
  {
    title: "Bleaching",
    intro: "The triangle tells you whether bleach can be used.",
    items: [
      { kind: "bleach", name: "Any bleach", meaning: "Chlorine or oxygen bleach may be used." },
      { kind: "bleach-oxygen", name: "Non-chlorine bleach only", meaning: "Use oxygen / colour-safe bleach only." },
      { kind: "bleach", crossed: true, name: "Do not bleach", meaning: "Do not use any bleach." },
    ],
  },
  {
    title: "Drying",
    intro: "A square means drying. A circle inside means tumble drying; dots show the heat level.",
    items: [
      { kind: "tumble", dots: 1, name: "Tumble dry low", meaning: "Tumble dry on low heat." },
      { kind: "tumble", dots: 2, name: "Tumble dry normal", meaning: "Tumble dry on medium heat." },
      { kind: "tumble", crossed: true, name: "Do not tumble dry", meaning: "Air dry instead." },
      { kind: "line-dry", name: "Line dry", meaning: "Hang on a line or rack to dry." },
      { kind: "flat-dry", name: "Dry flat", meaning: "Lay flat to dry to keep the shape — common for knits." },
    ],
  },
  {
    title: "Ironing",
    intro: "The iron shows the maximum soleplate temperature.",
    items: [
      { kind: "iron", dots: 1, name: "Low heat", meaning: "Up to 110 °C — silk, nylon, acrylic. Avoid steam." },
      { kind: "iron", dots: 2, name: "Medium heat", meaning: "Up to 150 °C — wool, polyester, viscose." },
      { kind: "iron", dots: 3, name: "High heat", meaning: "Up to 200 °C — cotton and linen." },
      { kind: "iron", crossed: true, name: "Do not iron", meaning: "Do not iron or steam." },
    ],
  },
  {
    title: "Professional care",
    intro: "A circle refers to professional dry cleaning. The letter tells the cleaner which solvent to use.",
    items: [
      { kind: "dryclean", name: "Dry clean", meaning: "Professional dry cleaning with standard solvents." },
      { kind: "dryclean", crossed: true, name: "Do not dry clean", meaning: "Not suitable for dry cleaning." },
    ],
  },
];

export default function CareSymbolsPage() {
  return (
    <div className="space-y-10">
      <header className="max-w-3xl space-y-2">
        <h1 className="text-3xl font-bold text-stone-900">Laundry care symbols</h1>
        <p className="text-stone-600">
          Care labels use five basic shapes — tub, triangle, square, iron and circle. A cross through any symbol means
          &ldquo;do not&rdquo;.
        </p>
      </header>
      {groups.map((group) => (
        <section key={group.title} aria-labelledby={`group-${group.title}`}>
          <h2 id={`group-${group.title}`} className="text-xl font-bold text-stone-900">{group.title}</h2>
          <p className="mb-4 text-sm text-stone-600">{group.intro}</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.name} className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4">
                <CareSymbol kind={item.kind} dots={item.dots} crossed={item.crossed} temp={item.temp} label={item.name} />
                <div>
                  <h3 className="font-semibold text-stone-900">{item.name}</h3>
                  <p className="text-sm text-stone-600">{item.meaning}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
