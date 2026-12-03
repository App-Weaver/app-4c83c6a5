import type { CareLevel } from "@/lib/fabrics";

const styles: Record<CareLevel, string> = {
  Easy: "bg-emerald-100 text-emerald-800",
  Moderate: "bg-amber-100 text-amber-800",
  Delicate: "bg-rose-100 text-rose-800",
};

export default function CareLevelBadge({ level }: { level: CareLevel }) {
  return (
    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[level]}`}>{level} care</span>
  );
}
