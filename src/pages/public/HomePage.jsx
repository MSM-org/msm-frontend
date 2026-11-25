import { useState } from 'react'
import { Link } from 'react-router'
import skyline from '../../assets/home/dubai-skyline.webp'
import plantRoom from '../../assets/home/mechanical-plant.webp'
import HomeIcon from '../../components/Icon'
import { projects, services, strengths } from './homeContent'

const container = 'mx-auto max-w-7xl px-6'
const heading = 'font-heading text-2xl font-bold text-[#0B2545] md:text-4xl'
const cardTitle = 'font-heading text-lg font-semibold leading-snug text-[#0B2545]'
const card = 'flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-[#C4C6CF] bg-white'
const action = 'inline-flex items-center justify-center gap-2 rounded px-6 py-3.5 font-heading font-semibold transition-colors'
const arrow = 'btn btn-circle btn-outline h-11 w-11 rounded-full border border-[#C4C6CF] bg-white p-0 text-[#0B2545] hover:border-[#005CBC] hover:text-[#005CBC] focus-visible:outline-[#005CBC]'

function Gallery({ id, items, renderCard }) {
  const [{ start, direction }, setSlide] = useState({ start: 0, direction: 0 })
  const enterAnimation = direction > 0 ? 'gallery-enter-next' : direction < 0 ? 'gallery-enter-prev' : ''

  function move(step) {
    setSlide(current => ({
      start: (current.start + step + items.length) % items.length,
      direction: step > 0 ? 1 : -1,
    }))
  }

  function goTo(index) {
    setSlide(current => {
      if (index === current.start) return current
      return {
        start: index,
        direction: index > current.start ? 1 : -1,
      }
    })
  }

  return (
    <div className="mx-auto mt-8 max-w-7xl">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 px-2 sm:gap-3 sm:px-6 lg:gap-4">
        <button type="button" className={arrow} aria-label={`Previous ${id}`} aria-controls={id} onClick={() => move(-1)}>
          <HomeIcon name="previous" className="size-5" />
        </button>
        <div id={id} aria-live="polite" aria-atomic="true" className="grid grid-cols-1 gap-6 overflow-x-clip md:grid-cols-2 lg:grid-cols-3 [&>:nth-child(2)]:max-md:hidden [&>:nth-child(3)]:max-lg:hidden">
          {[0, 1, 2].map(offset => {
            const item = items[(start + offset) % items.length]
            return <article key={`${start}-${item.title}`} className={`${card} ${enterAnimation}`}>{renderCard(item)}</article>
          })}
        </div>
        <button type="button" className={arrow} aria-label={`Next ${id}`} aria-controls={id} onClick={() => move(1)}>
          <HomeIcon name="next" className="size-5" />
        </button>
      </div>

      <div role="group" aria-label={`Choose ${id} item`} className="mt-6 flex flex-wrap items-center justify-center gap-1 px-6">
        {items.map((item, index) => {
          const isActive = index === start
          return (
            <button
              key={item.title}
              type="button"
              aria-label={`Show ${item.title}`}
              aria-current={isActive ? 'true' : undefined}
              aria-controls={id}
              onClick={() => goTo(index)}
              className="group inline-flex cursor-pointer items-center justify-center rounded-full p-1.5 focus-visible:outline-[#005CBC]"
            >
              <span
                className={`h-2.5 rounded-full transition-all duration-300 ease-out group-active:scale-95 motion-reduce:transition-none ${isActive
                  ? 'w-8 bg-[#005CBC]'
                  : 'w-2.5 bg-[#0B2545]/25 group-hover:w-4 group-hover:bg-[#005CBC]/70'}`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

function serviceCard(service) {
  return (
    <>
      <img src={service.photo} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
      <div className="flex grow flex-col items-start gap-2.5 p-6">
        <h3 className={cardTitle}>{service.title}</h3>
        <p className="grow text-sm leading-relaxed text-[#44474E]">{service.description}</p>
        <Link to={service.to} aria-label={`View Service: ${service.title}`} className="mt-2 border-b border-current pb-0.5 font-heading text-sm font-semibold text-[#005CBC] hover:text-[#0B2545]">
          View Service
        </Link>
      </div>
    </>
  )
}

function projectCard(project) {
  return (
    <>
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 border-b border-[#C4C6CF] bg-[#EFF2F7] px-4 text-center text-sm text-[#44474E]">
        <HomeIcon name="camera" className="size-7" />
        Reserved for MSM-Approved Project Photo
      </div>
      <div className="flex flex-col gap-2.5 p-6">
        <span className="self-start rounded-sm bg-[#ECF0FF] px-2.5 py-1 text-xs font-medium text-[#002F66]">{project.capacity}</span>
        <h3 className={cardTitle}>{project.title}</h3>
        <p className="text-sm text-[#005CBC]">{project.system}</p>
      </div>
    </>
  )
}

export default function HomePage() {
  return (
    <main className="bg-white text-[#1B1B1E]">
      <section aria-labelledby="home-heading" className="relative isolate overflow-hidden bg-[#0B2545]">
        <img src={skyline} alt="" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover object-[center_64%] opacity-35" />
        <div className={`${container} py-12 md:py-20`}>
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <h1 id="home-heading" className="text-balance font-heading text-3xl font-bold text-white md:text-5xl">
              Engineering Comfort. Delivering Reliable Technical Solutions.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#D5E3FF]">
              MSM Technical Services L.L.C provides professional HVAC, ventilation, plumbing, electrical and technical installation and maintenance services across Dubai and the UAE. From residential and commercial developments to villas, warehouses and specialized facilities, our team is committed to safe execution, technical quality and reliable project delivery.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className={`${action} bg-[#005CBC] text-white hover:bg-[#193151]`}>Request a Quote</Link>
              <Link to="/projects" className={`${action} border border-[#D5E3FF] text-white hover:bg-[#193151]`}>View Our Projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="company-introduction" className="border-b border-[#C4C6CF] bg-white py-12 md:py-20">
        <div className={`${container} grid grid-cols-1 items-center gap-8 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <h2 id="company-introduction" className={heading}>Company Introduction</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#44474E]">
              MSM Technical Services L.L.C is a Dubai-based technical services company delivering installation, maintenance, testing and commissioning solutions for building-services projects. Our project teams combine engineering supervision, experienced technical manpower and disciplined site execution to support projects from mobilization through completion.
            </p>
          </div>
          <div className="aspect-4/3 rounded-md border border-[#0B2545] bg-[#F5F7FA] p-2 lg:col-span-6">
            <img src={plantRoom} alt="Technician adjusting pipework in a mechanical plant room" loading="lazy" className="size-full rounded-sm object-cover" />
          </div>
        </div>
      </section>

      <section aria-labelledby="core-services" className="border-b border-[#C4C6CF] bg-white py-12 md:py-20">
        <h2 id="core-services" className={`${heading} px-6 text-center`}>Our Core Services</h2>
        <Gallery id="services" items={services} renderCard={serviceCard} />
      </section>

      <section aria-labelledby="selected-projects" className="border-b border-[#C4C6CF] bg-[#F5F7FA] py-12 md:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-6 text-center">
          <h2 id="selected-projects" className={heading}>Selected Project Experience</h2>
          <p className="text-base text-[#44474E]">
            MSM's company profile lists experience across residential buildings, villas, warehouses and mosques in Dubai, using air-cooled chiller, DX and district-cooling systems with various capacities.
          </p>
        </div>
        <Gallery id="projects" items={projects} renderCard={projectCard} />
      </section>

      <section aria-labelledby="why-msm" className="bg-white py-12 md:py-20">
        <div className={container}>
          <h2 id="why-msm" className={`${heading} text-center`}>Why MSM</h2>
          <ul className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map(({ icon, text }) => (
              <li key={icon} className="flex flex-col items-center justify-center gap-3 rounded-md border border-[#C4C6CF] bg-[#F5F7FA] p-6 text-center">
                <HomeIcon name={icon} className="size-8 text-[#005CBC]" />
                <p className={cardTitle}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="contact-cta" className="border-t border-[#C4C6CF] bg-[#F5F7FA] py-12 md:py-20">
        <div className={container}>
          <div className="flex flex-col items-center gap-6 rounded-md border border-[#C4C6CF] bg-white px-6 py-10 text-center md:px-12 md:py-12">
            <h2 id="contact-cta" className="max-w-3xl text-balance font-heading text-2xl font-semibold text-[#0B2545] md:text-3xl">
              NEED A RELIABLE TECHNICAL SERVICES PARTNER FOR YOUR NEXT PROJECT?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className={`${action} bg-[#005CBC] text-white hover:bg-[#0B2545]`}>
                <HomeIcon name="quote" className="size-5" /> REQUEST A QUOTE
              </Link>
              <Link to="/contact" className={`${action} border border-[#0B2545] text-[#0B2545] hover:bg-[#EFF2F7]`}>
                <HomeIcon name="mail" className="size-5" /> Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
