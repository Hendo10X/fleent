/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "utfs.io", pathname: "/f/**" },
      { protocol: "https", hostname: "ufs.sh", pathname: "/f/**" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/register", destination: "/signup", permanent: false },
      { source: "/demo", destination: "/", permanent: false },
      { source: "/features/:page((?!opengraph-image).+)", destination: "/features", permanent: false },
      {
        source: "/dashboard/timer",
        destination: "/dashboard/focus",
        permanent: false,
      },
      { source: "/dashboard/ai", destination: "/dashboard", permanent: false },
      {
        source: "/dashboard/stats",
        destination: "/dashboard/digest",
        permanent: false,
      },
    ]
  },
}

export default nextConfig
