import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import path from 'path';

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    output: 'standalone',
    // Silence workspace root detection warning caused by parent pnpm-lock.yaml
    outputFileTracingRoot: path.join(__dirname),
    images: {
      unoptimized: true,
    },
  };
}
