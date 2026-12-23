import { useEffect, useState } from 'react'
import { listarProductos } from '../api/productosApi'

export function useProductos(busqueda) {
  const filtro = busqueda.trim()
  const [resultado, setResultado] = useState({ filtro: null, productos: [], error: '' })

  useEffect(() => {
    const control = new AbortController()

    // Espera 300 ms después de la última tecla antes de llamar a la API
    const espera = setTimeout(async () => {
      try {
        const productos = await listarProductos(filtro, control.signal)
        setResultado({ filtro, productos, error: '' })
      } catch (e) {
        if (e.name !== 'AbortError') {
          setResultado({ filtro, productos: [], error: e.message })
        }
      }
    }, 300)

    // Limpieza: cancela la búsqueda anterior
    return () => {
      clearTimeout(espera)
      control.abort()
    }
  }, [filtro])

  return { ...resultado, cargando: resultado.filtro !== filtro }
}
