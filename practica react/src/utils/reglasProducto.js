export const reglas = {
  nombre: {
    validate: (v) =>
      (v.trim().length >= 3 && v.trim().length <= 100) || 'De 3 a 100 caracteres',
  },
  categoriaId: { required: 'La categoría es obligatoria' },
  precio: {
    required: 'El precio es obligatorio',
    pattern: { value: /^\d+(\.\d{1,2})?$/, message: 'Máximo dos decimales' },
    validate: (v) =>
      (Number(v) > 0 && Number(v) <= 99999999.99) || 'Precio fuera de rango',
  },
  stock: {
    required: 'El stock es obligatorio',
    pattern: { value: /^\d+$/, message: 'Debe ser un entero de 0 o más' },
    max: { value: 2147483647, message: 'Stock demasiado grande' },
  },
}