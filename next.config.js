/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  redirects: async () => {
    return [
      {
        source: "/Home",
        destination: "/",
        permanent: true,
      },
    ];
  },

  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 2678400, // 31 days
  },
};

module.exports = nextConfig;
