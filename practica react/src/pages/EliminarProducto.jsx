import { useState } from 'react'
import { eliminarProducto } from '../api/productosApi'

export default function EliminarProducto({ producto, onVolver }) {
  const [error, setError] = useState('')
  const [eliminando, setEliminando] = useState(false)

  async function confirmar() {
    setEliminando(true)
    setError('')
    try {
      await eliminarProducto(producto.id)
      onVolver()
    } catch (e) {
      setError(e.status === 404 ? 'El producto ya no existe.' : e.message)
      setEliminando(false)
    }
  }

  return (
    <>
      <h1>Eliminar producto</h1>
      <p>¿Seguro que quieres eliminar <strong>{producto.nombre}</strong>?</p>
      <p>Esta acción no se puede deshacer.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="acciones derecha">
        <button className="secundario" onClick={onVolver} disabled={eliminando}>Cancelar</button>
        <button className="peligro" onClick={confirmar} disabled={eliminando}>
          {eliminando ? 'Eliminando…' : 'Sí, eliminar'}
        </button>
      </div>
    </>
  )
}