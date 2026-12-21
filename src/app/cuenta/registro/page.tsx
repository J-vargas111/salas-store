import type { Metadata } from 'next'
import AuthForm from '@/components/AuthForm'

export const metadata: Metadata = {
  title: 'Crear cuenta',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <section className="px-4 pb-20 pt-12 sm:px-6 lg:pb-28 lg:pt-16">
      <AuthForm mode="registro" />
    </section>
  )
}
