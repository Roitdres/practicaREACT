import {z} from 'zod'

export const  productoValidar = z.object({
    nombre:z.string().trim()
    .min(3,'Minimo 3 caracteres')
    .max(100,'Maxi 100 caracteres'),
    categoriaId: z.string()
    .min(1,'Minimo 1 caracter')
    .tranform(Number),
    precio : z.number().trim()
    .positive('El numero deber ser mayor a 0')
    .max(99999999.99,'El precio máximo es 99999999.99')
    .regex(!/^\d+(\.\d{1,2})?$/,'Maximo 2 deciamles '),
    stock:z.number().trim()
    .regex(!/^\d+$/,'El stock debe ser un entero igual o mayor que 0')
    .positive()
    .max(2147483647,'El stock es demasiado grande')

    
})