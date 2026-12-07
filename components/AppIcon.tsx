import { iconFor, type App } from "@/lib/apps";

/**
 * The app's own icon as a floating tile: a soft glow in the brand colour
 * behind it, a slow 3D rock, and a light sweep across the glass. All motion is
 * CSS; without it the icon is simply shown.
 */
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
          <span className="app-icon-sheen" aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}
