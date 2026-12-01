import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/fny/',
  server: { port: 3012 },
  test: { environment: 'node' },
})
