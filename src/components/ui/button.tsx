import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils/cn'
import { Spinner } from '@/components/ui/spinner'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'success'

type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  asChild?: boolean
  isLoading?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-indigo-500 shadow-soft',
  secondary: 'bg-accent-turquoise text-white hover:bg-teal-500 shadow-soft',
  outline: 'border border-primary text-primary hover:bg-primary/10',
  ghost: 'text-neutral-700 hover:bg-neutral-100',
  success: 'bg-green-500 text-white hover:bg-green-600 shadow-soft'
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-base',
  lg: 'px-6 py-3 text-lg'
}

export function Button({ className, variant = 'primary', size = 'md', asChild = false, isLoading = false, children, disabled, ...props }: ButtonProps) {
  const Component = asChild ? Slot : 'button'
  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus-ring disabled:cursor-not-allowed disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* If asChild is true, Slot expects a single child. We can't easily prepend the Spinner.
          If isLoading is passed with asChild, we might need a different approach or just ignore it.
          For now, we only render Spinner if NOT asChild, or if the user handles it inside the child.
          However, standard usage would be Button not asChild. */}
      {!asChild && isLoading && <Spinner className="h-4 w-4" />}
      {children}
    </Component>
  )
}
