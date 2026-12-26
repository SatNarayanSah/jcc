import type { NextConfig } from 'next';

const dev = process.env.NODE_ENV === 'development';

const csp = (framedBy: string) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  `connect-src 'self'${dev ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${framedBy}`,
].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  // These two stop the development server from writing AGENTS.md into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [
      {
        // API replies bring their own security headers.
        source: '/((?!api/v1/).*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp("'none'") },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      // The website editor shows this page in a frame. A later rule wins.
      { source: '/admin/preview', headers: [{ key: 'Content-Security-Policy', value: csp("'self'") }] },
      {
        source: '/admin/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      },
    ];
  },
};
export default config;
