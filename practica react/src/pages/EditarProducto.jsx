import { useEffect, useState } from 'react'
import ProductoForm from '../components/ProductoForm'
import { obtenerProducto, actualizarProducto } from '../api/productosApi'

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

  // Pa cuando termine actualizar
  async function guardar(datos) {
    try {
      await actualizarProducto(id, datos)
      onVolver()
    } catch (e) {
      if (e.status === 404) throw new Error('El producto ya no existe.', { cause: e })
      throw e
    }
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
          categoriaId: String(producto.categoriaId),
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
