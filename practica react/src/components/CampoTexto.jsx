export default function CampoTexto({ etiqueta, error, ...props }) {
  return (
    <label className="campo">
      {etiqueta}
      <input {...props} aria-invalid={Boolean(error)} />
      {error && <small className="error">{error}</small>}
    </label>
  )
}
