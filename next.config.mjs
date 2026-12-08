/** @type {import('next').NextConfig} */
const nextConfig = {
  // A syllabus is at most 4 MB, plus room for the rest of the request.
  experimental: {
    serverActions: { bodySizeLimit: "4.4mb" },
    // Thousands of icons in one file; only the ones in use should load.
    optimizePackageImports: ["@hugeicons/core-free-icons"],
  },
  serverExternalPackages: ["mammoth"],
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
