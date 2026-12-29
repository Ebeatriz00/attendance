import type { ErrorRequestHandler } from 'express'
import {
  ConflictError,
  DomainError,
  NotFoundError,
  UnauthorizedError,
} from '../../domain/errors.js'
import { ValidationError } from '../validation.js'

const UNIQUE_VIOLATION = '23505'

const isUniqueViolation = (error: unknown) =>
  typeof error === 'object' &&
  error !== null &&
  'cause' in error &&
  (error.cause as { code?: string })?.code === UNIQUE_VIOLATION

function toProblem(error: unknown) {
  if (error instanceof ValidationError)
    return { status: 400, title: 'Datos inválidos', detail: error.message, errors: error.errors }
  if (error instanceof UnauthorizedError)
    return { status: 401, title: 'No autorizado', detail: error.message }
  if (error instanceof NotFoundError)
    return { status: 404, title: 'No encontrado', detail: error.message }
  if (error instanceof ConflictError)
    return { status: 409, title: 'Conflicto', detail: error.message }
  if (isUniqueViolation(error))
    return { status: 409, title: 'Conflicto', detail: 'El registro ya existe.' }
  if (error instanceof DomainError)
    return { status: 422, title: 'Regla de negocio incumplida', detail: error.message }
  return { status: 500, title: 'Error inesperado' }
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const problem = toProblem(error)
  if (problem.status === 500) console.error(error)
  res.status(problem.status).type('application/problem+json').json(problem)
}
