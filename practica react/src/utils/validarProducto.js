
export function validarProducto({ nombre, categoriaId, precio, stock }) {
  const errores = {}
  const largo = nombre.trim().length

  if (largo < 3 || largo > 100) errores.nombre = 'El nombre debe tener de 3 a 100 caracteres'

if (!categoriaId) errores.categoriaId = 'La categoría es obligatoria'

  if (!(Number(precio) > 0)) errores.precio = 'El precio debe ser mayor que 0'
  else if (!/^\d+(\.\d{1,2})?$/.test(precio.trim())) errores.precio = 'Usa máximo dos decimales, con punto'
  else if (Number(precio) > 99999999.99) errores.precio = 'El precio máximo es 99999999.99'

  if (!/^\d+$/.test(stock.trim())) errores.stock = 'El stock debe ser un entero igual o mayor que 0'
  else if (Number(stock) > 2147483647) errores.stock = 'El stock es demasiado grande'

  return errores
}
