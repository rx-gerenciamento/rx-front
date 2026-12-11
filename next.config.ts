import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Páginas estáticas dos Cronogramas 4D (arquivos em public/<rota>)
  async rewrites() {
    return [
      { source: "/cronograma-4d", destination: "/cronograma-4d/index.html" },
      { source: "/cronograma4daef", destination: "/cronograma4daef/index.html" },
      { source: "/cronograma4dlea", destination: "/cronograma4dlea/index.html" },
    ];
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