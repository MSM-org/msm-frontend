export default function Brand({ size, truncate = false }) {
  return (
    <>
      <img src={import.meta.env.BASE_URL + 'favicon.svg'} width={size} height={size} className="shrink-0" alt="" />
      <span className={`font-heading text-sm font-semibold tracking-wide uppercase ${truncate ? 'truncate' : ''}`}>
        MSM Technical Services L.L.C
      </span>
    </>
  )
}
