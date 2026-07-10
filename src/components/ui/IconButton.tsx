import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  variant?: 'default' | 'danger'
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, variant = 'default', className = '', ...props }, ref) => (
    <button
      ref={ref}
      aria-label={label}
      title={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-app-ink-muted transition-colors hover:bg-app-surface-subtle disabled:opacity-40 ${
        variant === 'danger' ? 'hover:bg-red-50 hover:text-red-600' : 'hover:text-app-ink'
      } ${className}`}
      {...props}
    />
  ),
)
IconButton.displayName = 'IconButton'
