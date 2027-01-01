import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const verificationToken = (env.VITE_GOOGLE_SITE_VERIFICATION || '').trim()

  return {
    plugins: [
      react(),
      {
        name: 'google-site-verification-meta',
        transformIndexHtml(html) {
          if (!verificationToken) return html
          const safeToken = verificationToken.replace(/"/g, '&quot;')
          return html.replace(
            '<!-- google-site-verification -->',
            `<meta name="google-site-verification" content="${safeToken}" />`,
          )
        },
      },
    ],
    base: './',
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
            if (id.includes('/node_modules/gsap/')) return 'motion'
            if (id.includes('/node_modules/lucide-react/')) return 'icons'
          },
        },
      },
    },
    optimizeDeps: {
      include: ['pdfjs-dist'],
    },
  }
})
