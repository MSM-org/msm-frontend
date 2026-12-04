import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import { projectImageUrl, request } from '../../api/client'
import Icon from '../../components/Icon'
import { projectLocation, projectProblem, workStatusLabels, workspaceProjects } from '../../config/projectsConfig'
import { StaffResource } from '../staff/StaffUI'
import './projects.css'

async function fetchProjectPage(base, page, perPage, anonymous, signal) {
  const credentials = anonymous ? 'omit' : 'include'
  async function loadBackendPage(pageNumber, withPerPage) {
    const query = withPerPage && perPage ? `?page=${pageNumber}&per_page=${perPage}` : `?page=${pageNumber}`
    try {
      const response = await request(base + query, { signal, credentials })
      return response.data
    } catch (error) {
      if (withPerPage && perPage && error.status === 422) {
        const fallback = await request(`${base}?page=${pageNumber}`, { signal, credentials })
        return fallback.data
      }
      throw error
    }
  }

  const first = await loadBackendPage(page, Boolean(perPage))
  if (!perPage) return first

  const backendPerPage = Number(first.per_page)
  if (!Number.isFinite(backendPerPage) || backendPerPage <= 0 || backendPerPage === perPage) {
    return first
  }

  const total = Number(first.total) || 0
  const lastPage = Math.max(1, Math.ceil(total / perPage))
  if (total === 0 || page > lastPage) {
    return { ...first, data: [], total, per_page: perPage, current_page: page, last_page: lastPage }
  }

  const start = (page - 1) * perPage
  const end = Math.min(start + perPage, total)
  const firstBackendPage = Math.floor(start / backendPerPage) + 1
  const lastBackendPage = Math.floor((end - 1) / backendPerPage) + 1
  const pages = new Map([[Number(first.current_page) || page, first.data]])
  const missing = []
  for (let p = firstBackendPage; p <= lastBackendPage; p += 1) {
    if (!pages.has(p)) missing.push(p)
  }
  if (missing.length > 0) {
    const loaded = await Promise.all(missing.map(p => loadBackendPage(p, false)))
    missing.forEach((p, idx) => pages.set(p, loaded[idx].data))
  }

  const items = []
  for (let index = start; index < end; index += 1) {
    const backendPage = Math.floor(index / backendPerPage) + 1
    const item = pages.get(backendPage)?.[index % backendPerPage]
    if (item !== undefined) items.push(item)
  }

  return { ...first, data: items, total, per_page: perPage, current_page: page, last_page: lastPage }
}

function buildPageItems(current, last) {
  if (last <= 7) return Array.from({ length: last }, (_, idx) => idx + 1)
  const pages = new Set([1, last, current - 1, current, current + 1].filter(p => p >= 1 && p <= last))
  const sorted = [...pages].sort((a, b) => a - b)
  const items = []
  for (let idx = 0; idx < sorted.length; idx += 1) {
    if (idx > 0 && sorted[idx] - sorted[idx - 1] > 1) items.push('ellipsis-' + sorted[idx])
    items.push(sorted[idx])
  }
  return items
}

function statusTone(status) {
  if (!status) return ''
  const normalized = String(status).toLowerCase()
  if (/finish|complet|handover|delivered/.test(normalized)) return ' project-status-done'
  if (/ongoing|progress|active|under/.test(normalized)) return ' project-status-active'
  return ''
}

export function ProjectRowsSkeleton({ count = 3 }) {
  return (
    <div aria-busy="true" aria-label="Loading projects" className="project-row-list">
      {Array.from({ length: count }, (_, idx) => (
        <div key={idx} className="project-row-item">
          <div className="project-row-card project-row-skeleton">
            <div className="project-row-details">
              <span className="skeleton-line skeleton-pill" />
              <span className="skeleton-line skeleton-heading" />
              <span className="skeleton-line skeleton-meta" />
              <span className="skeleton-line skeleton-body" />
              <span className="skeleton-line skeleton-body-short" />
            </div>
            <div className="project-image project-placeholder project-row-media skeleton-media" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ProjectRecord({ id, workspace = false, children }) {
  if (!/^[1-9]\d*$/.test(id)) return <p role="alert" className="staff-card">This project is unavailable.</p>
  const base = workspace ? workspaceProjects : '/projects'
  return <StaffResource path={base + '/' + id} describeError={projectProblem} anonymous={!workspace}>{children}</StaffResource>
}

export function ProjectCollection({ workspace = false, perPage, filterQuery = '', loadingFallback, children }) {
  const [params] = useSearchParams()
  const requested = Number(params.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1
  const base = workspace ? workspaceProjects : '/projects'
  const anonymous = !workspace
  const pageLink = number => '?page=' + number + (filterQuery ? '&' + filterQuery : '')
  const resourceKey = base + pageLink(page) + (perPage ? '&per_page=' + perPage : '')
  const anchorRef = useRef(null)
  const previousPage = useRef(page)

  useEffect(() => {
    if (previousPage.current !== page) {
      previousPage.current = page
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      anchorRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }, [page])

  const load = useCallback(
    signal => fetchProjectPage(base, page, perPage, anonymous, signal),
    [base, page, perPage, anonymous],
  )

  return (
    <div ref={anchorRef} className="project-collection-anchor">
      <StaffResource path={resourceKey} load={perPage ? load : undefined} loadingFallback={loadingFallback} anonymous={anonymous} describeError={projectProblem}>{(result, refresh, setResult) => {
        if (page > result.last_page) return <Navigate replace to={pageLink(Math.max(1, result.last_page))} />
        const current = result.current_page
        const last = result.last_page
        return <>
          {children(result, setResult)}
          {last > 1 && (
            <nav aria-label="Project pages" className="project-pagination">
              {current > 1 ? (
                <Link to={pageLink(current - 1)} className="project-page-step">
                  <Icon name="previous" className="size-4" /> Previous
                </Link>
              ) : (
                <span aria-hidden="true" className="project-page-step project-page-disabled">
                  <Icon name="previous" className="size-4" /> Previous
                </span>
              )}
              <div className="project-page-numbers">
                {buildPageItems(current, last).map(item => typeof item === 'number' ? (
                  <Link
                    key={item}
                    to={pageLink(item)}
                    aria-label={`Page ${item}`}
                    aria-current={item === current ? 'page' : undefined}
                    className={'project-page-number' + (item === current ? ' is-current' : '')}
                  >
                    {item}
                  </Link>
                ) : (
                  <span key={item} aria-hidden="true" className="project-page-ellipsis">…</span>
                ))}
              </div>
              {current < last ? (
                <Link to={pageLink(current + 1)} className="project-page-step">
                  Next <Icon name="next" className="size-4" />
                </Link>
              ) : (
                <span aria-hidden="true" className="project-page-step project-page-disabled">
                  Next <Icon name="next" className="size-4" />
                </span>
              )}
            </nav>
          )}
        </>
      }}</StaffResource>
    </div>
  )
}

export function ProjectImage({ image, className = '', priority = false, placeholderLabel }) {
  const path = image?.path
  const legacyPath = path && (/^(?:https?:\/\/|\/|storage\/)/i.test(path) ? path : '/storage/' + path)
  const url = projectImageUrl(image?.url || legacyPath)
  const [failed, setFailed] = useState(null)
  return url && failed !== url
    ? <img src={url} alt={image.alt_text || ''} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} className={'project-image ' + className} onError={() => setFailed(url)} />
    : <div aria-hidden="true" className={'project-image project-placeholder ' + className}>
        <div className="project-placeholder-inner">
          <Icon name="building" className="size-8" />
          {placeholderLabel && <span>{placeholderLabel}</span>}
        </div>
      </div>
}

export function Publication({ project }) {
  return <span className={'project-badge' + (project.is_published ? ' project-live' : '')}>{project.is_published ? 'Published' : 'Unpublished'}</span>
}

export function PortfolioCards({ projects, layout = 'grid' }) {
  if (layout === 'row') {
    return (
      <ul role="list" className="project-row-list">
        {projects.map((project, index) => {
          const location = projectLocation(project)
          const statusLabel = project.status ? (workStatusLabels[project.status] || project.status) : null
          const summary = project.summary || project.description || project.scope_of_work
          const facts = [
            location && { key: 'location', icon: 'pin', text: location },
            project.building_configuration && { key: 'config', icon: 'layers', text: project.building_configuration },
            project.client_name && { key: 'client', icon: 'briefcase', text: project.client_name },
          ].filter(Boolean)

          return (
            <li key={project.id} className="project-row-item">
              <article className="project-row-card">
                <div className="project-row-details">
                  {(project.project_type || statusLabel || project.is_featured) && (
                    <div className="project-row-badges">
                      {project.project_type && <span className="project-type-pill">{project.project_type}</span>}
                      {statusLabel && (
                        <span className={'project-status-pill' + statusTone(statusLabel)}>
                          <span className="project-status-dot" aria-hidden="true" />
                          {statusLabel}
                        </span>
                      )}
                      {project.is_featured && <span className="project-featured-pill">Featured</span>}
                    </div>
                  )}
                  <h2>
                    <Link to={'/projects/' + project.id} className="project-card-link">{project.name}</Link>
                  </h2>
                  {facts.length > 0 && (
                    <ul role="list" className="project-row-facts">
                      {facts.map(fact => (
                        <li key={fact.key}>
                          <Icon name={fact.icon} className="size-4 shrink-0 text-[#005CBC]" />
                          <span>{fact.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {summary && <p className="project-row-summary">{summary}</p>}
                  <span className="project-row-cta" aria-hidden="true">
                    View project details <Icon name="arrow" className="size-4 project-row-cta-icon" />
                  </span>
                </div>
                <ProjectImage
                  image={project.profile_image}
                  priority={index === 0}
                  placeholderLabel={project.project_type || 'Technical project'}
                  className="project-row-media"
                />
              </article>
            </li>
          )
        })}
      </ul>
    )
  }

  return <div className="portfolio-grid">{projects.map(project =>
    <Link key={project.id} to={'/projects/' + project.id} className="portfolio-card">
      <ProjectImage image={project.profile_image} />
      <div className="portfolio-card-body">
        {project.project_type && <p className="project-type">{project.project_type}</p>}
        <h3>{project.name}</h3>
        {projectLocation(project) && <p>{projectLocation(project)}</p>}
        {project.summary && <p className="line-clamp-3">{project.summary}</p>}
        <span className="portfolio-card-action">View project <Icon name="arrow" className="size-4" /></span>
      </div>
    </Link>)}</div>
}

function Facts({ entries }) {
  const present = entries.filter(([,value]) => value != null && value !== '')
  return present.length > 0 && <dl className="project-facts">{present.map(([label, value]) =>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
}

function ImageGallery({ title, images, workspace }) {
  if (!images?.length) return null
  return <section className="project-panel"><h2>{title}</h2><div className="project-gallery">
    {images.map(image => <figure key={image.id}>
      <ProjectImage image={image} />
      <figcaption>{image.caption && <p>{image.caption}</p>}
        {image.taken_at && <time dateTime={image.taken_at}>{new Date(image.taken_at).toLocaleDateString()}</time>}
        {workspace && typeof image.is_public === 'boolean' && <span className="project-badge">{image.is_public ? 'Public' : 'Internal'}</span>}
      </figcaption>
    </figure>)}
  </div></section>
}

export function ProjectContent({ project, workspace = false }) {
  const facts = [
    ['Project type', project.project_type], ['Building configuration', project.building_configuration],
    ['Work status', workspace ? workStatusLabels[project.status] : project.status],
    ['Start date', workspace ? project.start_date : null], ['Finish date', workspace ? project.finish_date : null],
    ['Location', project.location], ['City', project.city], ['Area', project.area],
    ['Client', project.client_name], ['Main contractor', project.main_contractor_name],
  ]
  return <div className="project-content">
    {project.profile_image && <ProjectImage image={project.profile_image} className="project-cover" />}
    {(project.summary || facts.some(([,value]) => value)) && <section className="project-panel">
      <h2>Project overview</h2>{project.summary && <p>{project.summary}</p>}<Facts entries={facts} />
    </section>}
    {[['Description', project.description], ['Scope of work', project.scope_of_work]].map(([title, value]) => value &&
      <section className="project-panel" key={title}><h2>{title}</h2><p>{value}</p></section>)}
    {project.systems?.length > 0 && <section className="project-panel"><h2>System specifications</h2>
      {project.systems.map((system, index) => <div className="project-system" key={system.id ?? index}><Facts entries={[
        ['Discipline', system.discipline], ['System type', system.system_type], ['Manufacturer', system.manufacturer],
        ['Capacity (TR)', system.capacity_tr], ['Internal notes', workspace ? system.notes : null],
      ]} /></div>)}
    </section>}
    <ImageGallery title="Project gallery" images={project.detail_images} />
    <ImageGallery title="Progress photos" images={workspace ? project.progress_images : project.public_progress_images} workspace={workspace} />
    {workspace && <section className="project-panel"><h2>Workspace details</h2><Facts entries={[
      ['Project ID', project.id],
      ['Created by', project.created_by_name || 'Unknown'], ['Updated by (staff ID)', project.updated_by],
      ['Published by (staff ID)', project.published_by], ['Published on', project.published_at && new Date(project.published_at).toLocaleString()],
    ]} /></section>}
  </div>
}
