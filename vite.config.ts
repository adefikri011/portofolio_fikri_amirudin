import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/portofolio_ade_fikri_aa/', // sama persis dengan nama repo
  plugins: [react()],
})
