export default function MaterialSymbol({ name, className }) {
  return <span aria-hidden="true" className={`material-symbol ${className}`}>{name}</span>
}
