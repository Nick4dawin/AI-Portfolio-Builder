/** @type {import('next').NextConfig} */
const nextConfig = {
    // Image optimization
    images: {
        domains: ['localhost'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    transpilePackages: [
        'sanity',
        '@portabletext/editor',
        '@portabletext/react',
        'next-sanity',
    ],
}

export default nextConfig
