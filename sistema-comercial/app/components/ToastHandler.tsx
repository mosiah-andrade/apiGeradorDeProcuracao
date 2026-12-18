'use client'

import { useCallback, useEffect } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { toast } from 'sonner'

export default function ToastHandler() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const limparUrl = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('error')
    params.delete('message')
    const query = params.toString() ? `?${params.toString()}` : ''
    router.replace(`${pathname}${query}`)
  }, [pathname, router, searchParams])

  useEffect(() => {
    const errorMessage = searchParams.get('error')
    const successMessage = searchParams.get('message')

    if (errorMessage) toast.error(errorMessage)
    if (successMessage) toast.success(successMessage)
    if (errorMessage || successMessage) limparUrl()
  }, [searchParams, limparUrl])

  return null
}