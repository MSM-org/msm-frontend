import { Link, Navigate, Outlet, useLocation, useSearchParams } from 'react-router'
import { useSession } from '../../auth/useSession'
import WorkspacePagination from '../../components/WorkspacePagination'
import { StaffField, StaffPage, StaffResource } from '../staff/StaffUI'
import { canManageReports, canViewReports, reportProblem, reportsPath, reportTime, statuses } from '../../config/reportsConfig'

export function SiteReportsGate() {
  const { user } = useSession()
  return canViewReports(user.role) ? <Outlet /> : <StaffPage title="Access denied">
    <p role="alert">Your account does not have access to daily site reports. <Link to="/staff">Open my profile</Link></p>
  </StaffPage>
}

export default function DailySiteReports() {
  const { user } = useSession()
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const personal = user.role === 'technician'
  const filters = personal || canManageReports(user.role) ? Object.keys(statuses) : ['submitted', 'approved']
  const status = filters.includes(params.get('status')) ? params.get('status') : ''
  const requested = Number(params.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1
  const pageLink = number => '?page=' + number + (status ? '&status=' + status : '')
  return <StaffPage title={personal ? 'Daily Site Reports' : 'Daily Site Report Review'}>
    {location.state?.notice && <p className="staff-notice" role="status">{location.state.notice}</p>}
    <StaffResource key={location.key} path={reportsPath + pageLink(page)} describeError={reportProblem}>{result => {
      if (page > result.last_page) return <Navigate replace to={pageLink(Math.max(1, result.last_page))} />
      return <>
        <div className="staff-section-heading">
          <StaffField name="status" label="Report status" value={status} onChange={event => setParams(event.target.value ? { status: event.target.value } : {})}>
            <option value="">All statuses</option>
            {filters.map(key => <option key={key} value={key}>{statuses[key]}</option>)}
          </StaffField>
        </div>
        {result.data.length ? <ul aria-label="Daily site reports">{result.data.map(report =>
          <li key={report.id} className="staff-card">
            <div className="staff-section-heading">
              <h2><Link to={String(report.id)}>Report #{report.id} · {report.project_name || 'Project unselected'}</Link></h2>
              <span className="project-badge">{statuses[report.status]}</span>
            </div>
            <p>{report.technician_name} · <time dateTime={report.created_at}>{reportTime(report.created_at)}</time></p>
            {report.approved_at && <p>Approved by {report.approver_name} · {reportTime(report.approved_at)}</p>}
          </li>)}</ul> : <p className="staff-card">No {status || 'site'} reports to display.</p>}
        <WorkspacePagination result={result} pageLink={pageLink} label="Report pages" />
      </>
    }}</StaffResource>
  </StaffPage>
}
