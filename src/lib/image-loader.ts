/**
 * Loader obrazów dla eksportu statycznego.
 *
 * GitHub Pages serwuje projekt spod /<repo>, a `next/image` nie dokleja
 * basePath do plików z `public/`. Zamiast prefiksować ścieżki w kilkudziesięciu
 * miejscach, robimy to raz tutaj — w developmencie prefiks jest pusty, więc
 * adresy zostają bez zmian.
 */
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") ? `${prefix}${src}` : src;
}
