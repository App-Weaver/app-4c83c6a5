export type FabricCategory =
  | "Natural – plant"
  | "Natural – animal"
  | "Semi-synthetic"
  | "Synthetic"
  | "Weaves & knits";

export type CareLevel = "Easy" | "Moderate" | "Delicate";

export type Fabric = {
  slug: string;
  name: string;
  category: FabricCategory;
  careLevel: CareLevel;
  summary: string;
  characteristics: string[];
  care: {
    washMethod: string;
    waterTemp: string;
    detergent: string;
    bleach: string;
    drying: string;
    ironing: string;
    dryClean: string;
  };
  tips: string[];
  avoid: string[];
};

export const CATEGORIES: FabricCategory[] = [
  "Natural – plant",
  "Natural – animal",
  "Semi-synthetic",
  "Synthetic",
  "Weaves & knits",
];

export const FABRICS: Fabric[] = [
  {
    slug: "cotton",
    name: "Cotton",
    category: "Natural – plant",
    careLevel: "Easy",
    summary:
      "A soft, breathable plant fibre found in everything from T-shirts to bed sheets. Durable and easy to wash, but prone to shrinking and wrinkling.",
    characteristics: ["Breathable and absorbent", "Can shrink in hot water or a hot dryer", "Wrinkles easily", "Gets stronger when wet"],
    care: {
      washMethod: "Machine wash on a normal cycle. Turn dark or printed items inside out.",
      waterTemp: "Cold to warm (30–40 °C). Hot (60 °C) only for pre-shrunk whites, towels and bedding.",
      detergent: "Any regular detergent. Use a colour-safe formula for darks.",
      bleach: "Chlorine bleach is OK on white cotton only; use oxygen bleach on colours.",
      drying: "Tumble dry low to medium, or line dry. Remove while slightly damp to reduce wrinkles.",
      ironing: "Hot iron (up to 200 °C) with steam, ideally while slightly damp.",
      dryClean: "Not needed.",
    },
    tips: ["Wash new dark cotton separately for the first few washes.", "Shake out and smooth items before hanging to cut ironing time."],
    avoid: ["High dryer heat on items that are not pre-shrunk", "Overloading the machine, which sets creases"],
  },
  {
    slug: "linen",
    name: "Linen",
    category: "Natural – plant",
    careLevel: "Moderate",
    summary:
      "Made from flax, linen is cool, strong and highly absorbent. It softens with every wash but creases readily and can shrink if overheated.",
    characteristics: ["Very breathable, ideal for summer", "Softens over time", "Creases easily", "Strong but can weaken along sharp folds"],
    care: {
      washMethod: "Machine wash on a gentle cycle, or hand wash. Give it plenty of room in the drum.",
      waterTemp: "Cool to lukewarm (30–40 °C).",
      detergent: "Mild liquid detergent. Avoid detergents with optical brighteners on coloured linen.",
      bleach: "Avoid chlorine bleach, which weakens fibres. Oxygen bleach is OK for whites.",
      drying: "Line dry or lay flat. If tumble drying, use low heat and remove while damp.",
      ironing: "Hot iron with steam while still damp; iron dark linen inside out to avoid shine.",
      dryClean: "Optional for structured garments such as blazers.",
    },
    tips: ["Embrace some wrinkling — it is part of linen's character.", "Store loosely folded or hanging to avoid permanent creases."],
    avoid: ["Over-drying, which makes linen stiff and brittle", "Wringing or twisting wet linen"],
  },
  {
    slug: "hemp",
    name: "Hemp",
    category: "Natural – plant",
    careLevel: "Easy",
    summary:
      "A tough, eco-friendly plant fibre similar to linen. Hemp is very durable, resists mildew and gets softer with use.",
    characteristics: ["Extremely durable", "Naturally antimicrobial", "Softens with washing", "Can feel stiff when new"],
    care: {
      washMethod: "Machine wash on a normal or gentle cycle.",
      waterTemp: "Cold to warm (30–40 °C).",
      detergent: "Regular or eco-friendly detergent.",
      bleach: "Avoid chlorine bleach; oxygen bleach is fine.",
      drying: "Line dry, or tumble dry on low.",
      ironing: "Medium-hot iron while slightly damp.",
      dryClean: "Not needed.",
    },
    tips: ["A few washes will noticeably soften new hemp.", "Line drying in the sun helps keep it fresh."],
    avoid: ["High dryer heat, which can cause shrinkage"],
  },
  {
    slug: "wool",
    name: "Wool",
    category: "Natural – animal",
    careLevel: "Delicate",
    summary:
      "Sheep's wool is warm, elastic and naturally odour-resistant. Heat, agitation and moisture together make it felt and shrink, so gentle care is key.",
    characteristics: ["Warm even when damp", "Naturally odour- and wrinkle-resistant", "Felts and shrinks with heat and agitation", "Needs washing less often"],
    care: {
      washMethod: "Hand wash, or use the machine's wool/hand-wash cycle only if the label allows. Air out between wears instead of washing often.",
      waterTemp: "Cold to lukewarm (max 30 °C). Keep wash and rinse water the same temperature.",
      detergent: "Wool-specific or pH-neutral detergent without enzymes.",
      bleach: "Never bleach.",
      drying: "Roll in a towel to remove water, then reshape and dry flat away from direct heat.",
      ironing: "Steam or iron on the wool setting through a pressing cloth.",
      dryClean: "Recommended for tailored garments and coats.",
    },
    tips: ["Use a garment steamer to refresh and remove odours between washes.", "Store folded with cedar to deter moths."],
    avoid: ["Hot water and tumble drying", "Rubbing or wringing", "Enzyme (bio) detergents, which digest animal fibres", "Hanging wet knits, which stretches them"],
  },
  {
    slug: "cashmere",
    name: "Cashmere",
    category: "Natural – animal",
    careLevel: "Delicate",
    summary:
      "An ultra-soft fibre from cashmere goats. Luxurious and warm but fine and fragile, so it needs very gentle handling.",
    characteristics: ["Exceptionally soft and light", "Very warm for its weight", "Prone to pilling", "Can felt or stretch when wet"],
    care: {
      washMethod: "Hand wash gently, or use a cashmere/wool cycle inside a mesh bag.",
      waterTemp: "Cold to lukewarm (max 30 °C).",
      detergent: "Cashmere or wool shampoo; a mild baby shampoo works in a pinch.",
      bleach: "Never bleach.",
      drying: "Press water out in a towel, reshape and dry flat in the shade.",
      ironing: "Avoid ironing; steam lightly if needed.",
      dryClean: "Acceptable, but gentle hand washing is often better for the fibre.",
    },
    tips: ["Remove pills with a cashmere comb rather than pulling them off.", "Rest garments for a day between wears to let fibres recover."],
    avoid: ["Hanging, which stretches the shoulders", "Tumble drying", "Enzyme detergents"],
  },
  {
    slug: "silk",
    name: "Silk",
    category: "Natural – animal",
    careLevel: "Delicate",
    summary:
      "A lustrous protein fibre spun by silkworms. Strong for its weight but sensitive to heat, sunlight, perspiration and harsh chemicals.",
    characteristics: ["Smooth, lustrous drape", "Weaker when wet", "Colours may bleed", "Damaged by sunlight and perspiration"],
    care: {
      washMethod: "Hand wash, or use a delicate cycle in a mesh bag if the label permits. Test for colour fastness first.",
      waterTemp: "Cold (max 30 °C).",
      detergent: "Silk-specific or pH-neutral detergent. A splash of white vinegar in the rinse restores sheen.",
      bleach: "Never bleach.",
      drying: "Roll in a towel, then hang or lay flat out of direct sunlight.",
      ironing: "Low heat on the reverse side while slightly damp, or use a pressing cloth.",
      dryClean: "Recommended for structured, printed or heavily dyed silk.",
    },
    tips: ["Apply perfume and deodorant before dressing to prevent stains.", "Dab, do not rub, spills with cold water."],
    avoid: ["Wringing", "Tumble drying", "Direct sunlight while drying", "Spraying water directly on silk while ironing (can leave spots)"],
  },
  {
    slug: "polyester",
    name: "Polyester",
    category: "Synthetic",
    careLevel: "Easy",
    summary:
      "A durable, quick-drying synthetic that resists wrinkles and shrinking. It can hold onto oily stains and odours, and melts under high heat.",
    characteristics: ["Wrinkle- and shrink-resistant", "Dries quickly", "Can trap odours and oily stains", "Prone to static and pilling"],
    care: {
      washMethod: "Machine wash on a normal or permanent-press cycle. Turn inside out to reduce pilling.",
      waterTemp: "Cold to warm (30–40 °C).",
      detergent: "Regular detergent; pre-treat oily stains with dish soap.",
      bleach: "Oxygen bleach if needed; chlorine bleach can yellow it.",
      drying: "Tumble dry low or line dry. Remove promptly to prevent creasing.",
      ironing: "Low to medium heat (max 150 °C), ideally with a pressing cloth.",
      dryClean: "Not needed.",
    },
    tips: ["Add a cup of white vinegar to the rinse to fight lingering odours.", "Use dryer balls to reduce static."],
    avoid: ["High heat, which can melt or glaze the fabric", "Washing with lint-shedding items like towels"],
  },
  {
    slug: "nylon",
    name: "Nylon",
    category: "Synthetic",
    careLevel: "Easy",
    summary:
      "A strong, stretchy synthetic used in hosiery, swimwear, activewear and outerwear. Sensitive to heat and can pick up dye from other clothes.",
    characteristics: ["Very strong and elastic", "Quick drying", "Absorbs stray dyes easily", "Heat sensitive"],
    care: {
      washMethod: "Machine wash on a gentle cycle; use a mesh bag for hosiery and lingerie.",
      waterTemp: "Cold to lukewarm (max 40 °C).",
      detergent: "Mild detergent.",
      bleach: "Avoid chlorine bleach.",
      drying: "Line dry or tumble dry on the lowest setting.",
      ironing: "Usually unnecessary; if needed use the lowest setting.",
      dryClean: "Not needed.",
    },
    tips: ["Wash whites separately — nylon greys easily.", "Rinse swimwear in cold fresh water after each use."],
    avoid: ["Hot water and high dryer heat", "Washing with dark or bleeding items"],
  },
  {
    slug: "acrylic",
    name: "Acrylic",
    category: "Synthetic",
    careLevel: "Moderate",
    summary:
      "A lightweight, wool-like synthetic common in sweaters, blankets and faux fur. Easy to wash but can stretch or pill with heat and friction.",
    characteristics: ["Soft and warm like wool", "Holds colour well", "Prone to pilling and static", "Can stretch out when hot"],
    care: {
      washMethod: "Machine wash on a gentle cycle, inside out.",
      waterTemp: "Lukewarm (30–40 °C).",
      detergent: "Regular detergent; fabric softener helps with static.",
      bleach: "Oxygen bleach only.",
      drying: "Dry knits flat to keep their shape; other items tumble dry low.",
      ironing: "Low heat only, through a pressing cloth.",
      dryClean: "Not needed.",
    },
    tips: ["Reshape sweaters while damp and dry them flat."],
    avoid: ["High heat, which permanently stretches or melts fibres", "Hanging heavy wet knits"],
  },
  {
    slug: "spandex",
    name: "Spandex / Elastane",
    category: "Synthetic",
    careLevel: "Moderate",
    summary:
      "The stretch fibre (also called Lycra) blended into leggings, jeans, swimwear and activewear. Heat and chlorine break down its elasticity.",
    characteristics: ["Exceptional stretch and recovery", "Usually blended with other fibres", "Weakened by heat, chlorine and oils"],
    care: {
      washMethod: "Machine wash on a gentle cycle inside out, or hand wash.",
      waterTemp: "Cold (max 30 °C).",
      detergent: "Mild or sports detergent.",
      bleach: "Never use chlorine bleach.",
      drying: "Air dry. Avoid the tumble dryer.",
      ironing: "Avoid ironing; if necessary, use the lowest setting very quickly.",
      dryClean: "Not needed.",
    },
    tips: ["Skip fabric softener on activewear — it clogs wicking fibres.", "Wash workout gear promptly to prevent odours setting in."],
    avoid: ["Heat of any kind", "Chlorine and fabric softener"],
  },
  {
    slug: "viscose-rayon",
    name: "Viscose / Rayon",
    category: "Semi-synthetic",
    careLevel: "Delicate",
    summary:
      "A regenerated cellulose fibre made from wood pulp, with a silky drape. It loses a lot of strength when wet and shrinks easily.",
    characteristics: ["Soft, silky drape", "Breathable", "Very weak when wet", "Prone to shrinking and wrinkling"],
    care: {
      washMethod: "Hand wash or a delicate cycle in a mesh bag. Check the label — some rayon is dry clean only.",
      waterTemp: "Cold (max 30 °C).",
      detergent: "Mild detergent.",
      bleach: "Avoid bleach.",
      drying: "Gently press out water and lay flat or hang to dry. Never tumble dry.",
      ironing: "Low to medium heat on the reverse side while slightly damp.",
      dryClean: "Often recommended, especially for tailored pieces.",
    },
    tips: ["Handle carefully while wet; reshape before drying."],
    avoid: ["Wringing or twisting", "Hot water and dryers"],
  },
  {
    slug: "lyocell",
    name: "Lyocell (Tencel)",
    category: "Semi-synthetic",
    careLevel: "Moderate",
    summary:
      "A sustainably produced cellulose fibre that is stronger than viscose, very soft, and moisture-wicking. It can wrinkle and stiffen if mistreated.",
    characteristics: ["Soft and smooth", "Stronger than viscose when wet", "Moisture-wicking", "Can develop a stiff hand if over-dried"],
    care: {
      washMethod: "Machine wash on a gentle cycle, or hand wash.",
      waterTemp: "Cold to lukewarm (30 °C).",
      detergent: "Mild detergent.",
      bleach: "Avoid chlorine bleach.",
      drying: "Line dry or tumble dry on low; remove promptly.",
      ironing: "Medium heat, inside out.",
      dryClean: "Optional.",
    },
    tips: ["Shake out and hang straight after washing to minimise creases."],
    avoid: ["Harsh detergents", "Over-drying"],
  },
  {
    slug: "modal",
    name: "Modal",
    category: "Semi-synthetic",
    careLevel: "Easy",
    summary:
      "A beech-wood cellulose fibre used in underwear, loungewear and T-shirts. Very soft, resists shrinking better than viscose, and drapes well.",
    characteristics: ["Very soft and smooth", "Resists shrinking and fading", "Breathable", "Can pill with friction"],
    care: {
      washMethod: "Machine wash on a gentle cycle, inside out.",
      waterTemp: "Cold to lukewarm (30 °C).",
      detergent: "Mild detergent.",
      bleach: "Avoid chlorine bleach.",
      drying: "Line dry, or tumble dry low.",
      ironing: "Low to medium heat if needed.",
      dryClean: "Not needed.",
    },
    tips: ["Wash with similar soft fabrics to reduce pilling."],
    avoid: ["Washing with rough items like denim or towels"],
  },
  {
    slug: "denim",
    name: "Denim",
    category: "Weaves & knits",
    careLevel: "Easy",
    summary:
      "A sturdy twill-woven cotton, often indigo-dyed and sometimes blended with elastane. Infrequent, cold washing keeps colour and fit.",
    characteristics: ["Durable twill weave", "Indigo dye bleeds and fades", "May contain stretch fibres", "Can shrink in hot water"],
    care: {
      washMethod: "Wash sparingly. Turn inside out, button up and machine wash on a gentle cycle with similar colours.",
      waterTemp: "Cold (30 °C).",
      detergent: "Detergent for darks; avoid optical brighteners.",
      bleach: "Avoid bleach unless intentionally lightening.",
      drying: "Line dry inside out to limit fading and shrinkage.",
      ironing: "Medium-hot iron inside out if needed.",
      dryClean: "Not needed.",
    },
    tips: ["Spot-clean small marks instead of doing a full wash.", "Wash raw denim separately for the first several washes."],
    avoid: ["Hot washes and high dryer heat", "Washing with light-coloured items"],
  },
  {
    slug: "velvet",
    name: "Velvet",
    category: "Weaves & knits",
    careLevel: "Delicate",
    summary:
      "A dense, short-pile fabric made from silk, cotton, viscose or polyester. The pile crushes easily, so moisture and pressure must be managed carefully.",
    characteristics: ["Soft, plush pile", "Crushes and marks easily", "Care depends on the base fibre", "Water can leave spots on silk or viscose velvet"],
    care: {
      washMethod: "Follow the label closely. Polyester velvet can often be hand washed; silk and viscose velvet should be dry cleaned.",
      waterTemp: "Cold, if washable.",
      detergent: "Mild detergent.",
      bleach: "Never bleach.",
      drying: "Hang to dry, pile side out. Do not wring or fold.",
      ironing: "Do not iron directly. Steam from the reverse side to lift the pile.",
      dryClean: "Recommended for most velvet garments.",
    },
    tips: ["Hang velvet rather than folding it.", "Brush the pile gently with a soft brush to restore it."],
    avoid: ["Direct ironing", "Crushing or folding while damp"],
  },
  {
    slug: "fleece",
    name: "Fleece",
    category: "Weaves & knits",
    careLevel: "Easy",
    summary:
      "A brushed polyester knit that is warm, light and quick-drying. Heat and fabric softener ruin its fluffy texture.",
    characteristics: ["Warm and lightweight", "Quick drying", "Pills with friction", "Heat flattens and melts the pile"],
    care: {
      washMethod: "Machine wash on a gentle cycle, inside out, with similar fabrics.",
      waterTemp: "Cold to lukewarm (30 °C).",
      detergent: "Liquid detergent; powder can leave residue in the pile.",
      bleach: "Avoid bleach.",
      drying: "Line dry or tumble dry on the lowest heat.",
      ironing: "Never iron.",
      dryClean: "Not needed.",
    },
    tips: ["Use a laundry bag designed to catch microfibres.", "Skip fabric softener to keep the pile fluffy."],
    avoid: ["High heat", "Fabric softener and dryer sheets"],
  },
];

export function getFabric(slug: string): Fabric | undefined {
  return FABRICS.find((fabric) => fabric.slug === slug);
}
