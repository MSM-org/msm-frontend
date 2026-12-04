import { Link } from 'react-router'

export default function WorkspacePagination({ result, pageLink, label }) {
  const page = result.current_page
  return result.total > 0 && <nav className="project-pagination" aria-label={label}>
    <span>Page {page} of {result.last_page} · {result.from}–{result.to} of {result.total}</span>
    {result.last_page > 1 && <div className="project-page-numbers">
      {page > 1 && <Link className="project-page-step" to={pageLink(page - 1)}>Previous</Link>}
      {result.links.slice(1, -1).map((link, index) => link.page
        ? <Link key={link.page} className={'project-page-number' + (link.active ? ' is-current' : '')}
            aria-label={'Page ' + link.page} aria-current={link.active ? 'page' : undefined} to={pageLink(link.page)}>{link.page}</Link>
        : <span key={'gap-' + index} aria-hidden="true">…</span>)}
      {page < result.last_page && <Link className="project-page-step" to={pageLink(page + 1)}>Next</Link>}
    </div>}
  </nav>
}
