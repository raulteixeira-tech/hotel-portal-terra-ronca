import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exporta o site como HTML estático (pasta `out/`) — pronto para Netlify.
  // Como não há backend/SSR ainda, isso é o caminho mais simples e robusto.
  output: "export",
  // Static export não usa o otimizador de imagens do servidor.
  images: { unoptimized: true },
};

export default nextConfig;
