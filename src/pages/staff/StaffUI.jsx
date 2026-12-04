import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import { request } from '../../api/client'
import { staffProblem } from '../../api/staff'
import { useSession } from '../../auth/useSession'
import './staff.css'

const ValidationContext = createContext({})

export function FieldErrors({ errors, children }) {
  return <ValidationContext.Provider value={errors}>{children}</ValidationContext.Provider>
}

export function StaffField({ label, hint, name, children, multiline = false, ...props }) {
  const id = useId()
  const messages = useContext(ValidationContext)[name]
  const Control = multiline ? 'textarea' : children ? 'select' : 'input'
  const describedBy = [hint && id + '-hint', messages && id + '-error'].filter(Boolean).join(' ')
  return <div className="staff-field">
    <label htmlFor={id}>{label}</label>
    <Control {...props} id={id} name={name} aria-invalid={messages ? true : undefined}
      aria-describedby={describedBy || undefined}>{children}</Control>
    {hint && <span className="staff-hint" id={id + '-hint'}>{hint}</span>}
    {messages && <span className="staff-field-error" id={id + '-error'}>{messages.join(' ')}</span>}
  </div>
}

export function StaffPage({ title, action, children }) {
  return (
    <section className="staff-page">
      <header className="staff-header">
        <div className="staff-header-inner">
          <h1>{title}</h1>
          {action}
        </div>
      </header>
      <div className="staff-content">{children}</div>
    </section>
  )
}

export function StaffResource({ path, load, loadingFallback, children, describeError = staffProblem, anonymous = false }) {
  const [revision, setRevision] = useState(0)
  const refresh = () => setRevision(value => value + 1)
  return <Resource key={path + ':' + revision} path={path} load={load} loadingFallback={loadingFallback} refresh={refresh} describeError={describeError} anonymous={anonymous}>{children}</Resource>
}

function Resource({ path, load, loadingFallback, refresh, describeError, anonymous, children }) {
  const { finishLogout } = useSession()
  const [data, setData] = useState(undefined)
  const [error, setError] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    const pending = load
      ? load(controller.signal)
      : request(path, { signal: controller.signal, credentials: anonymous ? 'omit' : 'include' }).then(result => result.data)
    pending.then(result => {
      if (!controller.signal.aborted) setData(result)
    }).catch(problem => {
      if (controller.signal.aborted) return
      if (problem.status === 401 && !anonymous) finishLogout()
      else setError(problem)
    })
    return () => controller.abort()
  }, [path, load, finishLogout, anonymous])

  if (error) return (
    <div className="staff-card" role="alert">
      <p>{describeError(error)}</p>
      <button type="button" onClick={refresh}>Try again</button>
    </div>
  )
  if (data === undefined) return loadingFallback ?? <p role="status" className="staff-card">Loading…</p>
  return children(data, refresh, setData)
}

export function ActionForm({ label, onSave, onComplete, onCancel, children, destructive = false, describeError = staffProblem, showFieldSummary = false, submitDisabled = false }) {
  const { finishLogout } = useSession()
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const pending = useRef(null)
  const formRef = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])
  useEffect(() => {
    if (error) formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
  }, [error])

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const form = new FormData(event.currentTarget)
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setError(null)
    try {
      const result = await onSave(form, controller.signal)
      if (!controller.signal.aborted) onComplete(result)
    } catch (problem) {
      if (controller.signal.aborted) return
      if (problem.status === 401) finishLogout()
      else setError(problem)
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={submit} aria-busy={busy} className="staff-card staff-form">
      <fieldset disabled={busy}>
        <ValidationContext.Provider value={error?.errors || {}}>{children}</ValidationContext.Provider>
        {error && <div role="alert" className="staff-error">
          <p>{describeError(error)}</p>
          {showFieldSummary && error.errors && <ul>{Object.entries(error.errors).map(([key, messages]) =>
            <li key={key}>{key} — {messages.join(' ')}</li>)}</ul>}
        </div>}
        <div className="staff-actions staff-form-actions">
          <button type="submit" disabled={submitDisabled || busy} className={destructive ? 'staff-danger' : 'staff-primary'}>{busy ? 'Saving…' : label}</button>
          <button type="button" className="staff-secondary" onClick={onCancel}>Cancel</button>
        </div>
      </fieldset>
    </form>
  )
}
