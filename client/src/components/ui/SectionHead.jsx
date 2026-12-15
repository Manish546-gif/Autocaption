export function SectionHead({ number, title, light }) {
  return (
    <div className={`section-head ${light ? "light" : ""}`}>
      <span>{number}</span>
      <h2>{title}</h2>
    </div>
  );
}
