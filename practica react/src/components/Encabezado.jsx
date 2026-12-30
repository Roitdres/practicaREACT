import { useUsuario } from '../context/useUsuario'


export default function Encabezado() {
  const { nombre, cerrarSesion } = useUsuario()
  
  return (
    <header className="encabezado">
      <strong>Gestor de productos</strong>
      {nombre && <span>Hola, {nombre} 
        <button onClick={cerrarSesion}>Salir</button>
        </span>}
      
    </header>
  )
}
