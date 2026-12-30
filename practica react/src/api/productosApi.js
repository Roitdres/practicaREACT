
const URL_BASE = import.meta.env.VITE_API_URL

export async function pedir(url, opciones) {
  let respuesta
  try {
    respuesta = await fetch(url, opciones)
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('No se pudo conectar con el servidor.', { cause: error })
  }

  const datos = await respuesta.json().catch(() => null)


  if (!respuesta.ok) {
    const error = new Error(
      (datos?.errors ? 'Revisa los datos ingresados.' : null) ?? datos?.detail ?? datos?.title ??
        'Ocurrió un error inesperado.',
    )
    error.status = respuesta.status
    error.campos = datos?.errors
    throw error
  }
  return datos
}

export function listarProductos(nombre, signal) {
  const filtro = nombre.trim()
  const query = filtro ? `?${new URLSearchParams({ nombre: filtro })}` : ''
  return pedir(`${URL_BASE}${query}`, { signal })
}

export function obtenerProducto(id, signal) {
  return pedir(`${URL_BASE}/${id}`, { signal })
}

export function registrarProducto(producto) {
  return pedir(URL_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  })
}

export function actualizarProducto(id, producto) {
  return pedir(`${URL_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  })
}

export function eliminarProducto(id) {
  return pedir(`${URL_BASE}/${id}/eliminar`, { method: 'PUT' })
}
