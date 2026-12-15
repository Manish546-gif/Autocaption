export function Logo({ onClick, className = "" }) {
  return (
    <button className={`logo ${className}`} onClick={onClick} aria-label="SUBSCRIPT home">
      <span className="logo-mark">
        <span />
        <span />
        <span />
      </span>
      SUBSCRIPT
    </button>
  );
}
