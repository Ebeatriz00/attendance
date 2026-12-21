import type { Database } from '../infrastructure/db/client.js'
import type { TokenService } from '../infrastructure/auth/tokens.js'

export type Deps = {
  db: Database
  tokens: TokenService
  now: () => Date
}
