import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { inquiryMailPlugin } from './server/inquiry-mail.js'

export default defineConfig(({ mode }) => ({
  plugins: [react(), inquiryMailPlugin(loadEnv(mode, process.cwd(), 'CONTACT_SMTP_'))],
}))
