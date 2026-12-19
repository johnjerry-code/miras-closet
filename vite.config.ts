import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { productsSchema } from './src/data/schema'

function validateProducts(): Plugin {
  let root = ''

  return {
    name: 'validate-products',
    configResolved(config) {
      root = config.root
    },
    buildStart() {
      const file = resolve(root, 'src/data/products.json')
      const data = JSON.parse(readFileSync(file, 'utf8'))
      const result = productsSchema.safeParse(data)

      if (!result.success) {
        const details = result.error.issues
          .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
          .join('\n')
        this.error(`Invalid src/data/products.json:\n${details}`)
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), validateProducts()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (
            id.includes('@chakra-ui') ||
            id.includes('@emotion') ||
            id.includes('framer-motion')
          ) {
            return 'ui'
          }
          if (id.includes('react-hook-form') || id.includes('@hookform') || id.includes('/zod/')) {
            return 'forms'
          }
        },
      },
    },
  },
  ssgOptions: {
    entry: 'src/main.tsx',
  },
})
