/** Static export served from /axf on the portfolio. Output goes to ../../public/axf via tools/axf-app/build.sh */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/axf',
  trailingSlash: true,
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },
}

export default nextConfig
