import { z } from 'zod'

export class ValidationError extends Error {
  readonly errors: Record<string, string[]>

  constructor(errors: Record<string, string[]>) {
    super('One or more validation errors occurred.')
    this.errors = errors
  }
}

export function parse<T extends z.ZodType>(schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data)
  if (result.success) return result.data

  const errors: Record<string, string[]> = {}
  for (const issue of result.error.issues) {
    const key = issue.path.join('.') || 'body'
    errors[key] = [...(errors[key] ?? []), issue.message]
  }
  throw new ValidationError(errors)
}
