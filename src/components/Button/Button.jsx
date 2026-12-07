import './Button.css'

// Reusable button. variant: "primary" | "secondary" | "danger"
function Button({ children, onClick, type = 'button', variant = 'primary', ariaLabel }) {
  return (
    <button type={type} className={`btn btn-${variant}`} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  )
}

export default Button
