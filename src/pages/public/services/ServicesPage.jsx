import { Link } from 'react-router'
import ventilation from '../../../assets/home/ventilation.webp'
import plumbing from '../../../assets/home/plumbing.webp'
import electrical from '../../../assets/home/electrical.webp'
import finishing from '../../../assets/home/finishing.webp'
import Icon from '../../../components/Icon'
import { usePageSeo } from '../../../utils/seo'

const coreServices = [
  {
    id: 'hvac-ventilation',
    category: 'Mechanical & HVAC',
    scopeBadge: 'Installation, TAB & Maintenance',
    title: 'HVAC & Ventilation',
    to: '/services/hvac-ventilation',
    photo: ventilation,
    width: 768,
    height: 512,
    photoAlt: 'Overhead HVAC ductwork installation inside a commercial building in Dubai',
    facts: [
      { icon: 'pin', text: 'Dubai & UAE' },
      { icon: 'layers', text: 'Chilled-Water, District Cooling & DX' },
      { icon: 'shield', text: 'ASHRAE & SMACNA Reference' },
    ],
    summary: 'Complete air-conditioning and ventilation solutions covering air-cooled chillers, district-cooling interfaces, DX units, GI/PI ductwork, fresh-air handling, testing, balancing and preventative maintenance.',
  },
  {
    id: 'plumbing-sanitary',
    category: 'Water & Drainage',
    scopeBadge: 'Supply, Drainage & Fit-Out',
    title: 'Plumbing & Sanitary',
    to: '/services/plumbing-sanitary',
    photo: plumbing,
    width: 768,
    height: 512,
    photoAlt: 'Technician assembling insulated domestic water piping and brass valve assembly',
    facts: [
      { icon: 'pin', text: 'Dubai & UAE' },
      { icon: 'layers', text: 'Water Supply, Booster Pumps & Drainage' },
      { icon: 'checklist', text: 'Hydrostatic Testing & Disinfection' },
    ],
    summary: 'Professional domestic hot and cold water distribution, transfer and booster pump sets, above-ground and underground drainage networks and sanitary ware installations for residential, commercial and industrial projects.',
  },
  {
    id: 'electrical-works',
    category: 'Power & Lighting',
    scopeBadge: 'Fitting, Termination & Upkeep',
    title: 'Electrical Works',
    to: '/services/electrical-works',
    photo: electrical,
    width: 768,
    height: 511,
    photoAlt: 'Electrician inspecting circuit breakers inside an electrical distribution board',
    facts: [
      { icon: 'pin', text: 'Dubai & UAE' },
      { icon: 'layers', text: 'Containment, Lighting & MEP Power' },
      { icon: 'shield-plus', text: 'Safe Isolation & Load Testing' },
    ],
    summary: 'Safe, disciplined electrical containment, small power wiring, indoor and outdoor lighting installations, sub-distribution board dressing, MEP equipment power terminations and responsive electrical maintenance.',
  },
  {
    id: 'technical-finishing',
    category: 'Interior Technical',
    scopeBadge: 'Ceilings, Partitions & Tiling',
    title: 'Technical & Finishing Works',
    to: '/services/technical-finishing',
    photo: finishing,
    width: 768,
    height: 512,
    photoAlt: 'Completed false ceiling and architectural gypsum partition interior finish',
    facts: [
      { icon: 'pin', text: 'Dubai & UAE' },
      { icon: 'layers', text: 'Gypsum Ceilings, Drywall & Tiling' },
      { icon: 'engineering', text: 'Coordinated MEP Access & Cut-Outs' },
    ],
    summary: 'False ceiling installations, light metal-stud gypsum partitions, floor and wall tiling and associated interior technical services executed in full alignment with above-ceiling and in-wall MEP works.',
  },
]

const SERVICES_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Our Core Services — MSM Technical Services L.L.C',
  description: 'HVAC, ventilation, plumbing, electrical and technical finishing services delivered by MSM Technical Services L.L.C across Dubai and the UAE.',
  itemListElement: coreServices.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      name: service.title,
      description: service.summary,
      url: service.to,
      areaServed: { '@type': 'City', name: 'Dubai' },
      provider: {
        '@type': 'Organization',
        name: 'MSM Technical Services L.L.C',
      },
    },
  })),
}

export default function ServicesPage() {
  usePageSeo({
    title: 'Our Core Services in Dubai | HVAC, Plumbing, Electrical & Finishing — MSM Technical Services',
    description: 'Explore MSM Technical Services L.L.C core capabilities in Dubai and the UAE: HVAC & ventilation, plumbing & sanitary installation, electrical works, false ceilings, partitions and tiling.',
    path: '/services',
    image: ventilation,
    jsonLd: SERVICES_JSON_LD,
  })

  return (
    <main className="project-public">
      <header className="border-b border-[#C4C6CF] bg-white py-10 md:py-14">
        <div className="project-container">
          <div className="flex max-w-3xl flex-col gap-3">
            <span className="font-label text-xs font-semibold tracking-wider text-[#005CBC] uppercase">Technical Capabilities</span>
            <h1 className="text-balance font-heading text-3xl font-bold tracking-[-0.25px] text-[#0B2545] md:text-4xl">
              Our Core Services
            </h1>
            <p className="text-pretty text-base leading-relaxed text-[#44474E] md:text-lg">
              MSM Technical Services L.L.C delivers dependable HVAC, ventilation, plumbing, electrical and technical finishing works across Dubai and the UAE — from engineering mobilization through testing, commissioning and handover.
            </p>
          </div>
        </div>
      </header>

      <div className="project-container py-8 md:py-12">
        <div className="project-results-bar">
          <p>Showing all <strong>{coreServices.length}</strong> core technical services</p>
          <p>Dubai &amp; United Arab Emirates</p>
        </div>

        <ul role="list" className="project-row-list">
          {coreServices.map((service, index) => (
            <li key={service.id} className="project-row-item">
              <article className="project-row-card">
                <div className="project-row-details">
                  <div className="project-row-badges">
                    <span className="project-type-pill">{service.category}</span>
                    <span className="project-status-pill project-status-active">
                      <span className="project-status-dot" aria-hidden="true" />
                      {service.scopeBadge}
                    </span>
                  </div>

                  <h2>
                    <Link to={service.to} className="project-card-link">{service.title}</Link>
                  </h2>

                  <ul role="list" className="project-row-facts">
                    {service.facts.map(fact => (
                      <li key={fact.text}>
                        <Icon name={fact.icon} className="size-4 shrink-0 text-[#005CBC]" />
                        <span>{fact.text}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="project-row-summary">{service.summary}</p>

                  <span className="project-row-cta" aria-hidden="true">
                    View service details <Icon name="arrow" className="size-4 project-row-cta-icon" />
                  </span>
                </div>

                <img
                  src={service.photo}
                  alt={service.photoAlt}
                  width={service.width}
                  height={service.height}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  decoding={index === 0 ? 'sync' : 'async'}
                  className="project-image project-row-media"
                />
              </article>
            </li>
          ))}
        </ul>
      </div>

      <section className="border-t border-[#C4C6CF] bg-white py-10 md:py-14">
        <div className="project-container">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#CFD5DF] bg-[#F5F7FA] p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl">
              <h2 className="text-balance font-heading text-xl font-bold text-[#0B2545] md:text-2xl">
                Need a quotation for single-discipline or complete MEP works?
              </h2>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-[#44474E] md:text-base">
                Share your drawings, BOQ or scope description with our engineering team for a responsive technical proposal.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3 font-heading text-sm font-semibold">
              <Link to="/contact#rfq-form" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#005CBC] px-5 py-2.5 text-white transition-colors hover:bg-[#0B2545]">
                <Icon name="quote" className="size-4" /> Request a Quote
              </Link>
              <Link to="/contact#contact-company" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#0B2545] bg-white px-5 py-2.5 text-[#0B2545] transition-colors hover:bg-[#EFF2F7]">
                <Icon name="mail" className="size-4" /> Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
