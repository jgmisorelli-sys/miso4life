import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { VitePWA } from 'vite-plugin-pwa'

import { execSync } from "node:child_process";

// Identificação do build: hash do commit + hora. Mostrada no app (rótulo
// "build xxxxxxx") para saber exatamente qual versão está rodando.
const BUILD_TIME = new Date().toISOString();
const BUILD_ID = (() => {
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return BUILD_TIME.replace(/D/g, "").slice(0, 12);
  }
})();

export default defineConfig({
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID), __BUILD_TIME__: JSON.stringify(BUILD_TIME) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      },
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'MISO4Life',
        short_name: 'MISO4Life',
        description:
          'Assistente pessoal para emagrecimento e qualidade de vida: alimentação, água, café, treinos e dietas.',
        theme_color: '#0f9d6b',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    port: 5175,
  },
  test: {
    environment: 'node',
    globals: true,
  },
})
