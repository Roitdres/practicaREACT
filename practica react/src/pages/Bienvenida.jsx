import { useState } from 'react'
import CampoTexto from '../components/CampoTexto'
import { useUsuario } from '../context/useUsuario'

export default function Bienvenida() {
  const { setNombre } = useUsuario()
  const [texto, setTexto] = useState('')
  const [error, setError] = useState('')

  function ingresar(e) {
    e.preventDefault()
    if (!texto.trim()) return setError('Escribe tu nombre para continuar')
    setNombre(texto.trim())
  }

  return (
    <form onSubmit={ingresar}>
      <h1>Bienvenido</h1>
      <CampoTexto etiqueta="Tu nombre" value={texto} error={error}
        onChange={(e) => setTexto(e.target.value)} />
      <button type="submit">Ingresar</button>
    </form>
  )
}
