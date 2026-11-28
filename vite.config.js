import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Política de seguridad de contenido (solo en la build: en desarrollo Vite usa scripts en línea para recargar en caliente).
// 'wasm-unsafe-eval' lo necesita el motor de física Rapier (WebAssembly); blob:/data: los usan three.js (texturas, vídeo) y el texto 3D (troika, que crea sus workers desde blob:).
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval' blob: https://gc.zgo.at",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.goatcounter.com",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self' data: blob: https://*.goatcounter.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ')

const securityMeta = {
  name: 'security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
  ],
}

export default defineConfig({
  // Se publica dentro del portfolio en /3d/ (https://jorge-calcerrada.expo.app/3d/)
  base: '/3d/',
  plugins: [react(), securityMeta],
  build: {
    // El chunk 3D (three + física) es grande por naturaleza; se carga aparte con barra de progreso
    chunkSizeWarningLimit: 2500,
  },
})
