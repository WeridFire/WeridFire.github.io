/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  reactStrictMode: true,

  // GitHub Pages serve file, non route. Senza questo l'export produrrebbe sia
  // `out/en.html` sia la cartella `out/en/`: due modi di risolvere "/en" che
  // convivono male. Con trailingSlash ogni route diventa `out/en/index.html`,
  // cioè il caso che qualunque host statico gestisce senza ambiguità.
  trailingSlash: true,

  // Serve solo a `next dev`: in produzione la root la gestisce public/index.html.
  // In fase di build Next avvisa che i redirect non finiscono nell'export: è atteso.
  async redirects() {
    return [{ source: '/', destination: '/en', permanent: false }];
  },
};

export default nextConfig;
