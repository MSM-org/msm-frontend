import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import Icon from '../../components/Icon'
import { documentUrl } from '../../api/client'
import { writeStaff } from '../../api/staff'
import { useSession } from '../../auth/useSession'
import { canManagePerson, directoryPath, documentExpiryWarning, roleLabel } from '../../config/staffConfig'
import { ActionForm, StaffPage, StaffResource } from './StaffUI'
import StaffManagement from './staffMangement'
import DocumentForm from './DocumentForm'

export default function StaffProfile() {
  const { staffId } = useParams()
  if (staffId && !/^\d+$/.test(staffId)) {
    return <StaffPage title="Staff profile"><p role="alert">Staff member could not be found.</p></StaffPage>
  }
  return <StaffResource path={staffId ? '/staff/' + staffId : '/profile'}>
    {(person, refresh) => <Profile person={person} own={!staffId} refresh={refresh} />}
  </StaffResource>
}

function Profile({ person, own, refresh }) {
  const { user } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const createdHere = !own && location.state?.createdStaffId === person.id
  const [showCreated] = useState(createdHere)
  useEffect(() => {
    if (createdHere) navigate('.', { replace: true, state: null })
  }, [createdHere, navigate])
  const [action, setAction] = useState(null)
  const [today, setToday] = useState(() => new Date())
  useEffect(() => {
    const midnight = new Date(today)
    midnight.setHours(24, 0, 0, 0)
    const timer = window.setTimeout(() => setToday(new Date()), midnight.getTime() - Date.now())
    return () => window.clearTimeout(timer)
  }, [today])
  const base = directoryPath(user.role)
  const editable = canManagePerson(user.role, person.role)
  const cancel = () => setAction(null)
  if (!own && !editable && person.id !== user.id) {
    return <StaffPage title="Access denied"><p role="alert">You do not have access to this staff profile.</p><Link to={base}>Staff directory</Link></StaffPage>
  }
  if (editable && action?.type === 'edit-person') {
    return <StaffManagement person={person} onCancel={cancel} onComplete={refresh} />
  }
  if (editable && action?.type === 'document') {
    return <DocumentForm person={person} document={action.document} onComplete={refresh} onCancel={cancel} />
  }
  if (editable && action?.type === 'delete') {
    const doc = action.document
    const path = '/staff/' + person.id + (doc ? '/documents/' + doc.id : '')
    return <StaffPage title={doc ? 'Delete document' : 'Delete staff member'}>
      <ActionForm destructive label={doc ? 'Delete document' : 'Delete account'} onCancel={cancel}
        onSave={(_, signal) => writeStaff(path, 'DELETE', undefined, signal)}
        onComplete={doc ? refresh : () => navigate(base, { replace: true })}>
        <p>{doc ? 'Permanently delete ' + doc.name + ' and its file?' : 'Permanently delete ' + person.name + ' and all their documents?'}</p>
      </ActionForm>
    </StaffPage>
  }

  return <StaffPage title={own ? 'My profile' : person.name} action={!own && <Link to={base}>Staff directory</Link>}>
    {showCreated && <div role="status" className="staff-notice">
      <Icon name="check-circle" className="size-5 shrink-0" />Staff member created.
    </div>}
    <div className="staff-card">
      <div className="staff-section-heading"><h2>{own ? person.name : 'Contact details'}</h2>
        {editable && <button type="button" onClick={() => setAction({ type: 'edit-person' })}>Edit staff member</button>}
      </div>
      {person.role === 'technician' && <div className="mb-4">
        <Link className="staff-secondary" to={own ? '/staff/daily-report-assignments' :
          (user.role === 'admin' ? '/admin' : '/staff') + '/daily-report-assignments?user_id=' + person.id}>
          {own ? 'My assignments' : 'View assignments'}
        </Link>
      </div>}
      <dl className="staff-grid">
        <div><dt>Username</dt><dd>{person.user_name}</dd></div>
        <div><dt>Role</dt><dd>{roleLabel(person.role)}</dd></div>
        <div><dt>Status</dt><dd>{person.status}</dd></div>
        <div><dt>Email</dt><dd>{person.email}</dd></div>
        <div><dt>Phone</dt><dd>{person.phone || '—'}</dd></div>
      </dl>
    </div>
    <section className="staff-card">
      <div className="staff-section-heading"><h2>Documents</h2>
        {editable && <button className="staff-primary" onClick={() => setAction({ type: 'document' })}>Add document</button>}
      </div>
      {person.documents.length === 0 && <p>No documents on file.</p>}
      {person.documents.map(doc => {
        const url = documentUrl(doc.view_url)
        const warning = documentExpiryWarning(doc.expiry_date, today)
        return <article className="staff-doc" key={doc.id}>
          <h3>{doc.name}</h3>
          <p>{doc.type} · {doc.status}</p>
          <p className="staff-doc-dates">
            <span>Issued <time dateTime={doc.issue_date}>{doc.issue_date}</time></span>
            <span className={warning && 'staff-expiry staff-expiry-' + warning.tone}>
              {warning?.label || 'Expires'} · <time dateTime={doc.expiry_date}>{doc.expiry_date}</time>
            </span>
          </p>
          <div className="staff-actions">
            {url && <a href={url} target="_blank" rel="noreferrer" aria-label={'View ' + doc.name}>View document</a>}
            {editable && <>
              <button onClick={() => setAction({ type: 'document', document: doc })}>Edit document</button>
              <button onClick={() => setAction({ type: 'delete', document: doc })}>Delete document</button>
            </>}
          </div>
        </article>
      })}
    </section>
    {editable && <button type="button" onClick={() => setAction({ type: 'delete' })}>Delete staff member</button>}
  </StaffPage>
}
