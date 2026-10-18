import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { handleInquiry } from './server/inquiries.mjs'

function inquiryApi() {
  const mount = (server) => { server.middlewares.use('/api/inquiries', handleInquiry) }
  return { name: 'nexwebglobal-inquiry-api', configureServer: mount, configurePreviewServer: mount }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), inquiryApi()],
  server: { watch: { ignored: ['**/.ssr/**', '**/.data/**', '**/output/**'] } },
})
