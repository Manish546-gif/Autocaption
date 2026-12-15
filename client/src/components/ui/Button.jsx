export function Button({
  children,
  variant = "primary",
  disabled,
  loading,
  className = "",
  onClick,
  type = "button",
  ...props
}) {
  const base = "button";
  const variantClass = `button-${variant}`;
  return (
    <button
      type={type}
      className={`${base} ${variantClass} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="spinner" />}
      {children}
    </button>
  );
}
