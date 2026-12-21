import { useSession } from '../shared/auth/session'
import { BoardPage } from './BoardPage'
import { MarkPage } from './MarkPage'

export function HomePage() {
  return useSession()?.user.role === 'worker' ? <MarkPage /> : <BoardPage />
}
