/** @type {import('next').NextConfig} */
module.exports = { reactStrictMode: true, async redirects() { return [{ source: '/shop', destination: '/products', permanent: true }]; } };
