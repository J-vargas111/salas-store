import type { SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Clases del contenedor (ancho, margen). */
  wrapperClassName?: string
}

/**
 * Select con flecha propia: se quita la nativa (`appearance-none`) para que se vea igual en todos
 * los navegadores. La flecha queda a la misma distancia del borde derecho que el texto del izquierdo
 * (`px-4` / `right-4`), y el texto reserva espacio para ella (`pr-11`).
 */
export default function Select({ className = '', wrapperClassName = '', children, ...rest }: Props) {
  return (
    // span (no div): el Select puede ir dentro de un <label>, que solo admite contenido en línea.
    <span className={`relative block ${wrapperClassName}`}>
      <select className={`w-full cursor-pointer appearance-none pl-4 pr-11 ${className}`} {...rest}>
        {children}
      </select>
      <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
    </span>
  )
}
