import { useState } from 'react'
import ProductoCard from '../components/ProductoCard'
import { useProductos } from '../hooks/useProductos'

export default function ListaProductos({ onNuevo, onEditar, onEliminar }) {
  const [busqueda, setBusqueda] = useState('')
  const { productos, cargando, error } = useProductos(busqueda)

  return (
    <>
      <div className="barra">
        <input type="search" placeholder="Buscar..." aria-label="Buscar por nombre"
          value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        <button onClick={onNuevo}>+ Nuevo producto</button>
      </div>

      {cargando ? (
        <p>Cargando productos…</p>
      ) : error ? (
        <p className="error" role="alert">{error}</p>
      ) : productos.length === 0 ? (
        <p>No existen productos.</p>
      ) : (
        <ul>
          {productos.map((p) => (
           <ProductoCard key={p.id} producto={p} onEditar={onEditar} onEliminar={onEliminar} />
          ))}
        </ul>
      )} 
    </>
  )
}
