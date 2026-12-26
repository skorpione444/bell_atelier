const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Use SWC minification for faster builds and smaller bundles
  swcMinify: true,
  // Optimize package imports for better tree-shaking
  experimental: {
    optimizePackageImports: ['framer-motion', 'motion'],
  },
  images: {
    // WebP only: AVIF takes 20-40s to encode at these sizes, stalling first views
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year cache
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // Enable compression
  compress: true,
  // Disable source maps in production for smaller builds
  productionBrowserSourceMaps: false,
};

module.exports = withBundleAnalyzer(nextConfig);

