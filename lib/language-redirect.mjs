// Shared by the tiny inline browser script and unit tests. Direct localized
// links always win; only unprefixed entry pages negotiate a preferred language.
export function preferredPath({
  pathname,
  search = "",
  hash = "",
  userAgent = "",
  stored,
  seen,
  browserLanguages = [],
}) {
  if (
    /bot|crawler|spider|slurp|bingpreview|google-inspectiontool|lighthouse/i.test(
      userAgent,
    )
  )
    return null;
  const match = pathname.match(/^\/(privacy|terms)?\/?$/);
  if (!match) return null;
  const supported = ["en", "tr", "de", "fr", "es"];
  if (!supported.includes(stored) && seen) return null;
  const selected = supported.includes(stored)
    ? stored
    : browserLanguages
        .map((x) => x.toLowerCase().split("-")[0])
        .find((x) => supported.includes(x));
  if (!selected || selected === "en") return null;
  return "/" + selected + (match[1] ? "/" + match[1] : "") + search + hash;
}
