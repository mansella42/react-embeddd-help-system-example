function FormGroup({ label, id, children, fullWidth }) {
  return (
    <div className="form-group" style={fullWidth ? { flex: '1 1 100%' } : undefined}>
      {label && (
        <label htmlFor={id}>{label}</label>
      )}
      {children}
    </div>
  )
}

export default FormGroup
