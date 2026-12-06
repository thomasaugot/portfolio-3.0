import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./i18n/request.ts")

const nextConfig: NextConfig = {
  // a separate build folder for checks, so a verify build never touches the dev server's .next
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn-images-1.medium.com" },
      { protocol: "https", hostname: "miro.medium.com" },
    ],
  },
  serverExternalPackages: [
    "@google-analytics/data",
    "@grpc/grpc-js",
    "@grpc/proto-loader",
    "google-gax",
  ],
}

export default withNextIntl(nextConfig)
