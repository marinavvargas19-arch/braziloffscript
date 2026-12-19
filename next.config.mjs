/** @type {import('next').NextConfig} */
const nextConfig = {
  // Each language has its own root layout (so <html lang> is right on the server);
  // global-not-found.jsx renders 404s for URLs that match none of them.
  experimental: { globalNotFound: true },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "braziloffscript.com" },
    ],
  },
  async redirects() {
    return [
      // Old /destinations/<slug> pages were thin duplicates with no internal links;
      // the full destination content lives on /tours/<slug>.
      { source: "/destinations/:slug", destination: "/tours/:slug", permanent: true },
      { source: "/:lang(es|pt|fr|it)/destinations/:slug", destination: "/:lang/tours/:slug", permanent: true },
      // Old site URLs reported as 404 in Google Search Console
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/nossos-roteiros", destination: "/pt/tours", permanent: true },
      { source: "/nature-and-wildlife", destination: "/journeys/the-explorer", permanent: true },
      { source: "/family-journeys", destination: "/journeys", permanent: true },
      { source: "/start-your-journey", destination: "/start", permanent: true },
      { source: "/honeymoons", destination: "/tours/honeymoon-brazil", permanent: true },
      { source: "/blog-list", destination: "/blog", permanent: true },
      { source: "/art-and-culture", destination: "/journeys/beyond-the-obvious", permanent: true },
      {
        source: "/tours/rio-and-the-green-coast-7-days",
        destination: "/tours/rio",
        permanent: true,
      },
      {
        source: "/tours/bahia-deep-dive-9-days",
        destination: "/tours/bahia",
        permanent: true,
      },
      {
        source: "/tours/amazon-immersion-6-days",
        destination: "/tours/amazon",
        permanent: true,
      },
      {
        source: "/tours/pantanal-wildlife-8-days",
        destination: "/tours/pantanal",
        permanent: true,
      },
      {
        source: "/tours/jalapao-expedition-7-days",
        destination: "/tours/jalapao",
        permanent: true,
      },
      {
        source: "/tours/foz-iguacu-extended-5-days",
        destination: "/tours/foz",
        permanent: true,
      },
      {
        source: "/tours/fernando-de-noronha-7-days",
        destination: "/tours/noronha",
        permanent: true,
      },
      {
        source: "/tours/noronha-escape-5-days",
        destination: "/tours/noronha",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
