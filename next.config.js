/** @type {import('next').NextConfig} */
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://maps.google.com https://maps.gstatic.com https://checkout.razorpay.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' data: https://maps.gstatic.com https://maps.google.com https://lh3.googleusercontent.com https://*.razorpay.com https://api.maptiler.com https://*.maptiler.com;
  font-src 'self' https://fonts.gstatic.com;
  frame-src https://maps.google.com https://checkout.razorpay.com;
  connect-src 'self' https://accounts.google.com https://www.googleapis.com https://api.razorpay.com https://api.maptiler.com https://*.maptiler.com;
`;

const headers = async () => [
  {
    source: '/(.*)',
    headers: [
      { key: 'Content-Security-Policy', value: ContentSecurityPolicy.replace(/\n/g, ' ') },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Permissions-Policy', value: 'geolocation=(self), microphone=()' }
    ]
  }
];

const nextConfig = {
  reactStrictMode: true,
  headers
};

module.exports = nextConfig;
