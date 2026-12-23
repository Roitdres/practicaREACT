import { useState } from 'react'
import { useUsuario } from './context/useUsuario'
import Encabezado from './components/Encabezado'
import Bienvenida from './pages/Bienvenida'
import ListaProductos from './pages/ListaProductos'
import NuevoProducto from './pages/NuevoProducto'
import EditarProducto from './pages/EditarProducto'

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
        ) : (
          <ListaProductos
            onNuevo={() => setPantalla({ tipo: 'nuevo' })}
            onEditar={(id) => setPantalla({ tipo: 'editar', id })}
          />
        )}
      </main>
    </div>
  )
}