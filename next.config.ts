/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Essencial para apps mobile
  images: {
    unoptimized: true, // Necessário para exportação estática
  },
};

export default nextConfig;