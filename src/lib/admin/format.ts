/** Fecha corta del panel, ej. "21 dic, 3:40 p. m.". */
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('es-CO', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
