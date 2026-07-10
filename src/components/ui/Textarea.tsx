import { type TextareaHTMLAttributes, forwardRef } from 'react'

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className = '', ...props }, ref) => (
  <textarea
    ref={ref}
    className={`mt-1.5 w-full rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink placeholder:text-app-ink-muted focus:border-app-accent focus:outline-none focus:ring-1 focus:ring-app-accent ${className}`}
    {...props}
  />
))
Textarea.displayName = 'Textarea'
