import type { Metadata } from 'next'
import { Suspense } from 'react'
import AdminLogin from '@/components/admin/AdminLogin'

export const metadata: Metadata = { title: 'Ingresar' }

export default function AdminLoginPage() {
  // Suspense: AdminLogin lee ?volver= de la URL.
  return (
    <Suspense>
      <AdminLogin />
    </Suspense>
  )
}
