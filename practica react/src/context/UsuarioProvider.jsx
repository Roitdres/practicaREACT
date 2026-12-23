import { useState } from 'react'
import { UsuarioContext } from './UsuarioContext'

export default function UsuarioProvider({ children }) {
  const [nombre, setNombre] = useState('')

  return (
    <UsuarioContext.Provider value={{ nombre, setNombre }}>
      {children}
    </UsuarioContext.Provider>
  )
}
