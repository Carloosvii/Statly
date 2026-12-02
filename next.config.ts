import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en /Statly; el flujo de despliegue pasa esa ruta.
// En local queda vacío y la app corre en la raíz.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Sitio estático: GitHub Pages sólo sirve archivos, no corre un servidor.
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // La optimización de imágenes necesita servidor; en estático se sirven tal cual.
    unoptimized: true,
  },
};

export default nextConfig;
