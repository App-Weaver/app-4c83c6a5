export type SymbolKind = "wash" | "handwash" | "bleach" | "bleach-oxygen" | "tumble" | "line-dry" | "flat-dry" | "iron" | "dryclean";

type Props = { kind: SymbolKind; dots?: number; crossed?: boolean; label?: string; temp?: string };

function Dots({ count, cx, cy }: { count: number; cx: number; cy: number }) {
  const spacing = 7;
  const start = cx - ((count - 1) * spacing) / 2;
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <circle key={i} cx={start + i * spacing} cy={cy} r={2.2} fill="currentColor" />
      ))}
    </>
  );
}

export default function CareSymbol({ kind, dots = 0, crossed = false, label, temp }: Props) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={label} className="h-14 w-14 text-stone-800" fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="round">
      {(kind === "wash" || kind === "handwash") && (
        <>
          <path d="M8 22 L14 52 H50 L56 22" />
          <path d="M8 22 C16 28 20 16 28 22 C36 28 40 16 48 22 C52 25 54 23 56 22" />
          {kind === "handwash" ? <path d="M26 42 C28 34 36 34 38 38 M30 42 V34" strokeWidth={2.5} /> : null}
          {temp ? (
            <text x="32" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" stroke="none">{temp}</text>
          ) : null}
          {dots ? <Dots count={dots} cx={32} cy={40} /> : null}
        </>
      )}
      {(kind === "bleach" || kind === "bleach-oxygen") && (
        <>
          <path d="M32 10 L56 52 H8 Z" />
          {kind === "bleach-oxygen" ? <path d="M26 48 L34 24 M32 48 L40 24" strokeWidth={2.5} /> : null}
        </>
      )}
      {(kind === "tumble" || kind === "line-dry" || kind === "flat-dry") && (
        <>
          <rect x="10" y="10" width="44" height="44" />
          {kind === "tumble" ? <circle cx="32" cy="32" r="15" /> : null}
          {kind === "tumble" && dots ? <Dots count={dots} cx={32} cy={32} /> : null}
          {kind === "line-dry" ? <path d="M10 18 C20 28 44 28 54 18" /> : null}
          {kind === "flat-dry" ? <path d="M18 32 H46" /> : null}
        </>
      )}
      {kind === "iron" && (
        <>
          <path d="M10 48 H54 C54 34 48 24 36 24 H22 C20 24 18 26 18 30 V36 C14 38 10 42 10 48 Z" />
          <path d="M22 24 V18 H44" />
          {dots ? <Dots count={dots} cx={36} cy={40} /> : null}
        </>
      )}
      {kind === "dryclean" && (
        <>
          <circle cx="32" cy="32" r="20" />
          <text x="32" y="38" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor" stroke="none">P</text>
        </>
      )}
      {crossed ? <path d="M10 10 L54 54 M54 10 L10 54" strokeWidth={3} /> : null}
    </svg>
  );
}
