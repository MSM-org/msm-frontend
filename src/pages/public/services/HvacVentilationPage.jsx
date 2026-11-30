import { Link } from 'react-router'
import ventilation from '../../../assets/home/ventilation.webp'
import plantRoom from '../../../assets/home/mechanical-plant.webp'
import Icon from '../../../components/Icon'
import { usePageSeo } from '../../../utils/seo'

const systemScopes = [
  {
    title: 'Chilled-Water & District Cooling',
    description: 'Air-cooled chillers, district-cooling heat-exchanger interfaces, chilled-water piping networks, pumps, valve packages, FAHUs, AHUs and fan-coil units.',
    items: ['Insulated CHW supply & return risers', 'PICV, DRV & valve station assemblies', 'Chiller plant & rooftop mechanical works'],
  },
  {
    title: 'DX & Split Air-Conditioning',
    description: 'Direct-expansion cooling installations tailored for villas, residential buildings, retail units, offices and light industrial spaces across Dubai.',
    items: ['Ducted split & VRF / VRV multi-split systems', 'Rooftop package units & decorative splits', 'Refrigerant copper piping, drain & controls'],
  },
  {
    title: 'Ventilation & Air Distribution',
    description: 'Fabrication coordination and site installation of supply, return, fresh-air and extract ductwork for healthy indoor air quality and thermal comfort.',
    items: ['GI & pre-insulated (PI) ductwork installation', 'Kitchen, washroom, warehouse & car-park extract', 'Volume/fire dampers, diffusers, grilles & louvers'],
  },
  {
    title: 'Testing, Balancing & Maintenance',
    description: 'Methodical pre-commissioning, air and water balancing, operational verification and scheduled maintenance to keep installed systems running reliably.',
    items: ['Airflow & hydronic TAB coordination', 'Acoustic, thermal & condensation checks', 'Preventative & corrective HVAC servicing'],
  },
]

const sectors = [
  'Multi-storey residential buildings',
  'Private villas & residential compounds',
  'Commercial offices & retail developments',
  'Warehouses & industrial facilities',
  'Mosques & community buildings',
  'Plant rooms & equipment retrofits',
]

const faqs = [
  {
    question: 'What HVAC cooling systems does MSM install and maintain in Dubai?',
    answer: 'MSM Technical Services installs and maintains air-cooled chiller plants, district-cooling secondary networks, VRF/VRV multi-split systems, ducted split units, package rooftops, FAHUs, AHUs, FCUs and extract/supply ventilation ductwork.',
  },
  {
    question: 'Which industry standards guide your HVAC and ductwork execution?',
    answer: 'All HVAC and ventilation works are executed in accordance with approved consultant drawings, project specifications and recognized industry practices including ASHRAE and SMACNA standards.',
  },
  {
    question: 'Do you support testing and commissioning before project handover?',
    answer: 'Yes. Our engineering and supervision teams support pressure testing, flushing, air and water balancing (TAB) and functional commissioning within our assigned contract scope.',
  },
]

const relatedServices = [
  { title: 'Plumbing & Sanitary', to: '/services/plumbing-sanitary', summary: 'Domestic water supply, drainage piping & sanitary installations.' },
  { title: 'Electrical Works', to: '/services/electrical-works', summary: 'Containment, lighting, power terminations & electrical upkeep.' },
  { title: 'Technical & Finishing Works', to: '/services/technical-finishing', summary: 'False ceilings, light partitions & floor/wall tiling.' },
]

const HVAC_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'HVAC & Ventilation Services',
    serviceType: 'HVAC Installation, Ventilation & Maintenance',
    description: 'Installation, maintenance, chilled-water systems, district cooling, DX systems, ventilation ductwork, testing and commissioning in Dubai and the UAE.',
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
      { '@type': 'ListItem', position: 3, name: 'HVAC & Ventilation', item: '/services/hvac-ventilation' },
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

export default function HvacVentilationPage() {
  usePageSeo({
    title: 'HVAC & Ventilation Services in Dubai | Chiller, DX & Ductwork — MSM Technical Services',
    description: 'Professional HVAC and ventilation contractor in Dubai, UAE. Chilled-water systems, district cooling, DX air-conditioning, GI/PI ductwork, testing, commissioning and maintenance.',
    path: '/services/hvac-ventilation',
    image: ventilation,
    jsonLd: HVAC_JSON_LD,
  })

  return (
    <main className="flex-1 bg-white font-sans text-[#1B1B1E] antialiased">
      <header className="border-b border-[#C4C6CF] bg-white py-8 md:py-14">
        <div className="mx-auto max-w-7xl px-6">
          <nav aria-label="Breadcrumbs" className="service-breadcrumb mb-6 text-sm font-medium text-[#44474E]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Home</Link></li>
              <li><Link to="/services" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Services</Link></li>
              <li><Link to="/services/hvac-ventilation" aria-current="page" className="font-semibold text-[#0B2545]">HVAC &amp; Ventilation</Link></li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ECF0FF] px-3.5 py-1.5 font-heading text-xs font-semibold text-[#002F66]">
                <Icon name="wind" className="size-4 shrink-0 text-[#005CBC]" />
                Core Discipline · Mechanical &amp; Air Conditioning
              </div>
              <h1 className="text-balance font-heading text-3xl font-bold tracking-[-0.25px] text-[#0B2545] md:text-5xl">
                HVAC &amp; Ventilation Services in Dubai
              </h1>
              <p className="max-w-2xl text-pretty text-base leading-relaxed text-[#44474E] md:text-lg">
                MSM Technical Services L.L.C delivers end-to-end air-conditioning and ventilation installation, maintenance, testing and commissioning across Dubai and the UAE — spanning air-cooled chillers, district-cooling interfaces and DX systems across varied tonnage capacities.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1 font-heading text-sm font-semibold">
                <Link to="/contact#rfq-form" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#005CBC] px-6 py-3 text-white transition-colors hover:bg-[#0B2545]">
                  <Icon name="quote" className="size-4" /> Request HVAC Quote
                </Link>
                <Link to="/projects" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#0B2545] px-6 py-3 text-[#0B2545] transition-colors hover:bg-[#EFF2F7]">
                  See HVAC Project Experience
                </Link>
              </div>
            </div>

            <div className="overflow-clip rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-2 lg:col-span-5">
              <img
                src={ventilation}
                alt="Installed overhead HVAC ductwork inside a commercial building in Dubai"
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
              Technical Scope &amp; Systems Covered
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-[#44474E]">
              From heavy chilled-water plant rooms to villa DX packages, our site engineers and HVAC technicians execute complete mechanical scopes.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {systemScopes.map(scope => (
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
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12">
          <div className="overflow-clip rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-2 lg:col-span-5">
            <img
              src={plantRoom}
              alt="Technician adjusting chilled-water piping and valves in a mechanical plant room"
              width="1100"
              height="825"
              loading="lazy"
              decoding="async"
              className="block aspect-4/3 size-full rounded-lg object-cover"
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <h2 className="text-balance font-heading text-2xl font-bold text-[#0B2545] md:text-3xl">
              Reference Standards &amp; Facility Types
            </h2>
            <p className="text-pretty text-base leading-relaxed text-[#44474E]">
              Our HVAC installation and commissioning activities are carried out in accordance with approved project drawings, consultant specifications and recognized industry practices including ASHRAE and SMACNA guidelines.
            </p>
            <div className="flex flex-wrap items-center gap-3 font-label text-xs font-semibold">
              <span className="rounded-md bg-[#0B2545] px-3.5 py-2 text-white">ASHRAE Reference Practices</span>
              <span className="rounded-md border border-[#005CBC] bg-[#ECF0FF] px-3.5 py-2 text-[#002F66]">SMACNA Ductwork Standards</span>
              <span className="rounded-md border border-[#C4C6CF] bg-[#F5F7FA] px-3.5 py-2 text-[#0B2545]">TAB &amp; Handover Support</span>
            </div>

            <div className="mt-2">
              <h3 className="font-heading text-base font-bold text-[#0B2545]">Typical Project Applications</h3>
              <ul role="list" className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {sectors.map(sector => (
                  <li key={sector} className="flex items-center gap-2.5 rounded-lg border border-[#E2E7EF] bg-[#F5F7FA] px-3.5 py-2.5 text-sm font-medium text-[#1B1B1E]">
                    <Icon name="building" className="size-4 shrink-0 text-[#005CBC]" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>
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
              <details key={faq.question} name="hvac-faq" className="service-faq rounded-xl border border-[#CFD5DF] bg-white px-6 py-4">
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
