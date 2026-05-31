import * as React from 'react'
import { cn } from '@/lib/utils/cn'

type InputSize = 'sm' | 'md' | 'lg'

type InputState = 'default' | 'error' | 'disabled'

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  size?: InputSize
  state?: InputState
}

const sizeClasses: Record<InputSize, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-3 text-base',
  lg: 'px-5 py-4 text-lg'
}

const stateClasses: Record<InputState, string> = {
  default: 'border-neutral-200 focus:border-primary',
  error: 'border-error text-error placeholder:text-error/70 focus:border-error',
  disabled: 'border-neutral-200 bg-neutral-100 text-neutral-400 cursor-not-allowed'
}

export function Input({ className, size = 'md', state = 'default', disabled, type, ...props }: InputProps) {
  const computedState = disabled ? 'disabled' : state
  const [showPassword, setShowPassword] = React.useState(false)

  const isPassword = type === 'password'
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

  const inputElement = (
    <input
      type={inputType}
      className={cn(
        'w-full rounded-xl border bg-white text-neutral-900 transition focus-ring',
        sizeClasses[size],
        stateClasses[computedState],
        className,
        isPassword && 'pl-10' // padding for the toggle button in RTL (icon is on the left)
      )}
      disabled={disabled}
      {...props}
    />
  )

  if (!isPassword) {
    return inputElement
  }

  return (
    <div className='relative w-full'>
      {inputElement}
      <button
        type='button'
        onClick={() => setShowPassword(!showPassword)}
        className='absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700 focus:outline-none focus:text-primary'
        aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        aria-pressed={showPassword}
      >
        {showPassword ? (
          <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21' />
          </svg>
        ) : (
          <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
          </svg>
        )}
      </button>
    </div>
  )
}


