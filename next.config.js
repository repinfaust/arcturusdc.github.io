/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/apps/stea/dialledmtb-riders',
        destination: '/apps/stea/dialled-mtb/riders',
        permanent: true,
      },
      // cvs/ is on Vercel's default ignore list, so the route moved to cv-library (D-SITE-032)
      {
        source: '/apps/stea/career/cvs',
        destination: '/apps/stea/career/cv-library',
        permanent: true,
      },
      // Short link for Orbit outreach (D-SITE-106). Exact path only: /orbit/demo/* serves the demo bundles.
      {
        source: '/orbit',
        destination: '/apps/stea/orbit',
        permanent: true,
      },
      // The older STEa + Orbit overview told a different product story (D-SITE-123)
      {
        source: '/apps/stea/orbit/overview',
        destination: '/apps/stea/orbit',
        permanent: true,
      },
      // Art Atlas is public; it moved out of the signed-in STEa area (D-SITE-078)
      {
        source: '/apps/stea/art-atlas/:path*',
        destination: '/portfolio/art-atlas/:path*',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // D-SITE-098 (amended): adult-review route live on production — unlinked,
      // noindex (see headers), draft-labelled in the UI. Still gated for children.
      {
        source: '/apps/assumezero/ukraine',
        destination: '/games/truthnet/index.html',
      },
      {
        source: '/games/truthnet',
        destination: '/games/truthnet/index.html',
      },
      {
        source: '/stea/:path*',
        destination: '/apps/stea/:path*',
      },
      // Ducks Crossing: an unlisted game, served as static files (D-SITE-135)
      {
        source: '/apps/ducks-crossing',
        destination: '/apps/ducks-crossing/index.html',
      },
      // Client design concepts: self-contained Claude Design exports served as static files (D-SITE-029)
      {
        source: '/apps/pmr/concept',
        destination: '/apps/pmr/concept.html',
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/apps/assumezero/ukraine',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
        ]
      },
      {
        // Unlisted (D-SITE-135)
        source: '/apps/ducks-crossing/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
      },
      {
        // Unlisted client concepts are not for search engines (D-SITE-029)
        source: '/apps/pmr/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
      }
    ];
  },
  
  // Ensure API routes are not statically optimized
  experimental: {
    serverComponentsExternalPackages: ['stripe'],
    outputFileTracingIncludes: {
      '/apps/stea/paygo/runtime/[...asset]': ['./src/app/apps/stea/paygo/_runtime/**/*'],
    },
  },
  
  // Ensure stripe is properly resolved
  webpack: (config) => {
    // Don't externalize stripe - let webpack bundle it
    return config;
  }
};

module.exports = nextConfig;
