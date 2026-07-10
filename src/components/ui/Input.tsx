import { type InputHTMLAttributes, forwardRef } from 'react'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', ...props }, ref) => (
    <input
      ref={ref}
      className={`mt-1.5 w-full rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink placeholder:text-app-ink-muted focus:border-app-accent focus:outline-none focus:ring-1 focus:ring-app-accent ${className}`}
      {...props}
    />
  ),
)
Input.displayName = 'Input'
