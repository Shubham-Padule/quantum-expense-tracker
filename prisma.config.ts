import { defineConfig } from '@prisma/config'

export default defineConfig({
  // Prisma 6+ mein schema engine specify karna help karta hai
  engine: 'wasm', 
  datasource: {
    url: "postgresql://postgres:Shubham2000@localhost:5432/postgres",
  },
})