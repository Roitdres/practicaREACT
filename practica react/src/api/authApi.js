import { pedir } from './productosApi'

const URL_BASE = import.meta.env.VITE_API_URL.replace(/Productos$/, 'Auth')

const enviar = (ruta, datos) =>
  pedir(`${URL_BASE}/${ruta}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })

export const login = (datos) => enviar('login', datos)
export const registrar = (datos) => enviar('registro', datos)