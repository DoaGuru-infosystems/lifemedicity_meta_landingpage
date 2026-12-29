import { forwardRef } from 'react'

/**
 * Accessible form field supporting input, textarea, and select with 16px text
 * to prevent mobile iOS zoom and clear inline error states.
 */
export const Input = forwardRef(function Input(
  {
    label,
    id,
    icon: Icon,
    error,
    helperText,
    as = 'input',
    className = '',
    children,
    required = false,
    ...props
  },
  ref
) {
  const Component = as
  const errorId = error ? `${id}-error` : undefined
  const helperId = helperText ? `${id}-helper` : undefined
  const describedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined

  const baseFieldClasses = `w-full rounded-xl border bg-white text-base text-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
    Icon ? 'pl-11 pr-4' : 'px-4'
  } ${as === 'textarea' ? 'py-3 min-h-[110px]' : 'min-h-[46px] py-2.5'} ${
    error
      ? 'border-brand-red focus:border-brand-red focus:ring-brand-red/20'
      : 'border-slate-200 focus:border-brand-blue focus:ring-brand-blue/20'
  }`

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-brand-navy"
        >
          {label}
          {required && <span className="ml-0.5 text-brand-red" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400"
            aria-hidden="true"
          />
        )}
        <Component
          ref={ref}
          id={id}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          required={required}
          className={baseFieldClasses}
          {...props}
        >
          {children}
        </Component>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-brand-red">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={helperId} className="mt-1.5 text-xs text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  )
})
