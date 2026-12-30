import { useState,useEffect } from 'react'
import { UsuarioContext } from './UsuarioContext'

export default function UsuarioProvider({ children }) {
    const [nombre, setNombre] = useState(() => sessionStorage.getItem('nombre') ?? '')


  useEffect(() => {
    sessionStorage.setItem('nombre', nombre)
  }, [nombre])

  return (
    <UsuarioContext.Provider value={{ nombre, setNombre }}>
      {children}
    </UsuarioContext.Provider>
  )
}
