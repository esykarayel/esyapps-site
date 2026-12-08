import type { CSSProperties } from "react";
import { themeVars, type App } from "@/lib/apps";
import type { Language } from "@/lib/content";
import AppIcon from "@/components/AppIcon";

type Props = {
  app: App;
  lang: Language;
  index: number;
  status: string;
  open: string;
  compact?: boolean;
};
export default function AppCard({
  app,
  lang,
  index,
  status,
  open,
  compact,
}: Props) {
  return (
    <li
      className={compact ? "app-slide compact" : "app-slide"}
      style={{ "--i": index, "--back": app.theme[2] } as CSSProperties}
    >
      <a
        className="app-card"
        href={`/${app.slug}`}
        style={themeVars(app) as CSSProperties}
        data-spot
        draggable={false}
      >
        <span className="card-head">
          <span className={`status status-${app.status}`}>{status}</span>
          <span className="card-num" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </span>
        <span className="card-art">
          <AppIcon app={app} decorative />
        </span>
        <span className="card-body">
          <span className="card-cat">{app.category[lang]}</span>
          <strong className="card-name">{app.name}</strong>
          <span className="card-tag">{app.tagline[lang]}</span>
          <span className="card-open">
            {open} <span aria-hidden="true">→</span>
          </span>
        </span>
      </a>
    </li>
  );
}
