import { useId, type InputHTMLAttributes } from 'react'
import { cn } from './cn'
import { fieldControl, fieldLabel } from './field'
import { FieldError } from './FieldError'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function TextField({ label, error, className, ...props }: TextFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className={fieldLabel}>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={fieldControl(error)}
        {...props}
      />
      <FieldError id={errorId} error={error} />
    </div>
  )
}
