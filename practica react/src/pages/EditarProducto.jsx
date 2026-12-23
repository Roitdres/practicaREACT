import { useEffect, useState } from 'react'
import ProductoForm from '../components/ProductoForm'
import { obtenerProducto } from '../api/productosApi'

export default function EditarProducto({ id, onVolver }) {
  const [producto, setProducto] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const control = new AbortController()
    obtenerProducto(id, control.signal)
      .then(setProducto)
      .catch((e) => {
        if (e.name === 'AbortError') return
        setError(e.status === 404 ? 'El producto ya no existe.' : e.message)
      })
    return () => control.abort()
  }, [id])

  // Se completa cuando conectes el endpoint de actualizar
  async function guardar() {
    throw new Error('Actualizar todavía no está conectado.')
  }

  if (error || !producto) {
    return (
      <>
        <p className={error ? 'error' : ''}>{error || 'Cargando producto…'}</p>
        <button className="secundario" onClick={onVolver}>Volver</button>
      </>
    )
  }

  return (
    <>
      <h1>Editar producto</h1>
      <ProductoForm
        inicial={{
          nombre: producto.nombre.trim(),
          categoria: producto.categoria,
          precio: producto.precio.toFixed(2),
          stock: String(producto.stock),
        }}
        onGuardar={guardar}
        onCancelar={onVolver}
      />
    </>
  )
}
