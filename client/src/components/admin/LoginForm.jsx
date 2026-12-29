import { useRef, useState } from 'react'
import { AlertCircle, Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Admin login form with client validation, password visibility toggle,
 * generic auth error messages, and 429 rate-limit handling.
 */
export function LoginForm({ onSuccess }) {
  const { login, isLoggingIn } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  function validate() {
    const nextErrors = {}
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!password) {
      nextErrors.password = 'Password is required.'
    }
    return nextErrors
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (isLoggingIn) return

    setServerError('')
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      if (validationErrors.email) emailRef.current?.focus()
      else if (validationErrors.password) passwordRef.current?.focus()
      return
    }

    try {
      await login({
        email: email.trim(),
        password,
        rememberMe,
      })
      onSuccess?.()
    } catch (error) {
      if (error?.status === 429) {
        setServerError('Too many attempts, try again later.')
      } else if (error?.status === 401 || error?.status === 400) {
        setServerError('Invalid email or password.')
      } else {
        setServerError(error?.message || 'Unable to sign in. Please try again.')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serverError && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-brand-red/30 bg-brand-red/10 px-4 py-3 text-sm font-medium text-brand-red"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <Input
        ref={emailRef}
        id="admin-login-email"
        name="email"
        type="email"
        label="Email Address"
        placeholder="you@example.com"
        icon={Mail}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
          if (serverError) setServerError('')
        }}
        error={errors.email}
        autoComplete="email"
        disabled={isLoggingIn}
        required
      />

      <div className="w-full">
        <label
          htmlFor="admin-login-password"
          className="mb-1.5 block text-sm font-medium text-brand-navy"
        >
          Password<span className="ml-0.5 text-brand-red" aria-hidden="true">*</span>
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400"
            aria-hidden="true"
          />
          <input
            ref={passwordRef}
            id="admin-login-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
              if (serverError) setServerError('')
            }}
            aria-invalid={errors.password ? 'true' : undefined}
            aria-describedby={errors.password ? 'admin-login-password-error' : undefined}
            autoComplete="current-password"
            disabled={isLoggingIn}
            required
            className={`w-full min-h-[46px] rounded-xl border bg-white pl-11 pr-12 py-2.5 text-base text-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:opacity-70 ${
              errors.password
                ? 'border-brand-red focus:border-brand-red focus:ring-brand-red/20'
                : 'border-slate-200 focus:border-brand-blue focus:ring-brand-blue/20'
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={isLoggingIn}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-1.5 top-1 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-navy cursor-pointer disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Eye className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
        {errors.password && (
          <p
            id="admin-login-password-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-brand-red"
          >
            {errors.password}
          </p>
        )}
      </div>

      <label className="flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          disabled={isLoggingIn}
          className="h-4 w-4 rounded border-slate-300 text-brand-navy focus:ring-brand-blue"
        />
        <span>Keep me signed in for 7 days</span>
      </label>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        icon={LogIn}
        isLoading={isLoggingIn}
        className="w-full"
      >
        {isLoggingIn ? 'Signing in...' : 'Sign In'}
      </Button>
    </form>
  )
}
