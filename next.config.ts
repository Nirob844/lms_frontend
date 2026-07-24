import type { NextConfig } from "next";

// Get backend URL from environment or use default
const backendUrl = process.env.NEXT_PUBLIC_API_ENDPOINT || 'https://www.backend.thewhiteeaglesacademy.com';

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: true,
  allowedDevOrigins: ['http://31.97.209.156', 'https://31.97.209.156'],
  // Rewrite API requests to backend to avoid CORS issues
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lms.pixelstack.cloud',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '5000',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/**',
      },
    ],
  },
  // async headers() {
  //   return [
  //     {
  //       source: '/api/video-proxy/:path*',
  //       headers: [
  //         {
  //           key: 'Access-Control-Allow-Origin',
  //           value: '*',
  //         },
  //         {
  //           key: 'Access-Control-Allow-Methods',
  //           value: 'GET, POST, PUT, DELETE, OPTIONS',
  //         },
  //         {
  //           key: 'Access-Control-Allow-Headers',
  //           value: 'Content-Type, Authorization',
  //         },
  //       ],
  //     },
  //   ];
  // },
};

export default nextConfig;
