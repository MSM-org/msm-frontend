import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, Outlet, useSearchParams } from 'react-router'
import { request } from '../../api/client'
import { staffProblem } from '../../api/staff'
import { useSession } from '../../auth/useSession'
import { directoryPath, managesDirectory, roleLabel } from '../../config/staffConfig'
import { StaffPage, StaffResource } from './StaffUI'

export function DirectoryGate() {
  const { user } = useSession()
  if (managesDirectory(user.role)) return <Outlet />
  return <StaffPage title="Access denied"><p role="alert">Your account can view its own profile. <Link to="/staff">Open my profile</Link></p></StaffPage>
}

function DirectoryRows({ base, initial }) {
  const { finishLogout } = useSession()
  const [result, setResult] = useState(initial)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const pending = useRef(null)
  const end = useRef(null)
  const nextPage = result.current_page < result.last_page ? result.current_page + 1 : null

  useEffect(() => () => pending.current?.abort(), [])

  const loadMore = useCallback(async () => {
    if (!nextPage || pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setError(null)
    setLoading(true)
    try {
      const { data: page } = await request('/staff?page=' + nextPage, { signal: controller.signal })
      if (!controller.signal.aborted) setResult(previous => {
        const ids = new Set(previous.data.map(person => person.id))
        return { ...page, data: [...previous.data, ...page.data.filter(person => !ids.has(person.id))] }
      })
    } catch (problem) {
      if (controller.signal.aborted) return
      if (problem.status === 401) finishLogout()
      else setError(problem)
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setLoading(false)
    }
  }, [nextPage, finishLogout])

  useEffect(() => {
    if (!nextPage || error || loading || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) loadMore()
    }, { rootMargin: '0px 0px 200px' })
    observer.observe(end.current)
    return () => observer.disconnect()
  }, [nextPage, loadMore, error, loading])

  return <div className="staff-card">
    <p>{result.total} staff {result.total === 1 ? 'member' : 'members'}</p>
    {initial.current_page > 1 && <Link to={'?page=' + (initial.current_page - 1)}>Previous page</Link>}
    {result.data.length > 0 ? <div className="staff-scroll">
      <table className="staff-table">
        <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Status</th></tr></thead>
        <tbody>{result.data.map(person => <tr key={person.id}>
          <td><Link to={base + '/' + person.id}>{person.name}</Link></td>
          <td>{roleLabel(person.role)}</td><td>{person.email}</td><td>{person.status}</td>
        </tr>)}</tbody>
      </table>
    </div> : <p>No staff members to display.</p>}
    {error && <p role="alert" className="staff-error">{staffProblem(error)}</p>}
    {result.last_page > 1 && <div className="staff-actions">
      <span role="status">{loading ? 'Loading staff…' : `Showing ${result.data.length} of ${result.total}`}</span>
      {nextPage && <button type="button" ref={end} className="staff-secondary" disabled={loading}
        onClick={loadMore}>{error ? 'Try again' : 'Load more staff'}</button>}
    </div>}
  </div>
}

export default function StaffList() {
  const { user } = useSession()
  const base = directoryPath(user.role)
  const [params] = useSearchParams()
  const requested = Number(params.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1

  return <StaffPage title="Staff directory" action={<Link className="staff-primary" to={base + '/new'}>Add staff member</Link>}>
    <StaffResource path={'/staff?page=' + page}>{result => page > result.last_page
      ? <Navigate replace to={'?page=' + Math.max(1, result.last_page)} />
      : <DirectoryRows base={base} initial={result} />}</StaffResource>
  </StaffPage>
}
