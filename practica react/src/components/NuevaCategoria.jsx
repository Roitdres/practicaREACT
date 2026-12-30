import { useState } from 'react'

export default function NuevaCategoria({ onAgregar }) {
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  async function crear() {
    if (!nombre.trim()) return setError('Escribe el nombre de la categoría')
    setGuardando(true)
    setError('')
    try {
      await onAgregar(nombre.trim())
      setNombre('')
    } catch (e) {
      setError(e.message)
    }
    setGuardando(false)
  }

  return (
    <div className="campo">
      <input placeholder="Nueva categoría" maxLength={50} value={nombre}
        onChange={(e) => setNombre(e.target.value)} />
      <button type="button" onClick={crear} disabled={guardando}>+ Agregar categoría</button>
      {error && <small className="error">{error}</small>}
    </div>
  )
}