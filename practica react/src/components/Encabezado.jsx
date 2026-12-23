import { useUsuario } from '../context/useUsuario'

export default function Encabezado() {
  const { nombre } = useUsuario()

  return (
    <header className="encabezado">
      <strong>Gestor de productos</strong>
      {nombre && <span>Hola, {nombre}</span>}
    </header>
  )
}
