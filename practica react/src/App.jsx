import { useState } from 'react'
import { useUsuario } from './context/useUsuario'
import Encabezado from './components/Encabezado'
import Bienvenida from './pages/Bienvenida'
import ListaProductos from './pages/ListaProductos'
import NuevoProducto from './pages/NuevoProducto'
import EditarProducto from './pages/EditarProducto'
import EliminarProducto from './pages/EliminarProducto'

export default function App() {
  const { nombre } = useUsuario()
  // Navegación simple: qué pantalla se muestra
  const [pantalla, setPantalla] = useState({ tipo: 'lista' })
  const irALista = () => setPantalla({ tipo: 'lista' })

  return (
    <div className="app">
      <Encabezado />
      <main>
        {!nombre ? (
          <Bienvenida />
                  ) : pantalla.tipo === 'nuevo' ? (
          <NuevoProducto onVolver={irALista} />
        ) : pantalla.tipo === 'editar' ? (
          <EditarProducto id={pantalla.id} onVolver={irALista} />
        ) : pantalla.tipo === 'eliminar' ? (
          <EliminarProducto producto={pantalla.producto} onVolver={irALista} />
        ) : (
          <ListaProductos
            onNuevo={() => setPantalla({ tipo: 'nuevo' })}
            onEditar={(id) => setPantalla({ tipo: 'editar', id })}
            onEliminar={(producto) => setPantalla({ tipo: 'eliminar', producto })}
          />
        )}
      </main>
    </div>
  )
}