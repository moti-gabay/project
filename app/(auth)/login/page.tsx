import LoginForm from '@/components/forms/LoginForm'
import { safeNext } from '@/lib/redircts'
import React, { Suspense } from 'react'

export default async function LogIn({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    // <LoginForm next={next ?? null} />
    <Suspense>
      <LoginForm  />
    </Suspense>
  )
}
