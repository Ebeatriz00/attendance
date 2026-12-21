import { z } from 'zod'

const schema = z.object({
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(32),
  CORS_ORIGINS: z.string().default(''),
  PORT: z.coerce.number().int().default(8080),
})

export type Config = {
  databaseUrl: string
  jwtSecret: string
  corsOrigins: string[]
  port: number
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const parsed = schema.parse(env)
  return {
    databaseUrl: parsed.DATABASE_URL,
    jwtSecret: parsed.JWT_SECRET,
    corsOrigins: parsed.CORS_ORIGINS.split(',')
      .map((o) => o.trim())
      .filter(Boolean),
    port: parsed.PORT,
  }
}
