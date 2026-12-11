import type { NextConfig } from "next";

// Auf GitHub Pages liegt die Seite unter /mein-lerntagebuch.
// Der Deploy-Workflow setzt dafür NEXT_PUBLIC_BASE_PATH; lokal bleibt er leer.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Statischer Export nach ./out – nötig für GitHub Pages.
  // (cacheComponents/partialPrefetching werden vom Export nicht unterstützt.)
  output: "export",
  basePath,
  trailingSlash: true,
};

export default nextConfig;
