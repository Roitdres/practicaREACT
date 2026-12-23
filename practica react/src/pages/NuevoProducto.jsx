import ProductoForm from '../components/ProductoForm'
import { registrarProducto } from '../api/productosApi'

export default function NuevoProducto({ onVolver }) {
  async function guardar(producto) {
    await registrarProducto(producto)
    onVolver()
  }

  return (
    <>
      <h1>Nuevo producto</h1>
      <ProductoForm onGuardar={guardar} onCancelar={onVolver} />
    </>
  )
}
