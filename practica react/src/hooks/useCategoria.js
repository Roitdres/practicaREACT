import { useEffect, useState } from 'react'
import { listarCategorias, registrarCategoria } from '../api/categoriaApi'

export function useCategorias() {
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const control = new AbortController()

    listarCategorias(control.signal)
      .then((datos) => {
        setCategorias(datos.filter((c) => c.estado === 'A'))
        setCargando(false)
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setError(e.message)
        setCargando(false)
      })

    return () => control.abort()
  }, [])

  async function agregar(nombre) {
    const nueva = await registrarCategoria(nombre)
    setCategorias((actuales) => [...actuales, nueva])
  }

  return { categorias, cargando, error, agregar }
}