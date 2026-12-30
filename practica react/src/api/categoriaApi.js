import { pedir } from './productosApi'

const URL_BASE = import.meta.env.VITE_API_URL.replace(/Productos$/, 'Categorias')

export function listarCategorias(signal) {
  return pedir(URL_BASE, { signal })
}

export function registrarCategoria(nombre) {
  return pedir(URL_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre }),
  })
}