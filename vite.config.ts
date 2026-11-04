import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
const MB = process.env.OFFLINE_MB || '100'
export default defineConfig({
  base: './',
  define: { __OFFLINE_MB__: JSON.stringify(MB) },
  build: { chunkSizeWarningLimit: 4000 },
  plugins: [VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['icon.svg', 'icons/*.png'],
    manifest: {
      id: '/photo-to-text/', name: '写真から文字', short_name: '写真から文字',
      description: '写真の文字を読み取ります。Photo to Text: turn a photo of notes into text.',
      lang: 'ja', start_url: './', scope: './', display: 'standalone', orientation: 'portrait',
      background_color: '#f4f0ec', theme_color: '#7d8f78',
      icons: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: 'icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
        { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,mjs,css,html,svg,png,webmanifest,wasm,onnx,gz,json}'],
      globIgnores: ['assets/*.wasm'],
      maximumFileSizeToCacheInBytes: 60 * 1024 * 1024,
      navigateFallback: 'index.html', cleanupOutdatedCaches: true,
    },
  })],
})
