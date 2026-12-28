import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { productoValidar } from '.utils/productoValidarZOD'
import CampoTexto from './CampoTexto'
//import { validarProducto } from '../utils/validarProducto'
import { CATEGORIAS } from '../utils/categorias'

const VACIO = { nombre: '', categoriaId: '', precio: '', stock: '' }

export default function ProductoForm({ inicial = VACIO, onGuardar, onCancelar }) {
   const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
   } = useForm({ resolver: zodResolver(productoValidar), defaultValues: inicial })


  async function enviar(producto) {
     try {
          await onGuardar(producto)
     } catch (error){
        setError({'root':(error.message)})

        Object.entries(error.campos ?? {}).forEach(([campo,texto]) => {
         const nombre = campo.charAt(0).toLowerCase() + campo.slice(1)
         if(nombre in VACIO) setError (nombre,{message :textos[0]})
        })

     }
  }


  return (
    <form onSubmit={handleSubmit(enviar)} noValidate>
      {errors.root && <p className="error" role="alert">{errors.root.message}</p>}
       <CampoTexto etiqueta="Nombre"{...register('nombre')} errors={errors.nombre?.message}/>
         <label className="campo">
          Categoria
           <select {...register('categoriaId')}>
            <option value="">Selecciona…</option>
                        {CATEGORIAS.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}   
           </select>
            {errores.categoriaId && <small className="error">{errores.categoriaId}</small>}

         </label>
       

      <CampoTexto etiqueta="Precio" inputMode="decimal" {...register('precio')}
        error={errors.precio?.message} />
      <CampoTexto etiqueta="Stock" inputMode="numeric" {...register('stock')}
        error={errors.stock?.message} />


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
