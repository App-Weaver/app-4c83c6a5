"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, type Fabric, type FabricCategory } from "@/lib/fabrics";
import CareLevelBadge from "./CareLevelBadge";

export default function FabricBrowser({ fabrics }: { fabrics: Fabric[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FabricCategory | "All">("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fabrics.filter((fabric) => {
      if (category !== "All" && fabric.category !== category) return false;
      if (!q) return true;
      return [fabric.name, fabric.summary, fabric.category, ...fabric.characteristics]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [fabrics, query, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search fabrics, e.g. “shrink” or “silk”"
          aria-label="Search fabrics"
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 shadow-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 sm:max-w-sm"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {(["All", ...CATEGORIES] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setCategory(option)}
              aria-pressed={category === option}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                category === option
                  ? "border-teal-700 bg-teal-700 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:border-teal-600"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone-300 p-8 text-center text-stone-500">
          No fabrics match your search.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((fabric) => (
            <li key={fabric.slug}>
              <Link
                href={`/fabrics/${fabric.slug}`}
                className="flex h-full flex-col rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-600 hover:shadow-md"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-stone-900">{fabric.name}</h3>
                  <CareLevelBadge level={fabric.careLevel} />
                </div>
                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">{fabric.category}</p>
                <p className="mb-4 line-clamp-3 text-sm text-stone-600">{fabric.summary}</p>
                <p className="mt-auto text-sm text-stone-700">
                  <span className="font-semibold">Water:</span> {fabric.care.waterTemp.split(".")[0]}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
