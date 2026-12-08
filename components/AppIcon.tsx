import type { CSSProperties } from "react";
import { iconFor, type App } from "@/lib/apps";

/**
 * The app's own icon as a still tile with a soft glow in the brand colour
 * behind it. The tile itself does not move: the motion happens inside the
 * logo. A second copy of the icon, masked down to one detail of the artwork
 * (the bolt, the flame, the star), is animated on top of it, so the bolt
 * strikes and the flame burns while the rest of the logo stays put. All
 * motion is CSS; without it the icon is simply shown.
 */
type Fx = {
  kind: "flash" | "flame" | "twinkle" | "pulse";
  /** centre and radii of the animated detail, in % of the icon */
  at: [x: number, y: number, rx: number, ry: number];
};
const FX: Record<string, Fx> = {
  hyathlete: { kind: "flash", at: [52, 52, 15, 25] },
  marpesia: { kind: "flame", at: [50, 23, 6, 8] },
  autonarrate: { kind: "pulse", at: [53, 57, 11, 13] },
  hilalia: { kind: "twinkle", at: [62.5, 37, 7, 7] },
  annura: { kind: "pulse", at: [50, 51, 12, 12] },
  foldbloom: { kind: "pulse", at: [50, 50, 14, 14] },
  hushloop: { kind: "pulse", at: [50, 51, 6, 22] },
  inkrelay: { kind: "twinkle", at: [29, 60, 8, 8] },
  nestledger: { kind: "twinkle", at: [67, 30, 8, 8] },
  qilto: { kind: "pulse", at: [50, 60, 7, 7] },
  signalseed: { kind: "pulse", at: [61, 28, 13, 13] },
  winkway: { kind: "pulse", at: [54, 47, 24, 11] },
  yumika: { kind: "twinkle", at: [67, 68, 12, 12] },
};

export default function AppIcon({
  app,
  className = "",
  decorative = false,
}: {
  app: App;
  className?: string;
  /** true where the app's name is already announced next to the icon */
  decorative?: boolean;
}) {
  const fx = FX[app.slug];
  return (
    <span className={`app-icon ${className}`.trim()}>
      <span className="app-icon-glow" aria-hidden="true" />
      <span className="app-icon-tilt">
        <span className="app-icon-tile">
          <img
            src={iconFor(app)}
            width={384}
            height={384}
            alt={`${app.name} app icon`}
            aria-hidden={decorative || undefined}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          {fx ? (
            <img
              className={`app-icon-fx fx-${fx.kind}`}
              src={iconFor(app)}
              width={384}
              height={384}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
              style={
                {
                  "--fx-x": `${fx.at[0]}%`,
                  "--fx-y": `${fx.at[1]}%`,
                  "--fx-rx": `${fx.at[2]}%`,
                  "--fx-ry": `${fx.at[3]}%`,
                  "--fx-base": `${fx.at[1] + fx.at[3]}%`,
                } as CSSProperties
              }
            />
          ) : null}
        </span>
      </span>
    </span>
  );
}
