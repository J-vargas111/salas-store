import { notFound } from 'next/navigation'

// Cualquier ruta desconocida dentro de /admin usa la 404 del panel (y no la de la tienda).
export default function AdminUnknown() {
  notFound()
}
