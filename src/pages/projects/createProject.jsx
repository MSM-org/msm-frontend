import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { writeWithCSRF } from '../../api/client'
import { changedFields } from '../../api/staff'
import { useSession } from '../../auth/useSession'
import { canManageProject, projectFields, projectProblem, workStatusLabels, workspaceProjects } from '../../config/projectsConfig'
import { ActionForm, StaffField, StaffPage } from '../staff/StaffUI'
import { ProjectRecord } from './ProjectUI'
import { FinishDateField } from './FinishProjectDialog'

function ProjectForm({ project }) {
  const { user } = useSession()
  const navigate = useNavigate()
  const base = user.role === 'admin' ? '/admin/projects' : '/staff/projects'
  const back = project ? base + '/' + project.id : base
  const [status, setStatus] = useState(project?.status ?? 'ongoing')
  const [startDate, setStartDate] = useState(project?.start_date ?? '')
  const [finishDate, setFinishDate] = useState(project?.finish_date ?? '')
  if (!canManageProject(user.role)) return <StaffPage title="Access denied"><p role="alert">Your account cannot {project ? 'edit this project' : 'create a project'}.</p><Link to={back}>Back to projects</Link></StaffPage>

  async function save(form, signal) {
    const fields = Object.fromEntries(projectFields.map(({ name }) => [name, form.get(name) || null]))
    fields.status = status
    fields.start_date = startDate || null
    fields.finish_date = finishDate || null
    const original = Object.fromEntries(Object.keys(fields).map(name => [
      name, project?.[name]?.replace(/\r\n?/g, '\n') ?? null,
    ]))
    const changes = changedFields(fields, original)
    if (project && !Object.keys(changes).length) return { data: project }
    const path = project ? workspaceProjects + '/' + project.id : workspaceProjects
    return writeWithCSRF(path, project ? 'PATCH' : 'POST', changes, signal, { fieldMessages: true })
  }

  return <StaffPage title={project ? 'Edit project' : 'Create project'} action={<Link to={back}>Cancel</Link>}>
    <ActionForm label={project ? 'Save changes' : 'Create project'} onSave={save} describeError={projectProblem}
      onComplete={({ data }) => navigate(base + '/' + data.id, { replace: true })} onCancel={() => navigate(back)}>
      <section className="staff-form-section"><h2>Project information</h2><div className="project-form-grid">
        {projectFields.map(field => <StaffField key={field.name} maxLength={255} {...field}
          defaultValue={project?.[field.name] ?? ''} rows={field.multiline ? 3 : undefined} />)}
      </div></section>
      <section className="staff-form-section"><h2>Project schedule</h2><div className="project-form-grid">
        <StaffField name="start_date" label="Start date" type="date" max="9999-12-31"
          value={startDate} onChange={event => setStartDate(event.target.value)} />
        <StaffField name="status" label="Work status" value={status} onChange={event => {
          const selected = event.target.value
          setStatus(selected)
          if (selected === 'ongoing') setFinishDate('')
        }}>
          {Object.entries(workStatusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </StaffField>
        {status === 'finished' && <FinishDateField startDate={startDate}
          value={finishDate} onChange={event => setFinishDate(event.target.value)} />}
      </div></section>
    </ActionForm>
  </StaffPage>
}

export default function ProjectEditor() {
  const { projectId } = useParams()
  return projectId
    ? <ProjectRecord workspace id={projectId}>{project => <ProjectForm project={project} />}</ProjectRecord>
    : <ProjectForm />
}
