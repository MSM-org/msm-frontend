import { Link } from 'react-router'
import electrical from '../../../assets/home/electrical.webp'
import Icon from '../../../components/Icon'
import { usePageSeo } from '../../../utils/seo'

const electricalScopes = [
  {
    title: 'Containment & Small Power Wiring',
    description: 'Neat, code-compliant installation of electrical containment systems, branch circuit wiring, socket outlets and dedicated power feeds across building zones.',
    items: ['GI conduits, cable trays, trunking & flexible drops', 'Power sockets, switches, spurs & floor boxes', 'Weatherproof isolators for rooftop & plant-room MEP equipment'],
  },
  {
    title: 'Lighting & Fixture Installation',
    description: 'Supply coordination, mounting, wiring and replacement of interior, architectural, industrial high-bay and outdoor lighting systems.',
    items: ['Recessed LED panels, downlights & linear fixtures', 'Warehouse high-bay, corridor & facade lighting', 'Emergency/exit luminaires & motion/daylight controls'],
  },
  {
    title: 'Distribution Boards & MEP Controls',
    description: 'Clean final sub-distribution board dressing, circuit labeling, protective device replacement and control terminations for HVAC and pumping systems.',
    items: ['DB dressing, MCB / RCCB / ELCB terminations & schedules', 'Power & control terminations for FCU, AHU & pump panels', 'Earthing, equipotential bonding & continuity checks'],
  },
  {
    title: 'Electrical Repair & Preventive Maintenance',
    description: 'Responsive troubleshooting, fault isolation and scheduled electrical maintenance to minimize downtime and keep commercial and residential properties safe.',
    items: ['Circuit fault tracing, load checks & breaker replacement', 'Fixture, ballast/driver & wiring refurbishment', 'Insulation resistance, polarity & functional testing'],
  },
]

const safetyPractices = [
  {
    icon: 'shield-plus',
    title: 'Lockout & Safe Isolation',
    body: 'Strict de-energization, isolation verification and PPE compliance before working on live panels or equipment circuits.',
  },
  {
    icon: 'checklist',
    title: 'Clear Circuit Identification',
    body: 'Organized cable ferruling, color coding and updated distribution board schedules so facility teams can manage circuits safely.',
  },
  {
    icon: 'engineering',
    title: 'Integrated MEP Coordination',
    body: 'Electrical power feeds and isolators are coordinated directly with HVAC chillers, FCUs, exhaust fans and booster pumps.',
  },
]

const faqs = [
  {
    question: 'Does MSM handle both new electrical fit-out wiring and maintenance repairs?',
    answer: 'Yes. We deliver electrical containment, small power wiring, lighting installation and DB dressing for project fit-outs, alongside ongoing fault diagnosis, fixture repair and preventive electrical maintenance.',
  },
  {
    question: 'Can your electrical team connect power and isolators for HVAC and pump equipment?',
    answer: 'Yes. Coordinating MEP power terminations internally ensures chillers, FAHUs, FCUs, exhaust fans and booster pump sets receive properly rated isolators, earthing and testing.',
  },
  {
    question: 'How can we request an electrical scope quotation?',
    answer: 'You can upload electrical drawings, lighting schedules or BOQs directly through our Request for Quotation page and our engineering team will review and respond promptly.',
  },
]

const relatedServices = [
  { title: 'HVAC & Ventilation', to: '/services/hvac-ventilation', summary: 'Chilled-water, DX air-conditioning & ventilation ductwork.' },
  { title: 'Plumbing & Sanitary', to: '/services/plumbing-sanitary', summary: 'Water supply, drainage piping & sanitary installations.' },
  { title: 'Technical & Finishing Works', to: '/services/technical-finishing', summary: 'False ceilings, light partitions & floor/wall tiling.' },
]

const ELECTRICAL_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Electrical Works & Maintenance',
    serviceType: 'Electrical Fitting, Lighting & Maintenance',
    description: 'Electrical containment, small power wiring, lighting installation, sub-distribution board dressing, MEP power terminations and electrical maintenance in Dubai and the UAE.',
    areaServed: { '@type': 'City', name: 'Dubai' },
    provider: {
      '@type': 'Organization',
      name: 'MSM Technical Services L.L.C',
      address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: '/services' },
      { '@type': 'ListItem', position: 3, name: 'Electrical Works', item: '/services/electrical-works' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  },
]

export default function ElectricalWorksPage() {
  usePageSeo({
    title: 'Electrical Works & Maintenance in Dubai | Lighting, Containment & MEP Power — MSM Technical Services',
    description: 'Professional electrical fitting, containment, LED lighting installation, DB dressing, MEP equipment power terminations and electrical maintenance services in Dubai and the UAE.',
    path: '/services/electrical-works',
    image: electrical,
    jsonLd: ELECTRICAL_JSON_LD,
  })

  return (
    <main className="flex-1 bg-white font-sans text-[#1B1B1E] antialiased">
      <header className="border-b border-[#C4C6CF] bg-white py-8 md:py-14">
        <div className="mx-auto max-w-7xl px-6">
          <nav aria-label="Breadcrumbs" className="service-breadcrumb mb-6 text-sm font-medium text-[#44474E]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Home</Link></li>
              <li><Link to="/services" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Services</Link></li>
              <li><Link to="/services/electrical-works" aria-current="page" className="font-semibold text-[#0B2545]">Electrical Works</Link></li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ECF0FF] px-3.5 py-1.5 font-heading text-xs font-semibold text-[#002F66]">
                <Icon name="bolt" className="size-4 shrink-0 text-[#005CBC]" />
                Core Discipline · Power, Lighting &amp; Maintenance
              </div>
              <h1 className="text-balance font-heading text-3xl font-bold tracking-[-0.25px] text-[#0B2545] md:text-5xl">
                Electrical Works &amp; Maintenance in Dubai
              </h1>
              <p className="max-w-2xl text-pretty text-base leading-relaxed text-[#44474E] md:text-lg">
                MSM Technical Services L.L.C provides reliable electrical fitting, containment, lighting installation, MEP equipment power terminations and ongoing electrical repair and maintenance across Dubai and the UAE.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1 font-heading text-sm font-semibold">
                <Link to="/contact#rfq-form" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#005CBC] px-6 py-3 text-white transition-colors hover:bg-[#0B2545]">
                  <Icon name="quote" className="size-4" /> Request Electrical Quote
                </Link>
                <Link to="/projects" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#0B2545] px-6 py-3 text-[#0B2545] transition-colors hover:bg-[#EFF2F7]">
                  View Delivered Projects
                </Link>
              </div>
            </div>

            <div className="overflow-clip rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-2 lg:col-span-5">
              <img
                src={electrical}
                alt="Electrician testing circuit breakers inside a structured distribution board"
                width="768"
                height="511"
                fetchPriority="high"
                className="block aspect-3/2 size-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-[#C4C6CF] bg-[#F5F7FA] py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance font-heading text-2xl font-bold text-[#0B2545] md:text-3xl">
              Electrical Scope of Services
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-[#44474E]">
              Supporting new fit-outs, building upgrades, mechanical plant power connections and responsive electrical maintenance.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {electricalScopes.map(scope => (
              <article key={scope.title} className="flex flex-col justify-between gap-4 rounded-xl border border-[#CFD5DF] bg-white p-6 md:p-8">
                <div className="flex flex-col gap-3">
                  <h3 className="font-heading text-xl font-bold text-[#0B2545]">{scope.title}</h3>
                  <p className="text-pretty text-sm leading-relaxed text-[#44474E] md:text-base">{scope.description}</p>
                </div>
                <ul role="list" className="flex flex-col gap-2 border-t border-[#E2E7EF] pt-4 text-sm text-[#1B1B1E]">
                  {scope.items.map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Icon name="check-circle" className="mt-0.5 size-4 shrink-0 text-[#005CBC]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#C4C6CF] bg-white py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance font-heading text-2xl font-bold text-[#0B2545] md:text-3xl">
              Safe Execution &amp; Site Discipline
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-[#44474E]">
              Electrical works demand strict safety habits, neat dressing and complete inspection records from first fix through energizing.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {safetyPractices.map(practice => (
              <div key={practice.title} className="flex flex-col gap-3 rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-6">
                <span className="flex size-10 items-center justify-center rounded-md bg-[#ECF0FF] text-[#005CBC]">
                  <Icon name={practice.icon} className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#0B2545]">{practice.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-[#44474E]">{practice.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#C4C6CF] bg-[#F5F7FA] py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-balance font-heading text-2xl font-bold text-[#0B2545] md:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 flex flex-col gap-3">
            {faqs.map(faq => (
              <details key={faq.question} name="electrical-faq" className="service-faq rounded-xl border border-[#CFD5DF] bg-white px-6 py-4">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-heading text-base font-semibold text-[#0B2545]">
                  <span>{faq.question}</span>
                  <Icon name="next" className="service-faq-chevron size-4 shrink-0 text-[#005CBC]" />
                </summary>
                <p className="pt-3 text-pretty text-sm leading-relaxed text-[#44474E] md:text-base">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-heading text-xl font-bold text-[#0B2545] md:text-2xl">Explore Other Core Services</h2>
            <Link to="/services" className="font-heading text-sm font-semibold text-[#005CBC] hover:text-[#0B2545]">
              ← Back to All Services
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedServices.map(item => (
              <Link
                key={item.to}
                to={item.to}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#CFD5DF] bg-[#F5F7FA] p-6 transition-colors hover:border-[#005CBC] hover:bg-white"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0B2545]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#44474E]">{item.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#005CBC]">
                  View Service <Icon name="arrow" className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
