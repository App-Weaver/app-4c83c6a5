"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BLENDABLE_FABRICS, computeBlendCare, serializeMix, type BlendComponent } from "@/lib/blend";
import CareLevelBadge from "./CareLevelBadge";

type Row = BlendComponent & { id: number };

const MAX_ROWS = 8;

const PRESETS: { label: string; mix: BlendComponent[] }[] = [
  { label: "Stretch jeans", mix: [{ slug: "cotton", percent: 98 }, { slug: "spandex", percent: 2 }] },
  { label: "Poly-cotton tee", mix: [{ slug: "cotton", percent: 60 }, { slug: "polyester", percent: 40 }] },
  { label: "Wool-blend sweater", mix: [{ slug: "wool", percent: 70 }, { slug: "nylon", percent: 30 }] },
  { label: "Leggings", mix: [{ slug: "nylon", percent: 80 }, { slug: "spandex", percent: 20 }] },
  { label: "Linen-viscose shirt", mix: [{ slug: "linen", percent: 55 }, { slug: "viscose-rayon", percent: 45 }] },
];

const inputClass =
  "rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 shadow-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20";

export default function GarmentBlend({ initialMix }: { initialMix: BlendComponent[] }) {
  const [nextId, setNextId] = useState(() => Math.max(initialMix.length, 2) + 1);
  const [rows, setRows] = useState<Row[]>(() =>
    initialMix.length
      ? initialMix.map((c, i) => ({ ...c, id: i + 1 }))
      : [
          { id: 1, slug: "cotton", percent: 95 },
          { id: 2, slug: "spandex", percent: 5 },
        ],
  );

  const result = useMemo(() => computeBlendCare(rows), [rows]);
  const total = rows.reduce((sum, r) => sum + (Number.isFinite(r.percent) && r.percent > 0 ? r.percent : 0), 0);
  const roundedTotal = Math.round(total * 10) / 10;

  useEffect(() => {
    const mix = serializeMix(rows);
    const url = mix ? `?mix=${encodeURIComponent(mix)}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [rows]);

  function update(id: number, patch: Partial<BlendComponent>) {
    setRows((current) => current.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function addRow() {
    if (rows.length >= MAX_ROWS) return;
    const used = new Set(rows.map((r) => r.slug));
    const slug = BLENDABLE_FABRICS.find((f) => !used.has(f.slug))?.slug ?? BLENDABLE_FABRICS[0].slug;
    setRows((current) => [...current, { id: nextId, slug, percent: Math.max(0, 100 - roundedTotal) }]);
    setNextId((n) => n + 1);
  }

  function applyPreset(mix: BlendComponent[]) {
    setRows(mix.map((c, i) => ({ ...c, id: nextId + i })));
    setNextId((n) => n + mix.length);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <section aria-labelledby="mix-heading" className="space-y-4 lg:col-span-2">
        <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 id="mix-heading" className="mb-1 text-lg font-semibold text-stone-900">Fabric content</h2>
          <p className="mb-4 text-sm text-stone-600">Copy the fibre mix from the garment&apos;s label, e.g. 60% cotton, 40% polyester.</p>

          <ul className="space-y-3">
            {rows.map((row, index) => (
              <li key={row.id} className="flex items-center gap-2">
                <label className="sr-only" htmlFor={`fabric-${row.id}`}>Fabric {index + 1}</label>
                <select
                  id={`fabric-${row.id}`}
                  value={row.slug}
                  onChange={(e) => update(row.id, { slug: e.target.value })}
                  className={`${inputClass} min-w-0 flex-1`}
                >
                  {BLENDABLE_FABRICS.map((f) => (
                    <option key={f.slug} value={f.slug}>{f.name}</option>
                  ))}
                </select>
                <label className="sr-only" htmlFor={`percent-${row.id}`}>Percentage of fabric {index + 1}</label>
                <div className="relative w-24">
                  <input
                    id={`percent-${row.id}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100}
                    step={1}
                    value={Number.isFinite(row.percent) ? row.percent : ""}
                    onChange={(e) => update(row.id, { percent: e.target.value === "" ? NaN : Number(e.target.value) })}
                    className={`${inputClass} w-full pr-7`}
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-stone-500">%</span>
                </div>
                <button
                  type="button"
                  onClick={() => setRows((current) => current.filter((r) => r.id !== row.id))}
                  disabled={rows.length <= 1}
                  aria-label={`Remove fabric ${index + 1}`}
                  className="rounded-lg px-2 py-2 text-stone-400 hover:bg-red-50 hover:text-red-700 disabled:opacity-30"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={addRow}
              disabled={rows.length >= MAX_ROWS}
              className="rounded-lg border border-teal-700 px-3 py-1.5 text-sm font-semibold text-teal-700 hover:bg-teal-50 disabled:opacity-50"
            >
              + Add fabric
            </button>
            <p
              className={`text-sm font-semibold ${roundedTotal === 100 ? "text-teal-700" : "text-amber-700"}`}
              aria-live="polite"
            >
              Total: {roundedTotal}%
            </p>
          </div>
          {roundedTotal !== 100 && total > 0 ? (
            <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              Percentages don&apos;t add up to 100%. Care advice still applies, but double-check the label.
            </p>
          ) : null}
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-500">Try a common blend</h3>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.mix)}
                className="rounded-full border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:border-teal-600"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="result-heading" aria-live="polite" className="space-y-4 lg:col-span-3">
        {!result ? (
          <p className="rounded-xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
            Add at least one fabric with a percentage above 0 to see care instructions.
          </p>
        ) : (
          <>
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-stone-50 px-5 py-3">
                <div>
                  <h2 id="result-heading" className="text-lg font-semibold text-stone-900">Care instructions for this garment</h2>
                  <p className="text-sm text-stone-600">
                    {result.components.map((c) => `${Math.round(c.percent * 10) / 10}% ${c.fabric.name}`).join(", ")}
                  </p>
                </div>
                <CareLevelBadge level={result.careLevel} />
              </div>
              <dl className="divide-y divide-stone-100">
                {result.steps.map((step) => (
                  <div key={step.key} className="grid gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-semibold text-stone-700">{step.label}</dt>
                    <dd className="text-sm text-stone-700 sm:col-span-2">
                      {step.instruction}
                      {step.limitedBy.length > 0 && result.components.length > 1 ? (
                        <span className="mt-1 block text-xs text-stone-500">Because of: {step.limitedBy.join(", ")}</span>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {result.dryCleanAdvisedBy.length > 0 ? (
              <p className="rounded-xl border border-sky-200 bg-sky-50 px-5 py-3 text-sm text-sky-900">
                Contains {result.dryCleanAdvisedBy.join(", ")} — for tailored or structured garments, professional dry cleaning is the
                safest choice.
              </p>
            ) : null}

            <div className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-600">
              <p>
                For a blend, the most delicate fibre sets the rules — even a few percent of elastane or wool limits heat. These are
                general guidelines; the garment&apos;s care label always takes priority.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
                <h3 className="mb-2 font-semibold text-rose-900">Avoid</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm text-rose-900">
                  {result.avoid.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                <h3 className="mb-2 font-semibold text-emerald-900">Tips</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm text-emerald-900">
                  {result.tips.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>

            <p className="text-sm text-stone-600">
              Fabric details:{" "}
              {result.components.map((c, i) => (
                <span key={c.fabric.slug}>
                  {i > 0 ? ", " : null}
                  <Link href={`/fabrics/${c.fabric.slug}`} className="font-medium text-teal-700 hover:underline">{c.fabric.name}</Link>
                </span>
              ))}
            </p>
          </>
        )}
      </section>
    </div>
  );
}
