/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. Esto va en la raíz del objeto, NO dentro de images
  output: 'export',

  images: {
    // 2. Esto permite usar imágenes de Sanity
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
    ],
    // 3. Esto es obligatorio para que funcione en Firebase Hosting
    unoptimized: true,
  },
};

module.exports = nextConfig;