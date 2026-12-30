import { z } from 'zod'

export const productoValidar = z.object({
  nombre: z.string().trim()
    .min(3, 'Mínimo 3 caracteres')
    .max(100, 'Máximo 100 caracteres'),
  categoriaId: z.string()
    .min(1, 'La categoría es obligatoria')
    .transform(Number),
  precio: z.string().trim()
    .regex(/^\d+(\.\d{1,2})?$/, 'Número con máximo dos decimales')
    .transform(Number)
    .pipe(z.number()
      .positive('El precio debe ser mayor que 0')
      .max(99999999.99, 'El precio máximo es 99999999.99')),
  stock: z.string().trim()
    .regex(/^\d+$/, 'El stock debe ser un entero igual o mayor que 0')
    .transform(Number)
    .pipe(z.number().max(2147483647, 'El stock es demasiado grande')),
})