import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    // same folder as the old Create React App build, so the Hostinger upload doesn't change
    outDir: 'build',
  },
  css: {
    preprocessorOptions: {
      scss: {
        // App.scss and the loaders.css package still use @import and / division;
        // harmless for now, so keep the build log readable
        quietDeps: true,
        silenceDeprecations: ['import'],
      },
    },
  },
  server: {
    port: 3000,
  },
})
