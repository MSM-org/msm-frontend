import { useRef, useState } from 'react'
import { Link } from 'react-router'
import skyline from '../../assets/home/dubai-skyline.webp'
import plantRoom from '../../assets/home/mechanical-plant.webp'
import HomeIcon from '../../components/Icon'
import { services, strengths } from './homeContent'
import { ProjectImage } from '../projects/ProjectUI'
import { StaffResource } from '../staff/StaffUI'
import { projectLocation, projectProblem } from '../../config/projectsConfig'
import { usePageSeo } from '../../utils/seo'

const container = 'mx-auto max-w-7xl px-6'
const heading = 'font-heading text-2xl font-bold text-[#0B2545] md:text-4xl'
const cardTitle = 'font-heading text-lg font-semibold leading-snug text-[#0B2545]'
const card = 'flex h-full min-w-0 flex-col overflow-clip rounded-md border border-[#C4C6CF] bg-white'
const action = 'inline-flex items-center justify-center gap-2 rounded px-6 py-3.5 font-heading font-semibold transition-colors'
const arrow = 'btn btn-circle btn-outline h-11 w-11 touch-manipulation rounded-full border border-[#C4C6CF] bg-white p-0 text-[#0B2545] hover:border-[#005CBC] hover:text-[#005CBC] focus-visible:outline-[#005CBC] disabled:border-[#C4C6CF] disabled:bg-white disabled:text-[#0B2545]/35'

function itemKey(item) {
  return item.id ?? item.title
}

function itemLabel(item) {
  return item.title ?? item.name
}

function Gallery({ id, items, renderCard }) {
  const [{ start, direction }, setSlide] = useState({ start: 0, direction: 0 })
  const swipeStart = useRef(null)
  const activeStart = items.length ? start % items.length : 0
  const visibleCount = Math.min(3, items.length)
  const canNavigate = items.length > 1
  const enterAnimation = direction > 0 ? 'gallery-enter-next' : direction < 0 ? 'gallery-enter-prev' : ''

  function move(step) {
    if (!canNavigate) return
    setSlide(current => ({
      start: ((current.start % items.length) + step + items.length) % items.length,
      direction: step > 0 ? 1 : -1,
    }))
  }

  function goTo(index) {
    setSlide(current => {
      const normalized = current.start % items.length
      if (index === normalized) return current
      return {
        start: index,
        direction: index > normalized ? 1 : -1,
      }
    })
  }

  function handleTouchStart(event) {
    const touch = event.touches[0]
    swipeStart.current = { x: touch.clientX, y: touch.clientY }
  }

  function handleTouchEnd(event) {
    if (!swipeStart.current || !canNavigate) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - swipeStart.current.x
    const dy = touch.clientY - swipeStart.current.y
    swipeStart.current = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1)
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-7xl">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 px-2 sm:gap-3 sm:px-6 lg:gap-4">
        <button type="button" className={arrow} disabled={!canNavigate} aria-label={`Previous ${id}`} aria-controls={id} onClick={() => move(-1)}>
          <HomeIcon name="previous" className="size-5" />
        </button>
        <div
          id={id}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="grid touch-pan-y grid-cols-1 gap-6 overflow-x-clip md:grid-cols-2 lg:grid-cols-3 [&>:nth-child(2)]:max-md:hidden [&>:nth-child(3)]:max-lg:hidden"
        >
          {Array.from({ length: visibleCount }, (_, offset) => {
            const item = items[(activeStart + offset) % items.length]
            return <article key={`${activeStart}-${itemKey(item)}`} className={`${card} ${enterAnimation}`}>{renderCard(item)}</article>
          })}
        </div>
        <button type="button" className={arrow} disabled={!canNavigate} aria-label={`Next ${id}`} aria-controls={id} onClick={() => move(1)}>
          <HomeIcon name="next" className="size-5" />
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {direction !== 0 && items[activeStart] ? `Showing ${itemLabel(items[activeStart])} (${activeStart + 1} of ${items.length})` : ''}
      </p>

      <div role="group" aria-label={`Choose ${id} item`} className="mt-6 flex flex-wrap items-center justify-center gap-1 px-6">
        {items.map((item, index) => {
          const isActive = index === activeStart
          const label = itemLabel(item)
          return (
            <button
              key={itemKey(item)}
              type="button"
              aria-label={`Show ${label}`}
              aria-current={isActive ? 'true' : undefined}
              aria-controls={id}
              onClick={() => goTo(index)}
              className="group relative inline-flex cursor-pointer touch-manipulation items-center justify-center rounded-full p-1.5 after:absolute after:-inset-0.5 focus-visible:outline-[#005CBC]"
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
      <img src={service.photo} alt="" width={service.width} height={service.height} loading="lazy" className="aspect-[16/10] w-full object-cover" />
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
  const description = project.summary
    || project.description
    || project.scope_of_work
    || [project.project_type, projectLocation(project)].filter(Boolean).join(' — ')

  return (
    <>
      <ProjectImage image={project.profile_image} className="aspect-[16/10]! w-full object-cover" />
      <div className="flex grow flex-col items-start gap-2.5 p-6">
        <h3 className={cardTitle}>{project.name}</h3>
        <p className="line-clamp-3 grow text-sm leading-relaxed text-[#44474E]">{description}</p>
        <Link to={'/projects/' + project.id} aria-label={`View Project: ${project.name}`} className="mt-2 border-b border-current pb-0.5 font-heading text-sm font-semibold text-[#005CBC] hover:text-[#0B2545]">
          View Project
        </Link>
      </div>
    </>
  )
}

function ProjectGallerySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading selected projects" className="mx-auto mt-8 max-w-7xl">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 px-2 sm:gap-3 sm:px-6 lg:gap-4">
        <span className="size-11 rounded-full border border-[#C4C6CF] bg-white opacity-40" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 [&>:nth-child(2)]:max-md:hidden [&>:nth-child(3)]:max-lg:hidden">
          {[0, 1, 2].map(idx => (
            <div key={idx} className={`${card} pointer-events-none`}>
              <div className="aspect-[16/10] w-full bg-[#E8EDF4] motion-safe:animate-pulse" />
              <div className="flex flex-col gap-2.5 p-6">
                <span className="h-6 w-3/4 rounded bg-[#E8EDF4] motion-safe:animate-pulse" />
                <span className="h-4 w-full rounded bg-[#E8EDF4] motion-safe:animate-pulse" />
                <span className="h-4 w-5/6 rounded bg-[#E8EDF4] motion-safe:animate-pulse" />
                <span className="mt-2 h-4 w-24 rounded bg-[#E8EDF4] motion-safe:animate-pulse" />
              </div>
            </div>
          ))}
        </div>
        <span className="size-11 rounded-full border border-[#C4C6CF] bg-white opacity-40" />
      </div>
    </div>
  )
}

export default function HomePage() {
  usePageSeo({
    title: 'MSM Technical Services L.L.C | HVAC, MEP & Technical Services in Dubai, UAE',
    description: 'MSM Technical Services L.L.C provides professional HVAC, ventilation, plumbing, electrical, false ceiling, partition and tiling services across Dubai and the UAE.',
    path: '/',
    image: skyline,
  })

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
          <p className="text-pretty text-base text-[#44474E]">
            MSM's company profile lists experience across residential buildings, villas, warehouses and mosques in Dubai, using air-cooled chiller, DX and district-cooling systems with various capacities.
          </p>
        </div>
        <div className="mx-auto max-w-7xl [&>.staff-card]:mx-6 [&>.staff-card]:mt-8">
          <StaffResource path="/projects?page=1" anonymous describeError={projectProblem} loadingFallback={<ProjectGallerySkeleton />}>
            {result => result.data.length ? (
              <Gallery id="projects" items={result.data} renderCard={projectCard} />
            ) : (
              <p className="mt-8 px-6 text-center text-[#44474E]">No projects have been published yet.</p>
            )}
          </StaffResource>
        </div>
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
