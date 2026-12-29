import { Loader2 } from 'lucide-react'

const VARIANTS = {
  primary:
    'bg-gradient-cta text-brand-navy font-semibold shadow-sm hover:-translate-y-0.5 hover:shadow-md hover:brightness-95 active:scale-[0.99] motion-reduce:hover:translate-y-0',
  secondary:
    'bg-brand-navy text-white font-semibold shadow-sm hover:-translate-y-0.5 hover:shadow-md hover:bg-brand-blue active:scale-[0.99] motion-reduce:hover:translate-y-0',
  green:
    'bg-brand-green text-white font-semibold shadow-sm hover:-translate-y-0.5 hover:shadow-md hover:bg-brand-green-dark active:scale-[0.99] motion-reduce:hover:translate-y-0',
  outline:
    'border-2 border-brand-navy text-brand-navy font-semibold bg-white hover:-translate-y-0.5 hover:shadow-md hover:bg-brand-navy hover:text-white motion-reduce:hover:translate-y-0',
  ghost:
    'text-brand-navy font-medium hover:bg-brand-navy/5',
}

const SIZES = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-base',
  lg: 'min-h-[48px] px-6 py-3 text-base',
}

/**
 * Reusable button/link component with WCAG AA contrast and 44px+ touch targets.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  isLoading = false,
  disabled = false,
  className = '',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const Component = as
  const variantClasses = VARIANTS[variant] || VARIANTS.primary
  const sizeClasses = SIZES[size] || SIZES.md

  return (
    <Component
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses} ${sizeClasses} ${className}`}
      disabled={as === 'button' ? disabled || isLoading : undefined}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        Icon &&
        iconPosition === 'left' && (
          <Icon
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100"
            aria-hidden="true"
          />
        )
      )}
      <span>{children}</span>
      {!isLoading && Icon && iconPosition === 'right' && (
        <Icon
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
          aria-hidden="true"
        />
      )}
    </Component>
  )
}
