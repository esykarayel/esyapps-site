import type { CSSProperties, ReactNode } from "react";
import type { Visual } from "@/lib/apps";

// Abstract, animated emblem per app. Colours come from the surrounding theme
// (--a / --a2); every animation is CSS so it stops under reduced motion.
const f = (n: number) => Math.round(n * 100) / 100;
const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))] as const;
};
const arc = (cx: number, cy: number, r: number, from: number, to: number) => {
  const [x1, y1] = polar(cx, cy, r, from);
  const [x2, y2] = polar(cx, cy, r, to);
  return `M${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};
const delay = (s: number) => ({ animationDelay: `${f(s)}s` }) as CSSProperties;

const motifs: Record<Visual, () => ReactNode> = {
  film: () => (
    <>
      <rect
        className="sn"
        x="62"
        y="26"
        width="132"
        height="92"
        rx="14"
        transform="rotate(8 128 72)"
      />
      <rect
        className="sn"
        x="50"
        y="30"
        width="132"
        height="92"
        rx="14"
        transform="rotate(-5 116 76)"
      />
      <rect className="fs sa" x="54" y="34" width="132" height="92" rx="14" />
      <path className="fb m-breathe" d="M108 62l30 18-30 18z" />
      <circle className="fa" cx="70" cy="50" r="4" />
      <g className="sa" strokeWidth="5">
        {Array.from({ length: 19 }, (_, i) => {
          const h = 8 + Math.abs(Math.sin(i * 1.7) * 26);
          return (
            <path
              key={i}
              className={`m-eq${i > 11 ? " dim" : ""}`}
              style={delay(-i * 0.13)}
              d={`M${30 + i * 10} ${f(166 - h / 2)}v${f(h)}`}
            />
          );
        })}
      </g>
      <path className="sb m-scan" d="M30 142v48" strokeWidth="2" />
      <rect className="fn" x="58" y="204" width="124" height="16" rx="8" />
      <rect className="fb" x="64" y="208" width="34" height="8" rx="4" />
      <rect className="fd" x="104" y="208" width="46" height="8" rx="4" />
      <rect className="fd" x="156" y="208" width="20" height="8" rx="4" />
    </>
  ),
  pulse: () => (
    <>
      <circle className="sn" cx="120" cy="120" r="92" />
      <path className="sb" d={arc(120, 120, 92, 0, 250)} strokeWidth="5" />
      <circle className="sn" cx="120" cy="120" r="72" strokeDasharray="2 9" />
      <path
        className="sn"
        d="M22 122h54l10-34 15 72 16-98 15 82 9-22h77"
        strokeWidth="4"
      />
      <path
        className="sa m-trace"
        pathLength={1}
        d="M22 122h54l10-34 15 72 16-98 15 82 9-22h77"
        strokeWidth="4"
      />
      <g className="m-breathe">
        <circle className="fa" cx="120" cy="196" r="5" />
      </g>
      <rect className="fn" x="88" y="26" width="64" height="8" rx="4" />
    </>
  ),
  cycle: () => (
    <>
      <path className="sa" d={arc(120, 120, 86, 6, 84)} strokeWidth="10" />
      <path
        className="sb"
        d={arc(120, 120, 86, 96, 174)}
        strokeWidth="10"
        opacity=".85"
      />
      <path
        className="sa"
        d={arc(120, 120, 86, 186, 264)}
        strokeWidth="10"
        opacity=".5"
      />
      <path
        className="sb"
        d={arc(120, 120, 86, 276, 354)}
        strokeWidth="10"
        opacity=".35"
      />
      <circle
        className="sn m-spin rev"
        cx="120"
        cy="120"
        r="62"
        strokeDasharray="3 10"
      />
      <g className="m-spin slow">
        <circle className="fw" cx="120" cy="34" r="9" />
        <circle className="sa" cx="120" cy="34" r="15" opacity=".5" />
      </g>
      <g className="m-breathe">
        <circle className="fs sa" cx="120" cy="120" r="34" />
        <path className="fb" d="M120 100a20 20 0 1 0 0 40 14 20 0 0 1 0-40z" />
      </g>
    </>
  ),
  yarn: () => (
    <>
      <circle className="fs sa" cx="98" cy="136" r="64" strokeWidth="3" />
      <g className="sa" opacity=".8">
        <path d="M40 112c34-22 86-18 116 16" />
        <path d="M36 136c40-20 88-10 122 22" />
        <path d="M44 166c36-14 70-8 96 16" />
        <path d="M70 80c-14 36-6 86 30 118" opacity=".6" />
        <path d="M104 72c-18 40-10 90 22 122" opacity=".6" />
        <path d="M134 84c-12 32-6 66 14 92" opacity=".6" />
      </g>
      <path
        className="sa m-wiggle"
        d="M150 174c22 22 40 6 34-12s-30-8-22 12 44 30 60 20"
        strokeWidth="3"
      />
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}${c}`}
            className={(r * 3 + c) % 4 === 0 ? "fb m-blink" : "fn"}
            style={delay((r + c) * 0.5)}
            x={150 + c * 24}
            y={26 + r * 24}
            width="20"
            height="20"
            rx="5"
          />
        )),
      )}
    </>
  ),
  weave: () => {
    const strands = [
      ["sa", "M24 60C84 60 84 180 120 180S168 60 216 60"],
      ["sb", "M24 120C74 120 84 60 120 60S166 180 216 180"],
      ["sw", "M24 180C80 180 90 120 120 120S170 120 216 120"],
    ];
    return (
      <>
        {strands.map(([c, d], i) => (
          <g key={c}>
            <path className="cut" d={d} strokeWidth="16" />
            <path className={c} d={d} strokeWidth="5" opacity=".3" />
            <path
              className={`${c} m-flow`}
              style={delay(-i * 1.1)}
              pathLength={1}
              d={d}
              strokeWidth="5"
            />
          </g>
        ))}
        {[60, 120, 180].map((y) => (
          <g key={y}>
            <circle className="fs sn" cx="24" cy={y} r="9" strokeWidth="3" />
            <circle className="fs sn" cx="216" cy={y} r="9" strokeWidth="3" />
          </g>
        ))}
        <circle className="fa" cx="24" cy="60" r="4" />
        <circle className="fb" cx="24" cy="120" r="4" />
        <circle className="fa" cx="216" cy="60" r="4" />
        <circle className="fb" cx="216" cy="180" r="4" />
      </>
    );
  },
  line: () => {
    const d = "M40 200V120H80V40H160V80H120V160H200V200H160";
    return (
      <>
        {[0, 1, 2, 3, 4].flatMap((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <circle
              key={`${r}${c}`}
              className="fn"
              cx={40 + c * 40}
              cy={40 + r * 40}
              r="5"
            />
          )),
        )}
        <path className="sa" d={d} strokeWidth="9" opacity=".18" />
        <path className="sa m-draw" pathLength={1} d={d} strokeWidth="9" />
        <circle className="fb" cx="40" cy="200" r="12" />
        <circle className="sb m-ping" cx="40" cy="200" r="12" />
        <circle className="fs sb" cx="160" cy="200" r="11" strokeWidth="4" />
        <path
          className="fb m-blink"
          d="M200 26l4.2 8.6 9.5 1.4-6.9 6.7 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.9-6.7 9.5-1.4z"
        />
      </>
    );
  },
  bloom: () => {
    const flowers: [number, number, number, string][] = [
      [56, 176, 15, "fa"],
      [104, 92, 19, "fb"],
      [168, 140, 17, "fa"],
      [190, 56, 13, "fb"],
      [52, 60, 11, "fa"],
    ];
    const d = "M56 176C70 130 80 110 104 92S150 110 168 140 196 100 190 56";
    return (
      <>
        <path className="sn" d={d} strokeWidth="3" strokeDasharray="1 9" />
        <path className="sw m-flow" pathLength={1} d={d} strokeWidth="5" />
        {flowers.map(([x, y, r, c], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="m-bloom" style={delay(i * 0.6)}>
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const [px, py] = polar(0, 0, r, deg);
                return (
                  <circle
                    key={deg}
                    className={c}
                    cx={px}
                    cy={py}
                    r={f(r * 0.62)}
                    opacity=".75"
                  />
                );
              })}
              <circle className="fw" r={f(r * 0.45)} />
            </g>
          </g>
        ))}
        <path className="sn" d="M20 216h200" strokeWidth="3" />
      </>
    );
  },
  ring: () => (
    <>
      {Array.from({ length: 52 }, (_, i) => {
        const [x1, y1] = polar(120, 120, 84, i * (360 / 52));
        const [x2, y2] = polar(120, 120, 102, i * (360 / 52));
        return (
          <path
            key={i}
            className={i < 37 ? "sa m-tick" : "sn"}
            style={i < 37 ? delay(i * 0.07) : undefined}
            d={`M${x1} ${y1}L${x2} ${y2}`}
            strokeWidth="5"
          />
        );
      })}
      <circle className="sn" cx="120" cy="120" r="62" strokeWidth="8" />
      <path className="sb" d={arc(120, 120, 62, 0, 230)} strokeWidth="8" />
      <circle className="sn" cx="120" cy="120" r="42" strokeWidth="8" />
      <path
        className="sa"
        d={arc(120, 120, 42, 0, 140)}
        strokeWidth="8"
        opacity=".8"
      />
      <g className="m-breathe">
        <circle className="fa" cx="120" cy="120" r="14" />
      </g>
    </>
  ),
  crescent: () => (
    <>
      <path
        className="fa m-float"
        d="M150 44a62 62 0 1 0 44 96 50 50 0 1 1-44-96z"
      />
      {[
        [56, 52, 5],
        [96, 30, 3],
        [36, 112, 3.5],
        [204, 60, 4],
        [182, 28, 2.5],
      ].map(([x, y, r], i) => (
        <path
          key={i}
          className="fw m-blink"
          style={delay(i * 0.7)}
          d={`M${x} ${y - r * 2}l${r * 0.5} ${r * 1.5} ${r * 1.5} ${r * 0.5}-${r * 1.5} ${r * 0.5}-${r * 0.5} ${r * 1.5}-${r * 0.5}-${r * 1.5}-${r * 1.5}-${r * 0.5} ${r * 1.5}-${r * 0.5}z`}
        />
      ))}
      <path
        className="sn"
        d={arc(120, 262, 98, -62, 62)}
        strokeWidth="3"
        strokeDasharray="2 8"
      />
      <path
        className="sb m-flow"
        pathLength={1}
        d={arc(120, 262, 98, -62, 62)}
        strokeWidth="5"
      />
      <path className="sb" d="M22 216h196" strokeWidth="3" />
      <path
        className="fs sb"
        d="M96 216v-26a24 24 0 0 1 48 0v26"
        strokeWidth="3"
      />
    </>
  ),
};

export default function Motif({
  visual,
  className = "",
}: {
  visual: Visual;
  className?: string;
}) {
  return (
    <svg
      className={`motif motif-${visual} ${className}`}
      viewBox="0 0 240 240"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      aria-hidden="true"
    >
      {motifs[visual]()}
    </svg>
  );
}
