export class DomainError extends Error {}

export class NotFoundError extends Error {
  constructor(resource: string) {
    super(`No se encontró ${resource}.`)
  }
}

export class UnauthorizedError extends Error {}

export class ConflictError extends Error {}
