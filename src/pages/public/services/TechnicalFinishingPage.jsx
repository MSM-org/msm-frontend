import { Link } from 'react-router'
import finishing from '../../../assets/home/finishing.webp'
import Icon from '../../../components/Icon'
import { usePageSeo } from '../../../utils/seo'

const finishingScopes = [
  {
    title: 'False Ceiling Installations',
    description: 'Supply and installation of architectural and functional suspended ceilings coordinated cleanly around HVAC grilles, lighting and fire-life-safety services.',
    items: ['Plain, stepped & bulkhead gypsum board ceilings', 'Moisture-resistant gypsum ceilings for wet areas', '60×60 acoustic mineral-fiber & aluminum clip-in tiles'],
  },
  {
    title: 'Light Partitions & Drywall Systems',
    description: 'Sturdy, plumb metal-stud drywall partitions and service-riser enclosures tailored for residential layouts, commercial offices and retail fit-outs.',
    items: ['Galvanized stud framing with single or double boarding', 'Acoustic rockwool infill & moisture/fire-rated boards', 'Clean joint taping, skimming & corner-bead protection'],
  },
  {
    title: 'Floor & Wall Tiling Works',
    description: 'Accurate setting-out, bed preparation and laying of floor and wall tiles across lobbies, apartments, villas, washrooms, kitchens and utility rooms.',
    items: ['Porcelain, ceramic & natural-stone floor and wall tiling', 'Laser-aligned levels, wet-area falls & neat mitred edges', 'Waterproofing interface checks, grouting & movement joints'],
  },
  {
    title: 'MEP Cut-Outs & Access Integration',
    description: 'Seamless coordination between ceiling/partition crews and MEP teams so above-ceiling equipment remains serviceable without damaging finished surfaces.',
    items: ['Concealed hinged aluminum/gypsum FCU access traps', 'Aligned linear slot diffusers, downlights & inspection hatches', 'Post-maintenance ceiling & tile reinstatement works'],
  },
]

const coordinationBenefits = [
  {
    icon: 'layers',
    title: 'Zero Clash Between Ceiling & AC',
    body: 'Because MSM executes both MEP and ceiling works, FCU maintenance hatches, plenum clearances and diffuser cut-outs align right the first time.',
  },
  {
    icon: 'checklist',
    title: 'Approved Pre-Closure Sign-Off',
    body: 'Ceilings and partitions are closed only after above-ceiling piping, insulation, wiring and pressure checks are verified.',
  },
  {
    icon: 'groups',
    title: 'Single Accountable Site Team',
    body: 'One coordinated supervision team manages sequencing between rough-in MEP trades and architectural finishing crews.',
  },
]

const faqs = [
  {
    question: 'What false ceiling and partition systems does MSM install?',
    answer: 'We install plain and decorative gypsum board ceilings, moisture-resistant wet-area ceilings, 60×60 acoustic and aluminum tile ceilings, concealed FCU access hatches and metal-stud drywall partitions.',
  },
  {
    question: 'Why combine technical finishing works with MEP services?',
    answer: 'Having a single contractor coordinate false ceilings, partitions and tiling alongside HVAC, plumbing and electrical works prevents cut-out clashes, avoids closing ceilings prematurely and speeds up consultant sign-off.',
  },
  {
    question: 'Do you undertake floor and wall tiling for both residential and commercial spaces?',
    answer: 'Yes. Our tiling teams execute porcelain, ceramic and stone floor and wall tiling across villas, residential apartments, washrooms, lobbies and commercial fit-outs in Dubai and the UAE.',
  },
]

const relatedServices = [
  { title: 'HVAC & Ventilation', to: '/services/hvac-ventilation', summary: 'Chilled-water, DX air-conditioning & ventilation ductwork.' },
  { title: 'Plumbing & Sanitary', to: '/services/plumbing-sanitary', summary: 'Water supply, drainage piping & sanitary installations.' },
  { title: 'Electrical Works', to: '/services/electrical-works', summary: 'Containment, lighting, power terminations & electrical upkeep.' },
]

const FINISHING_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Technical & Finishing Works',
    serviceType: 'False Ceilings, Light Partitions & Floor/Wall Tiling',
    description: 'Gypsum and acoustic false ceiling installation, metal-stud light partitions, porcelain and ceramic floor and wall tiling and MEP access integration in Dubai and the UAE.',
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
      { '@type': 'ListItem', position: 3, name: 'Technical & Finishing Works', item: '/services/technical-finishing' },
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

export default function TechnicalFinishingPage() {
  usePageSeo({
    title: 'False Ceiling, Light Partitions & Tiling Works in Dubai — MSM Technical Services',
    description: 'Interior technical and finishing contractor in Dubai, UAE. Gypsum and 60x60 false ceilings, light drywall partitions, floor and wall tiling and coordinated MEP access panels.',
    path: '/services/technical-finishing',
    image: finishing,
    jsonLd: FINISHING_JSON_LD,
  })

  return (
    <main className="flex-1 bg-white font-sans text-[#1B1B1E] antialiased">
      <header className="border-b border-[#C4C6CF] bg-white py-8 md:py-14">
        <div className="mx-auto max-w-7xl px-6">
          <nav aria-label="Breadcrumbs" className="service-breadcrumb mb-6 text-sm font-medium text-[#44474E]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Home</Link></li>
              <li><Link to="/services" className="underline-offset-4 hover:text-[#005CBC] hover:underline">Services</Link></li>
              <li><Link to="/services/technical-finishing" aria-current="page" className="font-semibold text-[#0B2545]">Technical &amp; Finishing Works</Link></li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ECF0FF] px-3.5 py-1.5 font-heading text-xs font-semibold text-[#002F66]">
                <Icon name="grid" className="size-4 shrink-0 text-[#005CBC]" />
                Core Discipline · Ceilings, Partitions &amp; Tiling
              </div>
              <h1 className="text-balance font-heading text-3xl font-bold tracking-[-0.25px] text-[#0B2545] md:text-5xl">
                Technical &amp; Finishing Works in Dubai
              </h1>
              <p className="max-w-2xl text-pretty text-base leading-relaxed text-[#44474E] md:text-lg">
                MSM Technical Services L.L.C executes false ceiling installations, light gypsum partitions, floor and wall tiling and associated interior technical works in full coordination with building-services installations across Dubai and the UAE.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1 font-heading text-sm font-semibold">
                <Link to="/contact#rfq-form" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#005CBC] px-6 py-3 text-white transition-colors hover:bg-[#0B2545]">
                  <Icon name="quote" className="size-4" /> Request Finishing Quote
                </Link>
                <Link to="/projects" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#0B2545] px-6 py-3 text-[#0B2545] transition-colors hover:bg-[#EFF2F7]">
                  View Delivered Projects
                </Link>
              </div>
            </div>

            <div className="overflow-clip rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-2 lg:col-span-5">
              <img
                src={finishing}
                alt="Completed suspended false ceiling and crisp interior partition finishing"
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
              Interior Technical &amp; Finishing Scope
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-[#44474E]">
              Clean lines, accurate levels and practical MEP service access across residential, commercial and hospitality interiors.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {finishingScopes.map(scope => (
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
              Coordinated With MEP From Day One
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-[#44474E]">
              Coordinating false ceilings, partitions and tiling alongside HVAC, plumbing and electrical works eliminates rework and protects project handover dates.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {coordinationBenefits.map(benefit => (
              <div key={benefit.title} className="flex flex-col gap-3 rounded-xl border border-[#C4C6CF] bg-[#F5F7FA] p-6">
                <span className="flex size-10 items-center justify-center rounded-md bg-[#ECF0FF] text-[#005CBC]">
                  <Icon name={benefit.icon} className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#0B2545]">{benefit.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-[#44474E]">{benefit.body}</p>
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
              <details key={faq.question} name="finishing-faq" className="service-faq rounded-xl border border-[#CFD5DF] bg-white px-6 py-4">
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
