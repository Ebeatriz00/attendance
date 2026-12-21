export class DomainError extends Error {}

export class NotFoundError extends Error {
  constructor(resource: string) {
    super(`${resource} was not found.`)
  }
}

export class UnauthorizedError extends Error {}

export class ConflictError extends Error {}
