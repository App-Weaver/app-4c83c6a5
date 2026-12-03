import type { Metadata } from "next";
import GarmentBlend from "@/components/GarmentBlend";
import { parseMix } from "@/lib/blend";

export const metadata: Metadata = {
  title: "Blended garment care | Fabric Care Guide",
  description: "Enter the fabric mix from a garment's label to get combined washing instructions.",
};

export default async function GarmentCarePage({ searchParams }: PageProps<"/garment-care">) {
  const { mix } = await searchParams;
  const initialMix = parseMix(typeof mix === "string" ? mix : undefined);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-2">
        <h1 className="text-3xl font-bold text-stone-900">Blended garment care</h1>
        <p className="text-stone-600">
          Most clothes are a mix of fibres. Enter the fabric content from the care label and get one set of instructions that
          is safe for every fibre in the garment.
        </p>
      </header>
      <GarmentBlend initialMix={initialMix} />
    </div>
  );
}
