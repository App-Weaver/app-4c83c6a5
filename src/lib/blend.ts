import { FABRICS, getFabric, type Fabric } from "./fabrics";

export type WashMode = "machine-normal" | "machine-gentle" | "hand" | "dry-clean";
export type BleachRule = "any" | "oxygen" | "none";
export type DryerRule = "normal" | "low" | "none";
export type AirDry = "line" | "flat";
export type IronRule = "high" | "medium" | "low" | "none";

export type CareRules = {
  washMode: WashMode;
  maxWashTempC: 30 | 40 | 60;
  bleach: BleachRule;
  dryer: DryerRule;
  airDry: AirDry;
  iron: IronRule;
  enzymeFree?: boolean;
  noSoftener?: boolean;
  dryCleanAdvised?: boolean;
};

export const CARE_RULES: Record<string, CareRules> = {
  cotton: { washMode: "machine-normal", maxWashTempC: 40, bleach: "any", dryer: "normal", airDry: "line", iron: "high" },
  linen: { washMode: "machine-gentle", maxWashTempC: 40, bleach: "oxygen", dryer: "low", airDry: "line", iron: "high" },
  hemp: { washMode: "machine-normal", maxWashTempC: 40, bleach: "oxygen", dryer: "low", airDry: "line", iron: "medium" },
  wool: { washMode: "hand", maxWashTempC: 30, bleach: "none", dryer: "none", airDry: "flat", iron: "medium", enzymeFree: true, dryCleanAdvised: true },
  cashmere: { washMode: "hand", maxWashTempC: 30, bleach: "none", dryer: "none", airDry: "flat", iron: "none", enzymeFree: true },
  silk: { washMode: "hand", maxWashTempC: 30, bleach: "none", dryer: "none", airDry: "line", iron: "low", enzymeFree: true, dryCleanAdvised: true },
  polyester: { washMode: "machine-normal", maxWashTempC: 40, bleach: "oxygen", dryer: "low", airDry: "line", iron: "medium" },
  nylon: { washMode: "machine-gentle", maxWashTempC: 40, bleach: "oxygen", dryer: "low", airDry: "line", iron: "low" },
  acrylic: { washMode: "machine-gentle", maxWashTempC: 40, bleach: "oxygen", dryer: "low", airDry: "flat", iron: "low" },
  spandex: { washMode: "machine-gentle", maxWashTempC: 30, bleach: "none", dryer: "none", airDry: "line", iron: "low", noSoftener: true },
  "viscose-rayon": { washMode: "machine-gentle", maxWashTempC: 30, bleach: "none", dryer: "none", airDry: "flat", iron: "low", dryCleanAdvised: true },
  lyocell: { washMode: "machine-gentle", maxWashTempC: 30, bleach: "oxygen", dryer: "low", airDry: "line", iron: "medium" },
  modal: { washMode: "machine-gentle", maxWashTempC: 30, bleach: "oxygen", dryer: "low", airDry: "line", iron: "low" },
  denim: { washMode: "machine-gentle", maxWashTempC: 30, bleach: "none", dryer: "low", airDry: "line", iron: "medium" },
  velvet: { washMode: "dry-clean", maxWashTempC: 30, bleach: "none", dryer: "none", airDry: "line", iron: "none", dryCleanAdvised: true },
  fleece: { washMode: "machine-gentle", maxWashTempC: 30, bleach: "none", dryer: "low", airDry: "line", iron: "none", noSoftener: true },
};

const WASH_ORDER: WashMode[] = ["machine-normal", "machine-gentle", "hand", "dry-clean"];
const BLEACH_ORDER: BleachRule[] = ["any", "oxygen", "none"];
const DRYER_ORDER: DryerRule[] = ["normal", "low", "none"];
const AIR_ORDER: AirDry[] = ["line", "flat"];
const IRON_ORDER: IronRule[] = ["high", "medium", "low", "none"];

export type BlendComponent = { slug: string; percent: number };

export type ResolvedComponent = { fabric: Fabric; percent: number; rules: CareRules };

export type CareStep = {
  key: "wash" | "temperature" | "detergent" | "bleach" | "drying" | "ironing";
  label: string;
  instruction: string;
  limitedBy: string[];
};

export type BlendResult = {
  components: ResolvedComponent[];
  totalPercent: number;
  careLevel: Fabric["careLevel"];
  steps: CareStep[];
  dryCleanAdvisedBy: string[];
  avoid: string[];
  tips: string[];
};

const WASH_TEXT: Record<WashMode, string> = {
  "machine-normal": "Machine wash on a normal cycle. Turn the garment inside out.",
  "machine-gentle": "Machine wash on a gentle/delicate cycle, inside out — a mesh bag adds protection.",
  hand: "Hand wash gently (or use a machine hand-wash/wool cycle if the label allows). Do not wring.",
  "dry-clean": "Dry clean only. Spot-clean small marks between cleanings.",
};

const BLEACH_TEXT: Record<BleachRule, string> = {
  any: "Chlorine bleach is OK on whites; use oxygen bleach on colours.",
  oxygen: "Oxygen (colour-safe) bleach only — no chlorine bleach.",
  none: "Do not bleach.",
};

const IRON_TEXT: Record<IronRule, string> = {
  high: "Hot iron (up to 200 °C), with steam if needed.",
  medium: "Medium iron (up to 150 °C), inside out or through a pressing cloth.",
  low: "Cool iron only (up to 110 °C), inside out, through a pressing cloth.",
  none: "Do not iron. Use a garment steamer held away from the fabric, or hang in a steamy bathroom.",
};

const CARE_LEVEL_ORDER: Fabric["careLevel"][] = ["Easy", "Moderate", "Delicate"];

function strictest<T>(components: ResolvedComponent[], order: T[], pick: (r: CareRules) => T) {
  let worst = 0;
  for (const c of components) worst = Math.max(worst, order.indexOf(pick(c.rules)));
  const value = order[worst];
  const limitedBy = worst === 0 ? [] : components.filter((c) => pick(c.rules) === value).map((c) => c.fabric.name);
  return { value, limitedBy };
}

export function resolveComponents(input: BlendComponent[]): ResolvedComponent[] {
  const merged = new Map<string, number>();
  for (const { slug, percent } of input) {
    if (!getFabric(slug) || !CARE_RULES[slug]) continue;
    const value = Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : 0;
    if (value <= 0) continue;
    merged.set(slug, (merged.get(slug) ?? 0) + value);
  }
  return [...merged.entries()]
    .map(([slug, percent]) => ({ fabric: getFabric(slug)!, percent, rules: CARE_RULES[slug] }))
    .sort((a, b) => b.percent - a.percent);
}

export function computeBlendCare(input: BlendComponent[]): BlendResult | null {
  const components = resolveComponents(input);
  if (components.length === 0) return null;

  const totalPercent = components.reduce((sum, c) => sum + c.percent, 0);
  const wash = strictest(components, WASH_ORDER, (r) => r.washMode);
  const bleach = strictest(components, BLEACH_ORDER, (r) => r.bleach);
  const dryer = strictest(components, DRYER_ORDER, (r) => r.dryer);
  const air = strictest(components, AIR_ORDER, (r) => r.airDry);
  const iron = strictest(components, IRON_ORDER, (r) => r.iron);

  const maxTemp = Math.min(...components.map((c) => c.rules.maxWashTempC));
  const tempLimitedBy =
    components.length > 1 && components.some((c) => c.rules.maxWashTempC > maxTemp)
      ? components.filter((c) => c.rules.maxWashTempC === maxTemp).map((c) => c.fabric.name)
      : [];

  const enzymeFree = components.filter((c) => c.rules.enzymeFree).map((c) => c.fabric.name);
  const noSoftener = components.filter((c) => c.rules.noSoftener).map((c) => c.fabric.name);

  const detergentParts = [enzymeFree.length ? "Use a pH-neutral, enzyme-free (wool/silk) detergent." : "Use a mild liquid detergent."];
  if (noSoftener.length) detergentParts.push("Skip fabric softener and dryer sheets.");

  const dryerText =
    dryer.value === "none"
      ? "Do not tumble dry."
      : dryer.value === "low"
        ? "Tumble dry on low heat and remove while slightly damp, or air dry."
        : "Tumble dry on low to medium heat, or air dry.";
  const airText = air.value === "flat" ? "Air dry flat: reshape on a towel, away from direct heat." : "Air dry on a line or hanger, out of direct sunlight.";

  const careLevel = CARE_LEVEL_ORDER[Math.max(...components.map((c) => CARE_LEVEL_ORDER.indexOf(c.fabric.careLevel)))];

  const steps: CareStep[] = [
    { key: "wash", label: "How to wash", instruction: WASH_TEXT[wash.value], limitedBy: wash.limitedBy },
    {
      key: "temperature",
      label: "Water temperature",
      instruction: wash.value === "dry-clean" ? "Not applicable — avoid water washing." : maxTemp === 30 ? "Cold, max 30 °C." : maxTemp === 40 ? "Cool to warm, max 40 °C." : "Up to 60 °C.",
      limitedBy: wash.value === "dry-clean" ? wash.limitedBy : tempLimitedBy,
    },
    { key: "detergent", label: "Detergent", instruction: detergentParts.join(" "), limitedBy: [...new Set([...enzymeFree, ...noSoftener])] },
    { key: "bleach", label: "Bleach", instruction: BLEACH_TEXT[bleach.value], limitedBy: bleach.limitedBy },
    { key: "drying", label: "Drying", instruction: `${dryerText} ${airText}`, limitedBy: [...new Set([...dryer.limitedBy, ...air.limitedBy])] },
    { key: "ironing", label: "Ironing", instruction: IRON_TEXT[iron.value], limitedBy: iron.limitedBy },
  ];

  const avoid = [...new Set(components.flatMap((c) => c.fabric.avoid))];
  const tips = [...new Set(components.flatMap((c) => c.fabric.tips))];

  return {
    components,
    totalPercent,
    careLevel,
    steps,
    dryCleanAdvisedBy: components.filter((c) => c.rules.dryCleanAdvised).map((c) => c.fabric.name),
    avoid,
    tips,
  };
}

export function parseMix(value: string | undefined | null): BlendComponent[] {
  if (!value) return [];
  return value
    .split(",")
    .map((part) => {
      const [slug, pct] = part.split(":");
      return { slug: (slug ?? "").trim(), percent: Number(pct) };
    })
    .filter((c) => c.slug && CARE_RULES[c.slug] && Number.isFinite(c.percent))
    .slice(0, 8);
}

export function serializeMix(components: BlendComponent[]): string {
  return components
    .filter((c) => c.slug && c.percent > 0)
    .map((c) => `${c.slug}:${Math.round(c.percent)}`)
    .join(",");
}

export const BLENDABLE_FABRICS = FABRICS.filter((f) => CARE_RULES[f.slug]);
