import type { NextConfig } from "next";

/**
 * GitHub Pages serwuje statyczne pliki spod ścieżki /<repo>, dlatego produkcyjny
 * build idzie w tryb `export` z basePath. Lokalny `npm run dev` zostaje bez
 * prefiksu — inaczej każdy adres w developmencie miałby /sd-design-system.
 *
 * Prefiks włącza zmienna GITHUB_PAGES ustawiana w workflow deployu.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const repo = "/sd-design-system";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // Własny loader dokleja basePath do plików z public/ — patrz src/lib/image-loader.ts.
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
  ...(isPages
    ? {
        output: "export" as const,
        basePath: repo,
        assetPrefix: repo,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
