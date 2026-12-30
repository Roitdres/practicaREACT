import { useState } from 'react'
import { UsuarioContext } from './UsuarioContext'

export default function UsuarioProvider({ children }) {
  const [nombre, setNombre] = useState(() =>
    sessionStorage.getItem('token') ? sessionStorage.getItem('nombre') : '',
  )

  function iniciarSesion({ token, nombreUsuario }) {
    sessionStorage.setItem('token', token)
    sessionStorage.setItem('nombre', nombreUsuario)
    setNombre(nombreUsuario)
  }

  function cerrarSesion() {
    sessionStorage.clear()
    setNombre('')
  }

  return (
    <UsuarioContext.Provider value={{ nombre, iniciarSesion, cerrarSesion }}>
      {children}
    </UsuarioContext.Provider>
  )
}