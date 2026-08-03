import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
      cleanupOutdatedCaches: true,
      skipWaiting: true,
      clientsClaim: true,
    },
      includeAssets: ['favicon.ico'],
      manifest: {
        name: 'GitaPath — Bhagavad Gita',
        short_name: 'GitaPath',
        description: 'Read Bhagavad Gita with Sanskrit, Hindi and English translations',
        theme_color: '#2d5a3d',
        background_color: '#f5f0e8',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
  {
    src: '/icons/manifest-icon-192.maskable.png',
    sizes: '192x192',
    type: 'image/png',
    purpose: 'any'
  },
  {
    src: '/icons/manifest-icon-192.maskable.png',
    sizes: '192x192',
    type: 'image/png',
    purpose: 'maskable'
  },
  {
    src: '/icons/manifest-icon-512.maskable.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'any'
  },
  {
    src: '/icons/manifest-icon-512.maskable.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'maskable'
  }
]
        
        
      }
    })
  ],
})