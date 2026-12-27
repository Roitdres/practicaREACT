export default function ProductoCard({ producto, onEditar, onEliminar }) {
  const { id, nombre, precio, stock } = producto

  return (
    <li className="tarjeta">
      <div className="fila">
        <strong>{nombre}</strong>
        {stock === 0 && <span className="agotado">AGOTADO</span>}
      </div>
      <div className="fila">
        <span>${precio.toFixed(2)} · Stock: {stock}</span>
        <div className="acciones">
          <button onClick={() => onEditar(id)}>Ver</button>
         <button className="peligro" onClick={() => onEliminar(producto)}>Eliminar</button>
        </div>
      </div>
    </li>
  )
}
