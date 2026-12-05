/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // gera um site estático na pasta /out (rápido e barato de hospedar)
  images: { unoptimized: true },
};
export default nextConfig;
