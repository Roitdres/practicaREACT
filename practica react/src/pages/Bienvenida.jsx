import { useState } from 'react'
import CampoTexto from '../components/CampoTexto'
import { useUsuario } from '../context/useUsuario'
import { login, registrar } from '../api/authApi'

export default function Bienvenida() {
  const { iniciarSesion } = useUsuario()
  const [datos, setDatos] = useState({ nombreUsuario: '', contrasena: '' })
  const [esRegistro, setEsRegistro] = useState(false)
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [verContrasena, setVerContrasena] = useState(false)
  const alternarVisibilidad = () => {
    setMostrarPassword((prev) => !prev);
  };

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  async function enviar(e) {
    e.preventDefault()
    const { nombreUsuario, contrasena } = datos

    if (!nombreUsuario.trim() || !contrasena) return setError('Completa los dos campos')
    if (esRegistro && (nombreUsuario.trim().length < 3 || contrasena.length < 6))
      return setError('Usuario: mínimo 3 caracteres. Contraseña: mínimo 6')

    setError('')
    setEnviando(true)
    try {
      if (esRegistro) await registrar(datos)
      iniciarSesion(await login(datos))
    } catch (e) {
      setError(Object.values(e.campos ?? {})[0]?.[0] ?? e.message)
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar}>
      <h1>{esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <CampoTexto etiqueta="Usuario" name="nombreUsuario" value={datos.nombreUsuario} onChange={cambiar} />
        <div className="contrasena">
          <CampoTexto etiqueta="Contraseña" name="contrasena"
            type={verContrasena ? 'text' : 'password'}
            value={datos.contrasena} onChange={cambiar} />
          <button type="button" className="ojo"
            onClick={() => setVerContrasena(!verContrasena)}
            aria-label={verContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
            {verContrasena ? 'Ocultar' : 'Ver'}
          </button>
        </div>
      <div className="acciones derecha">
        <button type="button" className="secundario" onClick={() => setEsRegistro(!esRegistro)}>
          {esRegistro ? 'Ya tengo cuenta' : 'Crear cuenta'}
        </button>
        <button type="submit" disabled={enviando}>
          {esRegistro ? 'Registrarme' : 'Ingresar'}
        </button>
      </div>
    </form>
  )
}