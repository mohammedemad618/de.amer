import * as React from 'react'
import { cn } from '@/lib/utils/cn'
import { Input } from './input'

type InputSize = 'sm' | 'md' | 'lg'
type InputState = 'default' | 'error' | 'disabled'

type PasswordInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  size?: InputSize
  state?: InputState
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, disabled, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)

    // Toggle password visibility
    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev)
    }

    return (
      <div className='relative'>
        <Input
          type={showPassword ? 'text' : 'password'}
          className={cn('pe-10', className)}
          disabled={disabled}
          ref={ref}
          {...props}
        />
        <button
          type='button'
          onClick={togglePasswordVisibility}
          className='absolute end-0 top-0 flex h-full items-center px-3 text-neutral-500 hover:text-neutral-700 disabled:cursor-not-allowed disabled:opacity-50'
          disabled={disabled}
          aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
        >
          {showPassword ? (
            // Eye Off Icon
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='h-5 w-5'
              aria-hidden='true'
            >
              <path d='M9.88 9.88a3 3 0 1 0 4.24 4.24' />
              <path d='M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68' />
              <path d='M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7c.44 0 .87-.03 1.28-.08' />
              <line x1='2' x2='22' y1='2' y2='22' />
            </svg>
          ) : (
            // Eye Icon
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='h-5 w-5'
              aria-hidden='true'
            >
              <path d='M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z' />
              <circle cx='12' cy='12' r='3' />
            </svg>
          )}
        </button>
      </div>
    )
  }
)
PasswordInput.displayName = 'PasswordInput'
