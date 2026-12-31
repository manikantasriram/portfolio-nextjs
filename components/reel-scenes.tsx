import type { CSSProperties } from "react";
import type { ReelScene } from "@/lib/content";

/**
 * Three small vector scenes, one per reel, each showing the technique behind that edit. They are
 * drawings, not footage. Every moving part reads --t (0 to 1, the position inside the clip), so
 * scrubbing the timeline scrubs the scene and nothing re-renders.
 */

/** Progress from 0 to 1 while --t moves from a to b. */
const ramp = (a: number, b: number) => `clamp(0, (var(--t) - ${a}) / ${(b - a).toFixed(3)}, 1)`;
/** 1 while --t is between a and b, else 0: a hard cut. */
const during = (a: number, b: number) =>
  `calc(clamp(0, (var(--t) - ${a}) * 1000, 1) * clamp(0, (${b} - var(--t)) * 1000, 1))`;
const at = (transform: string, origin = "135px 240px"): CSSProperties => ({ transform, transformOrigin: origin });

function Speaker({ shirt, headphones = false }: { shirt: string; headphones?: boolean }) {
  return (
    <>
      <path d="M18 480c0-74 38-104 88-114h58c50 10 88 40 88 114z" fill={shirt} />
      <path d="M112 318h46v44c-8 16-38 16-46 0z" fill="#b57a55" />
      <path d="M106 366c10 22 48 22 58 0l8 2c-10 34-64 34-74 0z" fill="#fff" opacity=".18" />
      <ellipse cx="135" cy="270" rx="46" ry="58" fill="#cf9168" />
      <path d="M89 292c4 34 22 48 46 48s42-14 46-48c-8 14-20 18-30 16-10-3-22-3-32 0-10 2-22-2-30-16z" fill="#2a1c17" />
      <path d="M84 266c-8-50 16-78 52-78 40 0 60 28 50 78-3-20-10-32-20-38-22 8-46 6-62-2-10 8-17 20-20 40z" fill="#1d1412" />
      <path d="M106 258q9-6 18 0M146 258q9-6 18 0" stroke="#1d1412" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="116" cy="271" r="3.6" fill="#1d1412" />
      <circle cx="155" cy="271" r="3.6" fill="#1d1412" />
      <path d="M124 312q11 7 22 0" stroke="#f3d9c8" strokeWidth="4" strokeLinecap="round" fill="none" />
      {headphones && (
        <>
          <path d="M82 268c-6-62 22-90 53-90s59 28 53 90" stroke="#16161a" strokeWidth="9" fill="none" />
          <rect x="72" y="256" width="20" height="42" rx="9" fill="#26262c" />
          <rect x="178" y="256" width="20" height="42" rx="9" fill="#26262c" />
        </>
      )}
    </>
  );
}

const Frame = ({ children, style, className }: { children: React.ReactNode; style?: CSSProperties; className?: string }) => (
  <svg viewBox="0 0 270 480" preserveAspectRatio="xMidYMid slice" className={className} style={style} focusable="false">
    {children}
  </svg>
);

/** Reel 1: the raw clip wipes to the finished one, then a punch-in and word-by-word captions. */
function BeforeAfter() {
  const wipe = ramp(0.08, 0.38);
  const captions: [string, number, number][] = [
    ["raw clip", 0.42, 0.58],
    ["punch-in", 0.58, 0.76],
    ["final cut", 0.76, 1.01],
  ];
  return (
    <>
      <Frame>
        <rect width="270" height="480" fill="#8d8c86" />
        <rect x="170" y="70" width="76" height="120" fill="#a9a8a1" />
        <path d="M208 70v120M170 130h76" stroke="#8d8c86" strokeWidth="4" />
        <rect y="400" width="270" height="80" fill="#7c7b75" />
        <g style={{ filter: "saturate(.35) contrast(.75) brightness(1.05)" }}>
          <g transform="translate(20 72) scale(.85)">
            <Speaker shirt="#6b7280" />
          </g>
        </g>
        <text x="18" y="404" fill="#18181b" className="scn-mono">RAW</text>
      </Frame>
      <Frame style={{ clipPath: `inset(0 calc((1 - ${wipe}) * 100%) 0 0)` }}>
        <defs>
          <linearGradient id="scn-a" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#1e3a8a" />
            <stop offset="1" stopColor="#0b1026" />
          </linearGradient>
        </defs>
        <rect width="270" height="480" fill="url(#scn-a)" />
        <g style={at(`translateX(calc(var(--t) * -34px))`)}>
          <circle cx="60" cy="130" r="86" fill="#3b82f6" opacity=".35" />
          <circle cx="240" cy="230" r="104" fill="#22d3ee" opacity=".2" />
          <path d="M-20 96 330 30" stroke="#7dd3fc" strokeWidth="5" opacity=".7" />
        </g>
        <g style={at(`scale(calc(1 + .24 * clamp(0, (var(--t) - .58) * 1000, 1)))`, "135px 270px")}>
          <Speaker shirt="#111827" />
        </g>
        {captions.map(([word, a, b]) => (
          <g key={word} style={{ opacity: during(a, b) }}>
            <rect x="45" y="352" width="180" height="44" rx="10" fill="#facc15" />
            <text x="135" y="382" textAnchor="middle" fill="#0a0a0a" className="scn-cap">{word}</text>
          </g>
        ))}
      </Frame>
      <span className="scn-wipe" style={{ left: `calc(${wipe} * 100%)`, opacity: `calc(1 - ${ramp(0.36, 0.4)})` }} />
    </>
  );
}

/** Reel 2: kinetic titles, a chart that draws itself and a callout, in the order of the edit. */
function Explainer() {
  const words: [string, number, number][] = [
    ["HOOK", -0.1, 0.3],
    ["SHOW", 0.3, 0.68],
    ["PAYOFF", 0.68, 1.1],
  ];
  return (
    <Frame>
      <defs>
        <linearGradient id="scn-b" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#0f766e" />
          <stop offset="1" stopColor="#042f2e" />
        </linearGradient>
      </defs>
      <rect width="270" height="480" fill="url(#scn-b)" />
      <path d="M0 80h270M0 160h270M0 240h270M0 320h270M0 400h270M54 0v480M108 0v480M162 0v480M216 0v480" stroke="#5eead4" strokeOpacity=".13" />
      {words.map(([word, a, b]) => (
        <text key={word} x="24" y="100" fill="#f0fdfa" className="scn-title"
          style={{ opacity: during(a, b), transform: `translateY(calc((1 - ${ramp(a, a + 0.08)}) * 26px))` }}>
          {word}
        </text>
      ))}
      <rect x="24" y="112" height="7" width="150" rx="3.5" fill="#fbbf24" style={at(`scaleX(${ramp(0.04, 0.2)})`, "24px 115px")} />
      {[74, 112, 94, 150].map((h, i) => (
        <rect key={h} x={34 + i * 52} y={352 - h} width="34" height={h} rx="6" fill={i === 3 ? "#fbbf24" : "#2dd4bf"}
          style={at(`scaleY(${ramp(0.18 + i * 0.08, 0.36 + i * 0.08)})`, "0 352px")} />
      ))}
      <path d="M24 352h222" stroke="#99f6e4" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 262 102 222 154 236 206 180" pathLength="1" fill="none" stroke="#f0fdfa" strokeWidth="5"
        strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" style={{ strokeDashoffset: `calc(1 - ${ramp(0.4, 0.66)})` }} />
      <g style={{ ...at(`scale(${ramp(0.66, 0.74)})`, "206px 180px") }}>
        <circle cx="206" cy="180" r="9" fill="#fbbf24" stroke="#042f2e" strokeWidth="3" />
        <path d="M206 172V150" stroke="#fbbf24" strokeWidth="3" />
        <rect x="150" y="122" width="96" height="30" rx="8" fill="#fbbf24" />
        <text x="198" y="142" textAnchor="middle" fill="#042f2e" className="scn-mono">callout</text>
      </g>
      <g style={{ transform: `translateX(calc((1 - ${ramp(0.1, 0.24)}) * -260px))` }}>
        <rect x="0" y="372" width="190" height="34" fill="#042f2e" />
        <rect x="0" y="372" width="6" height="34" fill="#fbbf24" />
        <text x="20" y="394" fill="#ccfbf1" className="scn-mono">lower third</text>
      </g>
    </Frame>
  );
}

const WAVE = [10, 22, 34, 18, 40, 28, 14, 36, 44, 24, 16, 38, 30, 12, 26, 42, 20, 32];

/** Reel 3: flat footage picks up a warm grade while the colour wheels and audio move. */
function Grade() {
  const g = ramp(0.08, 0.62);
  return (
    <>
      <Frame style={{ filter: `saturate(calc(.28 + 1.02 * ${g})) contrast(calc(.68 + .4 * ${g})) brightness(calc(1.16 - .14 * ${g}))` }}>
        <defs>
          <linearGradient id="scn-c" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#c2612c" />
            <stop offset="1" stopColor="#26100c" />
          </linearGradient>
        </defs>
        <rect width="270" height="480" fill="url(#scn-c)" />
        <circle cx="216" cy="92" r="60" fill="#fdba74" opacity=".35" />
        <circle cx="216" cy="92" r="26" fill="#ffedd5" />
        <rect x="0" y="150" width="74" height="7" fill="#7c2d12" />
        <path d="M12 150V112h10v38zM26 150v-50h12v50zM42 150v-34h9v34z" fill="#fdba74" opacity=".6" />
        <Speaker shirt="#7f1d1d" headphones />
        <path d="M270 340 208 330" stroke="#0c0a09" strokeWidth="8" />
        <rect x="176" y="312" width="40" height="28" rx="13" fill="#1c1917" transform="rotate(8 196 326)" />
      </Frame>
      <Frame>
        <rect x="14" y="326" width="242" height="84" rx="14" fill="#0a0a0a" opacity=".82" />
        {[
          [52, "#60a5fa", -9, 7],
          [108, "#f472b6", 6, -8],
          [164, "#fbbf24", 10, -5],
        ].map(([x, color, dx, dy]) => (
          <g key={x}>
            <circle cx={x} cy="368" r="22" fill="none" stroke={color as string} strokeWidth="4" strokeOpacity=".75" />
            <path d={`M${Number(x) - 22} 368h44M${x} 346v44`} stroke="#fff" strokeOpacity=".16" />
            <circle cx={x} cy="368" r="5" fill="#fff" style={{ transform: `translate(calc(${g} * ${dx}px), calc(${g} * ${dy}px))` }} />
          </g>
        ))}
        {WAVE.slice(0, 9).map((h, i) => (
          <rect key={i} x={198 + i * 5.6} y={368 - h / 2} width="3" height={h} rx="1.5" fill="#4ade80"
            style={at(`scaleY(calc(.35 + .65 * sin(var(--t) * ${22 + i * 3}) * sin(var(--t) * ${22 + i * 3})))`, "0 368px")} />
        ))}
      </Frame>
    </>
  );
}

const scenes: Record<ReelScene, () => React.ReactNode> = { wipe: BeforeAfter, motion: Explainer, grade: Grade };

/** `t` freezes the scene (thumbnails); without it the scene follows the --t it inherits. */
export function Scene({ kind, t }: { kind: ReelScene; t?: number }) {
  const Drawing = scenes[kind];
  return (
    <span className="scn" style={t === undefined ? undefined : ({ "--t": t } as CSSProperties)} aria-hidden="true">
      <Drawing />
    </span>
  );
}
