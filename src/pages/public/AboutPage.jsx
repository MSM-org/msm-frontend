import { useEffect } from 'react'
import orgChartImg from '../../assets/about/organization-chart.png'
import MaterialSymbol from '../../components/MaterialSymbol'

const container = 'mx-auto max-w-7xl px-6'
const heading = 'font-heading text-[26px]/8 font-bold tracking-[-0.25px] text-[#0B2545] md:text-4xl/11 md:tracking-[-0.5px]'
const card = 'flex flex-col rounded-lg border border-[#C4C6CF] border-t-4 bg-white p-8'
const body = 'text-pretty text-base/[26px] text-[#44474E]'

function CardHeading({ icon, children }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[#ECF0FF] text-[#005CBC]">
        <MaterialSymbol name={icon} className="text-xl font-semibold" />
      </span>
      <h2 className="font-heading text-[28px]/9 font-semibold tracking-[-0.25px] text-[#0B2545]">{children}</h2>
    </div>
  )
}

export default function AboutPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'About Us — MSM Technical Services L.L.C'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <main className="flex-1 bg-white font-sans text-[#1B1B1E] antialiased">
      <section aria-labelledby="about-msm" className="border-b border-[#C4C6CF] bg-white py-12 md:py-20">
        <div className={container}>
          <div className="flex max-w-4xl flex-col gap-5">
            <h1 id="about-msm" className={heading}>About MSM Technical Services</h1>
            <p className="text-pretty text-lg/7 text-[#44474E]">
              MSM Technical Services L.L.C is a privately operated technical services company based in Dubai, UAE. The company supports commercial, residential and industrial projects with a particular focus on air-conditioning, ventilation and associated building-services works.
            </p>
            <p className="text-pretty text-lg/7 text-[#44474E]">
              Our team includes project management, engineering, supervision, HSE, drafting and skilled technical manpower. This structure allows MSM to coordinate site activities efficiently while maintaining focus on quality, safety, progress and client requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#C4C6CF] bg-[#F5F7FA] py-12 md:py-20">
        <div className={`${container} grid grid-cols-1 items-stretch gap-6 md:grid-cols-2`}>
          <article className={`${card} h-full gap-4 border-t-[#0B2545]`}>
            <CardHeading icon="flag">Our Mission</CardHeading>
            <p className={body}>
              To deliver dependable technical services through professional project management, skilled manpower, safe working practices and consistent execution quality.
            </p>
          </article>
          <article className={`${card} h-full gap-4 border-t-[#005CBC]`}>
            <CardHeading icon="visibility">Our Vision</CardHeading>
            <p className={body}>
              To be a trusted technical-services partner in the UAE, recognized for reliable project execution, responsive support and long-term client relationships.
            </p>
          </article>
          <article className={`${card} justify-between gap-6 border-t-[#0B2545] md:col-span-2 lg:flex-row lg:items-center`}>
            <div className="flex max-w-3xl flex-col gap-4">
              <CardHeading icon="verified_user">Our Commitment</CardHeading>
              <p className={body}>
                We aim to build strong business relationships through reliable execution, qualified personnel and a clear commitment to project schedules. Our HVAC work is carried out with reference to recognized industry practices and standards including ASHRAE, SMACNA and applicable HVAC requirements.
              </p>
            </div>
            <ul className="flex shrink-0 flex-wrap items-center gap-3">
              {['ASHRAE Reference', 'SMACNA Reference'].map(label => (
                <li key={label} className="badge flex h-auto items-center gap-2 rounded-md border border-[#005CBC] bg-[#ECF0FF] px-4 py-2.5 font-heading text-[13px]/[18px] font-semibold tracking-[0.25px] text-[#002F66]">
                  <MaterialSymbol name="verified" className="text-lg font-normal text-[#005CBC]" />
                  {label}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section aria-labelledby="organization-structure" className="bg-white py-12 md:py-20">
        <div className={`${container} flex flex-col gap-8`}>
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h2 id="organization-structure" className={heading}>Our Organization Structure</h2>
          </div>
          <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-lg border border-[#C4C6CF] bg-white">
            <img src={orgChartImg} alt="MSM Technical Services L.L.C Organization Chart" width="1024" height="687" loading="lazy" className="block h-auto w-full" />
          </div>
        </div>
      </section>
    </main>
  )
}
