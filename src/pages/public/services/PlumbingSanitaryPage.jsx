import { Link } from 'react-router'
import plumbing from '../../../assets/home/plumbing.webp'
import Icon from '../../../components/Icon'
import { usePageSeo } from '../../../utils/seo'

const plumbingScopes = [
  {
    title: 'Domestic Water Supply & Booster Systems',
    description: 'Installation of cold and hot water supply risers, branch distribution piping, transfer and booster pump sets, water tanks and pressure-regulating assemblies.',
    items: ['PPR, copper, PEX & high-pressure piping networks', 'Booster/transfer pumps, float valves & PRV stations', 'Central & point-of-use water heater connections'],
  },
  {
    title: 'Drainage, Soil, Waste & Vent Piping',
    description: 'Properly graded above-ground and underground drainage networks designed for quiet operation, easy maintenance access and reliable discharge.',
    items: ['uPVC, HDPE & acoustic soil and waste risers', 'Floor traps, gully traps, cleanouts & vent cowls', 'HVAC condensate, storm-water & interceptor piping'],
  },
  {
    title: 'Sanitary Ware & Washroom Fit-Out',
    description: 'Accurate setting-out, mounting and final connection of washroom, pantry and utility sanitary fixtures across residential, commercial and public spaces.',
    items: ['WCs, concealed cisterns, washbasins & mixers', 'Accessible washroom grab rails & compliant fittings', 'Kitchen/pantry sinks, ablution areas & utility trim'],
  },
  {
    title: 'Testing, Flushing & Preventative Care',
    description: 'Complete hydrostatic pressure testing, gravity flow checks, system flushing and chlorination prior to handover, supported by ongoing maintenance.',
    items: ['Hydrostatic leak & pressure-retention testing', 'System flushing, disinfection & water quality readiness', 'Valve servicing, leak rectification & pump upkeep'],
  },
]

const qualityChecks = [
  {
    title: 'Coordinated Sleeve & Riser Routing',
    detail: 'Early coordination with structural, HVAC and electrical works prevents slab/beam clashes and preserves ceiling clearances.',
  },
  {
    title: 'Approved Material Compliance',
    detail: 'All pipes, fittings, valves, insulation and sealants are installed strictly in line with project material submittals and consultant approvals.',
  },
  {
    title: 'Accessible Isolation & Maintenance',
    detail: 'Isolation valves, cleanouts and strainer points are positioned with practical maintenance access for facility operators.',
  },
]

const faqs = [
  {
    question: 'What types of properties do your plumbing and sanitary teams serve?',
    answer: 'We execute complete plumbing, drainage and sanitary installations for residential towers, private villas, commercial offices, retail units, mosques and warehouses across Dubai and the UAE.',
  },
  {
    question: 'How do you verify leak-free quality before ceilings and walls are closed?',
    answer: 'Every domestic water line undergoes hydrostatic pressure testing and every drainage run undergoes gravity/head testing and consultant inspection before concealment.',
  },
  {
    question: 'Do you also connect HVAC condensate drains and booster pump sets?',
    answer: 'Yes. Our plumbing teams install insulated condensate drainage networks for FCUs/AHUs as well as domestic water transfer and booster pump assemblies.',
  },
]

const relatedServices = [
  { title: 'HVAC & Ventilation', to: '/services/hvac-ventilation', summary: 'Chilled-water, DX air-conditioning & ventilation ductwork.' },
  { title: 'Electrical Works', to: '/services/electrical-works', summary: 'Containment, lighting, power terminations & electrical upkeep.' },
  { title: 'Technical & Finishing Works', to: '/services/technical-finishing', summary: 'False ceilings, light partitions & floor/wall tiling.' },
]

const PLUMBING_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Plumbing & Sanitary Installation Services',
    serviceType: 'Plumbing, Drainage & Sanitary Fit-Out',
    description: 'Professional domestic water supply, booster pumps, soil and waste drainage networks, sanitary ware installation and hydrostatic testing in Dubai and the UAE.',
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
      { '@type': 'ListItem', position: 3, name: 'Plumbing & Sanitary', item: '/services/plumbing-sanitary' },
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

export default function PlumbingSanitaryPage() {
  usePageSeo({
    title: 'Plumbing & Sanitary Installation in Dubai | Water Supply & Drainage — MSM Technical Services',
    description: 'Dependable plumbing and sanitary contractor in Dubai, UAE. Hot and cold water piping, booster pump sets, uPVC/HDPE drainage, sanitary ware fit-out, pressure testing and disinfection.',
    path: '/services/plumbing-sanitary',
    image: plumbing,
    jsonLd: PLUMBING_JSON_LD,
  })

  return (
    <main className="flex-1 bg-white font-sans text-[#1B1B1E] antialiased">
      <header className="border-b border-[#C4C6CF] bg-white py-8 md:py-14">
        <div className="mx-auto max-w-7xl px-6">
          <nav aria-label="Breadcrumbs" className="service-breadcrumb mb-6 text-sm font-medium text-[#44474E]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Home</Link></li>
              <li><Link to="/services" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Services</Link></li>
              <li><Link to="/services/plumbing-sanitary" aria-current="page" className="font-semibold text-[#0B2545]">Plumbing &amp; Sanitary</Link></li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ECF0FF] px-3.5 py-1.5 font-heading text-xs font-semibold text-[#002F66]">
                <Icon name="droplet" className="size-4 shrink-0 text-[#005CBC]" />
                Core Discipline · Water Supply &amp; Drainage
              </div>
              <h1 className="text-balance font-heading text-3xl font-bold tracking-[-0.25px] text-[#0B2545] md:text-5xl">
                Plumbing &amp; Sanitary Installation in Dubai
              </h1>
              <p className="max-w-2xl text-pretty text-base leading-relaxed text-[#44474E] md:text-lg">
                We provide complete plumbing, water distribution, drainage and sanitary fixture installations for residential buildings, villas, commercial developments, mosques and industrial facilities across Dubai and the UAE.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1 font-heading text-sm font-semibold">
                <Link to="/contact#rfq-form" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#005CBC] px-6 py-3 text-white transition-colors hover:bg-[#0B2545]">
                  <Icon name="quote" className="size-4" /> Request Plumbing Quote
                </Link>
                <Link to="/projects" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#0B2545] px-6 py-3 text-[#0B2545] transition-colors hover:bg-[#EFF2F7]">
                  View Delivered Projects
                </Link>
              </div>
            </div>

            <div className="overflow-clip rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-2 lg:col-span-5">
              <img
                src={plumbing}
                alt="Technician assembling brass plumbing fitting on insulated water supply piping"
                width="768"
                height="512"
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
              Plumbing &amp; Sanitary Capabilities
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-[#44474E]">
              Every piping run, pump connection and washroom fixture is installed with clean workmanship, verified falls and full pressure testing.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {plumbingScopes.map(scope => (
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
              Built for Dependable Daily Operation
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-[#44474E]">
              Plumbing networks sit behind walls, ceilings and slabs — so disciplined installation and inspection before closure are essential.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {qualityChecks.map(item => (
              <div key={item.title} className="flex flex-col gap-3 rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-6">
                <span className="flex size-10 items-center justify-center rounded-md bg-[#ECF0FF] text-[#005CBC]">
                  <Icon name="shield" className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#0B2545]">{item.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-[#44474E]">{item.detail}</p>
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
              <details key={faq.question} name="plumbing-faq" className="service-faq rounded-xl border border-[#CFD5DF] bg-white px-6 py-4">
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
