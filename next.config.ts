import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Página estática do Cronograma 4D (arquivos em public/cronograma-4d)
  async rewrites() {
    return [
      { source: "/cronograma-4d", destination: "/cronograma-4d/index.html" },    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com",
        port: "",
        pathname: "/**", // Permite qualquer caminho de imagem nesse host
      },
    ],
  },
};

export default nextConfig;