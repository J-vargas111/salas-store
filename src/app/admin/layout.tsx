import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import AdminShell from '@/components/admin/AdminShell'
import { store } from '@/data/store'

export const metadata: Metadata = {
  title: { default: 'Panel', template: `%s · Admin · ${store.name}` },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>
}
