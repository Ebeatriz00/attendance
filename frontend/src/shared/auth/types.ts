export type Role = 'admin' | 'supervisor' | 'worker'

export type User = {
  id: string
  email: string
  fullName: string
  role: Role
  site: {
    id: string
    name: string
    latitude: number
    longitude: number
    radiusMeters: number
  } | null
}

export type Session = {
  accessToken: string
  expiresAt: string
  user: User
}
