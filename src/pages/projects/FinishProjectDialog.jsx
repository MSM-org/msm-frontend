import { useEffect, useRef } from 'react'
import { writeWithCSRF } from '../../api/client'
import { projectProblem, workspaceProjects } from '../../config/projectsConfig'
import { ActionForm, StaffField } from '../staff/StaffUI'

export function FinishDateField({ startDate, ...props }) {
  return <StaffField label="Finish date" name="finish_date" type="date" required
    min={startDate || undefined} max="9999-12-31" {...props} />
}

export default function FinishProjectDialog({ project, onCancel, onFinished }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  function finish(form, signal) {
    return writeWithCSRF(workspaceProjects + '/' + project.id + '/finish', 'POST',
      { finish_date: form.get('finish_date') }, signal, { fieldMessages: true })
  }

  return <dialog ref={dialog} aria-labelledby="finish-project-heading"
    className="m-auto w-[calc(100%-2rem)] max-w-md rounded-md text-[#0B2545] backdrop:bg-[#0B2545]/55 [&>form]:mb-0"
    onCancel={event => {
      event.preventDefault()
      if (!event.currentTarget.querySelector('form[aria-busy="true"]')) onCancel()
    }}>
    <ActionForm label="Confirm finish" onSave={finish} onComplete={({ data }) => onFinished(data)}
      onCancel={onCancel} describeError={projectProblem}>
      <section className="staff-form-section">
        <h2 id="finish-project-heading">Finish project</h2>
        <p className="mb-4 wrap-anywhere">{project.name}</p>
        <FinishDateField startDate={project.start_date} />
      </section>
    </ActionForm>
  </dialog>
}
