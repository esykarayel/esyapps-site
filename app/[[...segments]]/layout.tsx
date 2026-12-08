import type { CSSProperties } from "react";
import { Inter, Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import { appBySlug, themeVars } from "@/lib/apps";
import { route } from "@/lib/content";
import { preferredPath } from "@/lib/language-redirect.mjs";
import "../globals.css";
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const negotiate = `(()=>{try{const f=${preferredPath.toString()};const target=f({pathname:location.pathname,search:location.search,hash:location.hash,userAgent:navigator.userAgent,stored:localStorage.getItem('esyapps-language'),seen:sessionStorage.getItem('esyapps-visited'),browserLanguages:navigator.languages||[navigator.language]});sessionStorage.setItem('esyapps-visited','1');if(target)location.replace(target)}catch{}})()`;
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ segments?: string[] }>;
}) {
  const r = route((await params).segments);
  if (!r) notFound();
  const app = r.kind === "app" ? appBySlug(r.slug) : undefined;
  return (
    <html
      lang={r.lang}
      className={`${inter.variable} ${fraunces.variable}${app ? " themed" : ""}`}
      style={app ? (themeVars(app) as CSSProperties) : undefined}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* App pages are English-only and never negotiate a language. */}
        {r.kind === "site" ? (
          <script dangerouslySetInnerHTML={{ __html: negotiate }} />
        ) : null}
      </head>
      <body>{children}</body>
    </html>
  );
}
