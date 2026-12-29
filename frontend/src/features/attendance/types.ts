export type ReviewStatus = 'not_required' | 'pending' | 'approved' | 'rejected'

export type Shift = {
  id: string
  workDate: string
  checkInAt: string
  checkOutAt: string | null
  workedMinutes: number | null
  lateMinutes: number
  checkInDistanceMeters: number
  checkOutDistanceMeters: number | null
  reviewStatus: ReviewStatus
}

export type Position = { latitude: number; longitude: number; accuracyMeters: number }

export type MarkResult = { action: 'check_in' | 'check_out'; shift: Shift }

export type Site = {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  radiusMeters: number
  shiftStart: string
  toleranceMinutes: number
}
