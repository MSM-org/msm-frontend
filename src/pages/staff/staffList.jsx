import { Link, Navigate, Outlet, useSearchParams } from 'react-router'
import { useSession } from '../../auth/useSession'
import { directoryPath, managesDirectory, roleLabel } from '../../config/staffConfig'
import { StaffPage, StaffResource } from './StaffUI'

export function DirectoryGate() {
  const { user } = useSession()
  if (managesDirectory(user.role)) return <Outlet />
  return <StaffPage title="Access denied"><p role="alert">Your account can view its own profile. <Link to="/staff">Open my profile</Link></p></StaffPage>
}

export default function StaffList() {
  const { user } = useSession()
  const base = directoryPath(user.role)
  const [params] = useSearchParams()
  const requested = Number(params.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1

  return (
    <StaffPage title="Staff directory" action={<Link className="staff-primary" to={base + '/new'}>Add staff member</Link>}>
      <StaffResource path={'/staff?page=' + page}>{result => {
        if (page > result.last_page) return <Navigate replace to={'?page=' + Math.max(1, result.last_page)} />
        return <div className="staff-card">
          <p>{result.total} staff {result.total === 1 ? 'member' : 'members'}</p>
          {result.data.length > 0 ? <div className="staff-scroll">
            <table className="staff-table">
              <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Status</th></tr></thead>
              <tbody>{result.data.map(person => <tr key={person.id}>
                <td><Link to={base + '/' + person.id}>{person.name}</Link></td>
                <td>{roleLabel(person.role)}</td><td>{person.email}</td><td>{person.status}</td>
              </tr>)}</tbody>
            </table>
          </div> : <p>No staff members to display.</p>}
          {result.last_page > 1 && <nav className="staff-actions" aria-label="Staff directory pages">
            {result.current_page > 1 && <Link to={'?page=' + (page - 1)}>Previous</Link>}
            <span>Page {result.current_page} of {result.last_page}</span>
            {result.current_page < result.last_page && <Link to={'?page=' + (page + 1)}>Next</Link>}
          </nav>}
        </div>
      }}</StaffResource>
    </StaffPage>
  )
}
