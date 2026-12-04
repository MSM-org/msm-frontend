import { Link, useSearchParams } from 'react-router'
import { useSession } from '../../auth/useSession'
import { canManageProject, projectLocation } from '../../config/projectsConfig'
import Icon from '../../components/Icon'
import { StaffPage } from '../staff/StaffUI'
import AssignedStaff from './AssignedStaff'
import { ProjectCollection, Publication } from './ProjectUI'

export default function ProjectsList() {
  const { user } = useSession()
  const [params, setParams] = useSearchParams()
  const status = params.get('status') === 'finished' ? 'finished' : 'ongoing'
  const search = params.get('search') || ''
  const filters = new URLSearchParams({ status })
  if (search) filters.set('search', search)

  function submitSearch(event) {
    event.preventDefault()
    const term = new FormData(event.currentTarget).get('search').trim()
    if (term) filters.set('search', term)
    else filters.delete('search')
    setParams(filters)
  }

  return <StaffPage title="Projects" action={canManageProject(user.role) && <Link className="staff-primary" to="new">Create project</Link>}>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
      <nav aria-label="Project status" className="inline-flex gap-1 rounded-md border border-[#c4c6cf] bg-white p-1">
        {Object.entries({ ongoing: 'Active', finished: 'Finished' }).map(([value, label]) => {
          const next = new URLSearchParams(filters)
          next.set('status', value)
          return <Link key={value} to={'?' + next} aria-current={value === status ? 'page' : undefined}
            className={value === status ? 'staff-primary' : 'rounded px-4 py-3'}>{label}</Link>
        })}
      </nav>
      <form role="search" className="flex max-w-full gap-2" onSubmit={submitSearch}>
        <input key={search} type="search" name="search" aria-label="Search projects by name or location"
          placeholder="Project name or location" maxLength={255} defaultValue={search} />
        <button type="submit" className="staff-secondary">Search</button>
      </form>
    </div>
    <ProjectCollection workspace filterQuery={filters.toString()}>{result => <>
      <p className="mb-3 text-sm text-[#44474e]" role="status">{result.total} {result.total === 1 ? 'project' : 'projects'}</p>
      {result.data.length ? <div className="portfolio-grid">{result.data.map(project =>
        <article key={project.id} className="portfolio-card">
          <div className="portfolio-card-body">
            <Publication project={project} />
            <h2><Link to={String(project.id)} state={{ listSearch: params.toString() }}>{project.name}</Link></h2>
            {projectLocation(project) && <p className="flex items-start gap-2"><Icon name="pin" className="mt-1 size-4 shrink-0" />{projectLocation(project)}</p>}
          </div>
          <AssignedStaff project={project} compact />
        </article>
      )}</div> : <p className="staff-card">{search ? 'No projects match your search.' : 'No ' + (status === 'ongoing' ? 'active' : 'finished') + ' projects.'}</p>}
    </>}</ProjectCollection>
  </StaffPage>
}
