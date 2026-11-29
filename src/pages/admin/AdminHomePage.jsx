import { Link } from 'react-router'
import Icon from '../../components/Icon'

const cards = [
  {
    title: 'Projects', icon: 'building', tag: 'Portfolio', to: '/admin/projects', border: 'border-t-[#0B2545]',
    metrics: [{ label: 'Total Projects', value: 9 }, { label: 'Published Sites', value: 6 }],
  },
  {
    title: 'Staff', icon: 'groups', tag: 'Team', to: '/admin/staff', border: 'border-t-[#005CBC]',
    description: 'View staff profiles and manage personnel documents.',
  },
]

export default function AdminHomePage() {
  return (
    <>
      <header className="border-b border-[#C4C6CF] bg-white px-6 py-5">
        <div className="mx-auto flex max-w-6xl flex-col gap-1">
          <h1 className="font-heading text-2xl font-bold text-[#0B2545] md:text-3xl">Admin Overview</h1>
          <p className="text-sm text-[#44474E]">MSM Technical Services L.L.C — Dubai, UAE</p>
        </div>
      </header>
      <div className="flex-1 p-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {cards.map(({ title, icon, tag, to, border, metrics, description }) => (
            <article key={title} className={`flex h-full min-w-0 flex-col justify-between gap-6 rounded-md border border-[#C4C6CF] border-t-4 bg-white p-6 md:p-8 ${border}`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded bg-[#ECF0FF] text-[#005CBC]">
                    <Icon name={icon} className="size-6" />
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-[#0B2545]">{title}</h2>
                </div>
                <span className="badge h-auto rounded-sm border-0 bg-[#ECF0FF] px-2.5 py-1 font-label text-xs font-medium text-[#002F66]">{tag}</span>
              </div>
              {metrics ? <dl className="grid grid-cols-2 gap-4 border-t border-[#C4C6CF] pt-2">
                {metrics.map(({ label, value }, i) => (
                  <div key={label} className={`flex flex-col gap-1 pt-2 ${i ? 'border-l border-[#C4C6CF] pl-4' : ''}`}>
                    <dt className="font-heading text-sm text-[#44474E]">{label}</dt>
                    <dd className={`font-heading text-4xl font-bold tabular-nums md:text-5xl ${i ? 'text-[#005CBC]' : 'text-[#0B2545]'}`}>{value}</dd>
                  </div>
                ))}
              </dl> : <p className="border-t border-[#C4C6CF] pt-3 text-[#44474E]">{description}</p>}
              <div className="border-t border-[#C4C6CF] pt-2">
                <Link to={to} className="btn h-auto w-full gap-2 rounded border-0 bg-[#0B2545] px-5 py-3 font-heading text-sm font-semibold text-white hover:bg-[#193151]">
                  Manage {title}<Icon name="arrow" className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
