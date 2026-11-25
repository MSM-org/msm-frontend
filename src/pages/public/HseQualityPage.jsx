import { useEffect } from 'react'
import Icon from '../../components/Icon'

const pillars = [
  {
    number: '01',
    icon: 'shield-plus',
    title: 'Safety First',
    body: 'MSM recognizes that safe execution is essential to successful project delivery. Site teams are expected to follow project HSE requirements, use appropriate PPE, maintain safe working practices and coordinate activities with project management and site supervision.',
  },
  {
    number: '02',
    icon: 'checklist',
    title: 'Quality in Execution',
    body: 'Our approach focuses on completing works in accordance with approved drawings, specifications, material requirements and relevant project procedures. Engineering and supervision teams coordinate installation activities and support inspection, testing and close-out requirements.',
  },
  {
    number: '03',
    icon: 'engineering',
    title: 'Industry Practices',
    body: 'Our HVAC work is carried out with reference to recognized industry practices and standards including ASHRAE, SMACNA and applicable HVAC requirements, aligned with the specific standards and project requirements applicable to each contract.',
    showStandards: true,
  },
  {
    number: '04',
    icon: 'check-circle',
    title: 'Testing & Commissioning',
    body: 'MSM supports testing and commissioning of installed HVAC systems within its project scope to help verify readiness, performance and handover requirements.',
  },
]

export default function HseQualityPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'HSE & Quality — MSM Technical Services L.L.C'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <main className="flex-1 bg-white font-sans text-[#1B1B1E]">
      

      <div className="bg-white py-10 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 px-6 md:grid-cols-2">
          {pillars.map(({ number, icon, title, body, showStandards }) => (
            <article key={number} className="flex h-full flex-col justify-between gap-4 rounded-md border border-[#C4C6CF] bg-white p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded bg-[#ECF0FF] text-[#005CBC]">
                    <Icon name={icon} className="size-6" />
                  </span>
                  <span className="font-label text-xs font-medium text-[#005CBC]">{number}</span>
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0B2545] md:text-2xl">{title}</h2>
                <p className="text-sm text-[#44474E] md:text-base">{body}</p>
              </div>
              {showStandards && (
                <div className="flex flex-wrap items-center gap-3 pt-2 font-label">
                  <span className="badge h-auto rounded border-0 bg-[#0B2545] px-3.5 py-1.5 text-sm font-medium text-white">ASHRAE</span>
                  <span className="badge h-auto rounded border border-[#005CBC] bg-[#ECF0FF] px-3.5 py-1.5 text-sm font-medium text-[#002F66]">SMACNA</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
