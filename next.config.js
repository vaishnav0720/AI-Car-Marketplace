console.log("DATABASE_URL from next.config.js:", process.env.DATABASE_URL);
console.log("DIRECT_URL from next.config.js:", process.env.DIRECT_URL);

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsHmrCache: false, // defaults to true
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ymqpkygmownybanldbpq.supabase.co",
      },
    ],
    domains: ["vmwjmtgjghagtemkmwtr.supabase.co"], // Add your Supabase domain here
  },

  async headers() {
    return [
      {
        source: "/embed",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-src 'self' https://roadsidecoder.created.app;",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;