import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { useSession } from '../../auth/useSession'
import { writeReport } from '../../api/reports'
import { reportProblem } from '../../config/reportsConfig'

export default function StartReport({ projectId }) {
  const navigate = useNavigate()
  const { finishLogout } = useSession()
  const pending = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => () => pending.current?.abort(), [])

  async function start() {
    if (!projectId || pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setError('')
    try {
      const { data } = await writeReport('', 'POST', { project_id: projectId }, controller.signal)
      navigate('/staff/daily-site-reports/' + data.id)
    } catch (problem) {
      if (controller.signal.aborted) return
      if (problem.status === 401) finishLogout()
      else if (!problem.status || problem.status >= 500 || problem.status === 201) {
        navigate('/staff/daily-site-reports', { state: { notice: 'Check the latest drafts before starting another report. The creation response could not be confirmed.' } })
      } else setError(problem.errors ? Object.values(problem.errors).flat().join(' ') : reportProblem(problem))
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }
  return <div>
    <button type="button" className="staff-primary" onClick={start} disabled={busy || !projectId}>
      {busy ? 'Starting…' : 'Start site report'}
    </button>
    {error && <p className="staff-error" role="alert">{error}</p>}
  </div>
}
