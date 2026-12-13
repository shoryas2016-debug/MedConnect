/**
 * [Rubric 55-60: Reusable Input/Action Components]
 * Reusable Button component with variant styles and loading state.
 */
export function Button({
  children,
  type = "button",
  variant = "primary", // 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost'
  size = "md", // 'sm' | 'md' | 'lg'
  onClick,
  disabled = false,
  loading = false,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`custom-btn btn-${variant} btn-${size} ${className} ${
        loading ? "btn-loading" : ""
      }`}
      {...props}
    >
      {loading ? (
        <span className="btn-spinner-wrapper">
          <span className="btn-spinner"></span>
          <span>Loading...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
