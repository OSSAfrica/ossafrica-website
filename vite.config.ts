import { defineConfig, loadEnv } from 'vite'
import { resolveApiBaseUrl } from './src/lib/api-config.ts'
import { isOpen } from './src/lib/volunteer-switch.ts'
import { devtools } from '@tanstack/devtools-vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { tanstackRouter } from '@tanstack/router-plugin/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  if (command === 'build') {
    resolveApiBaseUrl(loadEnv(mode, process.cwd(), 'VITE_').VITE_API_BASE_URL, true)
  }
  return {
    plugins: [
      devtools(),
      tanstackRouter({
        target: 'react',
        autoCodeSplitting: true,
        routeFileIgnorePattern: ".*((HeroSection)|(PartnersCollaborators)|(WhatWeAre)|(CommunityArchitecture)|(Events)|(Projects)|(VideoRevealSection))\\.tsx",
      }),
      viteReact(),
      tailwindcss(),
      {
        // Tells functions/api/volunteer.ts whether to accept applications.
        name: 'volunteer-status',
        generateBundle() {
          const env = loadEnv(mode, process.cwd(), 'VITE_')
          this.emitFile({
            type: 'asset',
            fileName: 'volunteer-status.json',
            source: JSON.stringify({ open: isOpen(env.VITE_VOLUNTEER_APPLICATIONS_OPEN) }),
          })
        },
      },
    ],
    server: {
      // functions/ runs separately in development: `pnpm functions:dev`.
      proxy: { '/api/volunteer': 'http://127.0.0.1:8788' },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
