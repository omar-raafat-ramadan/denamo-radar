import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    // cacheComponents disabled: root auth cookie hydration needs a stable dynamic layout
    // for hackathon velocity. Revisit when adopting full PPR/cache patterns.
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
    },
};

export default nextConfig;
