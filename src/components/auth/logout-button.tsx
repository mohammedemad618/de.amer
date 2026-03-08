'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils/cn'

type LogoutButtonProps = {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  showError?: boolean
}

export function LogoutButton({ className, size = 'sm', variant = 'outline', showError = false }: LogoutButtonProps) {
  const router = useRouter()
  const [csrfToken, setCsrfToken] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    async function loadToken() {
      const response = await fetch('/api/auth/csrf')
      const data = await response.json()
      setCsrfToken(data.csrfToken)
    }
    loadToken()
  }, [])

  async function ensureCsrfToken() {
    if (csrfToken) {
      return csrfToken
    }
    const response = await fetch('/api/auth/csrf')
    const data = await response.json()
    setCsrfToken(data.csrfToken)
    return data.csrfToken as string
  }

  async function handleLogout() {
    setLoading(true)
    setError(null)
    try {
      const token = await ensureCsrfToken()
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'x-csrf-token': token
        },
        credentials: 'include'
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message ?? 'تعذر تسجيل الخروج')
      }
      router.refresh()
      router.push('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تسجيل الخروج')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={cn('space-y-2', className)}>
      <Button onClick={handleLogout} size={size} variant={variant} disabled={loading} className='gap-2'>
        {loading && (
          <svg className='h-4 w-4 animate-spin' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' aria-hidden='true'>
            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
          </svg>
        )}
        تسجيل الخروج
      </Button>
      {showError && error ? (
        <p className='text-xs text-error' role='alert'>
          {error}
        </p>
      ) : null}
    </div>
  )
}
