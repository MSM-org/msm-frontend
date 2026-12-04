import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, Outlet, useParams, useSearchParams } from 'react-router'
import { documentUrl } from '../../api/client'
import { inboxPath, rfqProblem, writeRfq } from '../../api/rfq'
import { useSession } from '../../auth/useSession'
import { StaffPage, StaffResource } from '../staff/StaffUI'

export function QuotationGate({ allowed }) {
  const { user } = useSession()
  if (allowed(user)) return <Outlet />
  return <StaffPage title="Access denied"><p role="alert">Your account cannot open this page.</p></StaffPage>
}

function timestamp(value) {
  return new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export function QuotationInbox() {
  const [params] = useSearchParams()
  const requested = Number(params.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1
  return <StaffPage title="Quotation inbox">
    <StaffResource path={inboxPath + '?page=' + page} describeError={rfqProblem}>{result => {
      if (page > result.last_page) return <Navigate replace to={'?page=' + Math.max(1, result.last_page)} />
      return <section className="staff-card">
        {result.data.length ? <div className="staff-scroll">
          <table className="staff-table">
            <thead><tr><th>Project</th><th>Sender</th><th>Required service</th><th>Received</th><th>Status</th></tr></thead>
            <tbody>{result.data.map(item => <tr key={item.id}>
              <td><Link to={item.id + '?page=' + page}>{item.project_name}</Link></td>
              <td>{item.full_name}<div className="staff-hint">{item.company_name}</div></td>
              <td>{item.service_label}</td><td>{timestamp(item.created_at)}</td>
              <td>{item.reviewed_at ? 'Reviewed' : <strong>New</strong>}</td>
            </tr>)}</tbody>
          </table>
        </div> : <p>No quotations received yet.</p>}
        {result.last_page > 1 && <nav aria-label="Quotation pages" className="staff-actions">
          {page > 1 && <Link to={'?page=' + (page - 1)}>Previous</Link>}
          <span>Page {page} of {result.last_page}</span>
          {page < result.last_page && <Link to={'?page=' + (page + 1)}>Next</Link>}
        </nav>}
      </section>
    }}</StaffResource>
  </StaffPage>
}

function Quotation({ item, onReviewed }) {
  const { finishLogout } = useSession()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])

  async function perform(action) {
    if (pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setError('')
    try {
      await action(controller.signal)
    } catch (problem) {
      if (controller.signal.aborted) return
      if (problem.status === 401) finishLogout()
      else setError(rfqProblem(problem))
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  function review() {
    return perform(async signal => {
      const { data } = await writeRfq(inboxPath + '/' + item.id, 'PATCH', { reviewed: true }, signal)
      if (!signal.aborted) onReviewed(data)
    })
  }

  function download(file) {
    return perform(async signal => {
      const url = documentUrl(file.download_url)
      if (!url) throw new Error('Invalid file URL')
      const response = await fetch(url, { credentials: 'include', cache: 'no-store', headers: { Accept: 'application/json' }, signal })
      if (!response.ok) throw Object.assign(new Error('Download failed'), { status: response.status })
      const blob = await response.blob()
      signal.throwIfAborted()
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = file.name
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    })
  }

  const facts = [
    ['Sender', item.full_name], ['Company', item.company_name], ['Email', item.email],
    ['Mobile number', item.mobile_number], ['Project location', item.project_location],
    ['Required service', item.service_label], ['Expected start date', item.expected_start_date],
    ['Received', timestamp(item.created_at)],
  ]
  return <>
    <section className="staff-card">
      <div className="staff-section-heading">
        <h2 className="wrap-anywhere">{item.project_name}</h2>
        {item.reviewed_at ? <span role="status">Reviewed {timestamp(item.reviewed_at)}</span>
          : <button type="button" disabled={busy} className="staff-primary" onClick={review}>Mark reviewed</button>}
      </div>
      <dl className="staff-grid">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || '—'}</dd></div>)}</dl>
    </section>
    {[[ 'Scope description', item.scope_description ], [ 'Visitor message', item.message ]].map(([label, value]) =>
      <section key={label} className="staff-card"><h2>{label}</h2>
        <p className="mt-2 whitespace-pre-wrap wrap-anywhere">{value || 'None provided.'}</p>
      </section>)}
    <section className="staff-card">
      <h2>Attachments</h2>
      {item.attachments.length ? <ul>{item.attachments.map(file => <li key={file.id} className="staff-doc">
        <button disabled={busy} onClick={() => download(file)} className="text-left underline">Download {file.name}</button>
        <span className="staff-hint ml-2">{Math.ceil(file.size / 1024)} KiB</span>
      </li>)}</ul> : <p>No attachments.</p>}
    </section>
    {error && <p role="alert" className="staff-card staff-error">{error}</p>}
  </>
}

export function QuotationDetail() {
  const { id } = useParams()
  const [params] = useSearchParams()
  return <StaffPage title="Quotation details" action={<Link to={{ pathname: '..', search: params.toString() }}>Back to inbox</Link>}>
    {/^[1-9]\d*$/.test(id) ? <StaffResource path={inboxPath + '/' + id} describeError={rfqProblem}>
      {(item, _refresh, setItem) => <Quotation item={item} onReviewed={setItem} />}
    </StaffResource> : <p role="alert" className="staff-card">Quotation unavailable.</p>}
  </StaffPage>
}
