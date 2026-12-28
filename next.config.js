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
      {
        source: "/static/misc/og.png",
        destination: "/static/images/og.png",
        permanent: true,
      },
      {
        source: "/static/images/Pfp.jpeg",
        destination: "/static/images/profile.jpeg",
        permanent: true,
      },
      {
        source: "/static/logos/logo_no_text.png",
        destination: "/static/images/logo-no-text.png",
        permanent: true,
      },
      {
        source: "/static/projects/Aurielle-Jewellers-Shot.webp",
        destination: "/static/images/projects/aurielle-jewellery.webp",
        permanent: true,
      },
      {
        source: "/static/projects/Zestymint-Shot.webp",
        destination: "/static/images/projects/zestymint.webp",
        permanent: true,
      },
      {
        source: "/static/projects/Apex-VPS-Shots.webp",
        destination: "/static/images/projects/apex-vps.webp",
        permanent: true,
      },
      {
        source: "/static/projects/Axel-Shot.webp",
        destination: "/static/images/projects/axel.webp",
        permanent: true,
      },
      {
        source: "/static/projects/Layers-Editor-Shot.webp",
        destination: "/static/images/projects/layers-editor.webp",
        permanent: true,
      },
      {
        source: "/static/projects/Nexcy-Shot.webp",
        destination: "/static/images/projects/nexcy.webp",
        permanent: true,
      },
      {
        source: "/static/projects/Opsync-Shot.webp",
        destination: "/static/images/projects/opsync.webp",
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
