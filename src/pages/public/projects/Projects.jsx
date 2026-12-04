import { Link } from 'react-router'
import Icon from '../../../components/Icon'
import { usePageSeo } from '../../../utils/seo'
import { PortfolioCards, ProjectCollection, ProjectRowsSkeleton } from '../../projects/ProjectUI'

const PER_PAGE = 10

function formatRange(result) {
  if (result.total === 1) return <>Showing <strong>1</strong> published project</>
  if (result.last_page <= 1) return <>Showing all <strong>{result.total}</strong> published projects</>
  const from = (result.current_page - 1) * PER_PAGE + 1
  const to = from + result.data.length - 1
  return <>Showing <strong>{from}–{to}</strong> of <strong>{result.total}</strong> projects</>
}

export default function Projects() {
  usePageSeo({
    title: 'Our Projects in Dubai & UAE | HVAC & MEP Portfolio — MSM Technical Services',
    description: 'Explore MSM Technical Services L.L.C completed and ongoing HVAC, ventilation, plumbing, electrical and building-services projects across Dubai and the UAE.',
    path: '/projects',
  })

  return (
    <main className="project-public">
      <header className="border-b border-[#C4C6CF] bg-white py-10 md:py-14">
        <div className="project-container">
          <div className="flex max-w-3xl flex-col gap-3">
            <span className="font-label text-xs font-semibold tracking-wider text-[#005CBC] uppercase">Project Portfolio</span>
            <h1 className="text-balance font-heading text-3xl font-bold tracking-[-0.25px] text-[#0B2545] md:text-4xl">
              Our Projects
            </h1>
            <p className="text-pretty text-base leading-relaxed text-[#44474E] md:text-lg">
              Explore MSM Technical Services’ HVAC, ventilation, plumbing, electrical and building-services installations delivered across Dubai and the UAE.
            </p>
          </div>
        </div>
      </header>

      <div className="project-container py-8 md:py-12">
        <ProjectCollection perPage={PER_PAGE} loadingFallback={<ProjectRowsSkeleton />}>
          {result => result.data.length ? (
            <>
              <div className="project-results-bar">
                <p>{formatRange(result)}</p>
                {result.last_page > 1 && (
                  <p className="tabular-nums">Page <strong>{result.current_page}</strong> of <strong>{result.last_page}</strong></p>
                )}
              </div>
              <PortfolioCards projects={result.data} layout="row" />
            </>
          ) : (
            <div className="project-panel flex flex-col items-start gap-3">
              <h2>No published projects yet</h2>
              <p className="max-w-xl text-[#44474E]">
                Our project portfolio is currently being updated. Contact our engineering team directly if you would like project references relevant to your scope.
              </p>
              <Link to="/contact" className="mt-1 inline-flex items-center gap-2 rounded-md bg-[#005CBC] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#0B2545]">
                <Icon name="mail" className="size-4" /> Contact Our Team
              </Link>
            </div>
          )}
        </ProjectCollection>
      </div>

      <section className="border-t border-[#C4C6CF] bg-white py-10 md:py-14">
        <div className="project-container">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#CFD5DF] bg-[#F5F7FA] p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl">
              <h2 className="text-balance font-heading text-xl font-bold text-[#0B2545] md:text-2xl">
                Planning an upcoming technical services project?
              </h2>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-[#44474E] md:text-base">
                Share your drawings, BOQ or scope requirements with our team for a prompt quotation.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3 font-heading text-sm font-semibold">
              <Link to="/contact" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#005CBC] px-5 py-2.5 text-white transition-colors hover:bg-[#0B2545]">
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
