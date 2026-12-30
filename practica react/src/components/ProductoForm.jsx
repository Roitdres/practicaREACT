import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { productoValidar } from '../utils/productoValidarZOD'
import CampoTexto from './CampoTexto'
//import { validarProducto } from '../utils/validarProducto'
//import { CATEGORIAS } from '../utils/categorias'
import { useCategorias } from '../hooks/useCategoria'
import NuevaCategoria from './NuevaCategoria'

const VACIO = { nombre: '', categoriaId: '', precio: '', stock: '' }

export default function ProductoForm({ inicial = VACIO, onGuardar, onCancelar }) {
   const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
   } = useForm({ resolver: zodResolver(productoValidar), defaultValues: inicial })
   const { categorias, cargando, error: errorCategorias, agregar } = useCategorias()

  async function enviar(producto) {
     try {
          await onGuardar(producto)
      } catch (error) {
        setError('root', { message: error.message })

        Object.entries(error.campos ?? {}).forEach(([campo, textos]) => {
          const nombre = campo.charAt(0).toLowerCase() + campo.slice(1)
          if (nombre in VACIO) setError(nombre, { message: textos[0] })
        })
      }
  }

   if (cargando) return <p>Cargando categorías…</p>
  return (
    <form onSubmit={handleSubmit(enviar)} noValidate>
      {errors.root && <p className="error" role="alert">{errors.root.message}</p>}
       <CampoTexto etiqueta="Nombre"{...register('nombre')} error={errors.nombre?.message}/>
         <label className="campo">
          Categoria
           <select {...register('categoriaId')}>
            <option value="">Selecciona…</option>
                        {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}   
           </select>
            {errors.categoriaId && <small className="error">{errors.categoriaId.message}</small>}

         </label>
       {errorCategorias && <p className="error">{errorCategorias}</p>}
{/* <NuevaCategoria onAgregar={agregar} /> */}

      <CampoTexto etiqueta="Precio" inputMode="decimal" {...register('precio')}
        error={errors.precio?.message} />
      <CampoTexto etiqueta="Stock" inputMode="numeric" {...register('stock')}
        error={errors.stock?.message} />


      <div className="acciones derecha">
        <button type="button" className="secundario" onClick={onCancelar} disabled={isSubmitting}>
          Cancelar
        </button>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}
