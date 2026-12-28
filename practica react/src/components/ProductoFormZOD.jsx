import { useState } from 'react'
import { productoValidar } from '../utils/productoValidarZOD'
import CampoTexto from './CampoTexto'
import { validarProducto } from '../utils/validarProducto'
import { CATEGORIAS } from '../utils/categorias'

const VACIO = { nombre: '', categoriaId: '', precio: '', stock: '' }
const CAMPOS = [
  ['nombre', 'Nombre'],
  ['categoriaId', 'Categoría'],
  ['precio', 'Precio', 'decimal'],
  ['stock', 'Stock', 'numeric'],
]
export default function ProductoForm({ inicial = VACIO, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(inicial)
  const [errores, setErrores] = useState({})
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  async function enviar(e) {
    e.preventDefault() 
    if (enviando) return

    const resultado = productoSchema.safeParse(datos)
    setMensaje('')

    if (!resultado.success) {
      const nuevos = {}
      resultado.error.issues.forEach((i) => { nuevos[i.path[0]] ??= i.message })
      setErrores(nuevos)
      return
    }
    setErrores({})

    setEnviando(true)
    try {
      await onGuardar(resultado.data)({
        nombre: datos.nombre.trim(),
        categoriaId: Number(datos.categoriaId),
        precio: Number(datos.precio),
        stock: Number(datos.stock),
      })
    } catch (error) {
      // Los datos se conservan; solo mostramos el motivo
      setMensaje(error.message)
      const delServidor = Object.entries(error.campos ?? {}).map(
        ([campo, textos]) => [campo.charAt(0).toLowerCase() + campo.slice(1), textos[0]],
      )
      setErrores(Object.fromEntries(delServidor))
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      {mensaje && <p className="error" role="alert">{mensaje}</p>}
{CAMPOS.map(([name, etiqueta, inputMode]) =>
  name === 'categoriaId' ? (
    <label className="campo" key={name}>
      {etiqueta}
      <select name={name} value={datos.categoriaId} onChange={cambiar}>
        <option value="">Selecciona…</option>
        {CATEGORIAS.map((c) => (
          <option key={c.id} value={c.id}>{c.nombre}</option>
        ))}
      </select>
      {errores.categoriaId && <small className="error">{errores.categoriaId}</small>}
    </label>
      ) : (
        <CampoTexto key={name} name={name} etiqueta={etiqueta} inputMode={inputMode}
          value={datos[name]} error={errores[name]} onChange={cambiar} />
      ),
   )}
      <div className="acciones derecha">
        <button type="button" className="secundario" onClick={onCancelar} disabled={enviando}>
          Cancelar
        </button>
        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}