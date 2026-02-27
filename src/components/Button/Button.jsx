function Button({ children, variant = 'primary', type = 'button', ...props }) {
  const className = variant === 'secondary' ? 'btn btn-secondary' : 'btn'
  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  )
}

export default Button
