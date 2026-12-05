/** Helper bahasa/URL ringan (tanpa data template) agar aman dipakai di client. */
export type Locale = "en" | "id";

const PUBLIC_PREFIXES = ["/membership", "/gen-ai", "/tools"];

/** Path publik sesuai bahasa: bahasa Indonesia berada di bawah /id. */
export function localePath(path: string, locale: Locale) {
  if (locale === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}

/** Apakah path ini punya versi bahasa (halaman publik)? */
export function isPublicPath(path: string) {
  return path === "/" || PUBLIC_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`));
}
