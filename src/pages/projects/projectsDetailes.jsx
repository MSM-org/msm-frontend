import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { useSession } from '../../auth/useSession'
import { canManageProject, canPublishProject } from '../../config/projectsConfig'
import { StaffPage } from '../staff/StaffUI'
import { ProjectContent, ProjectImage, ProjectRecord, Publication } from './ProjectUI'
import AssignedStaff from './AssignedStaff'
import PublicationEditor from './PublicationEditor'
import FinishProjectDialog from './FinishProjectDialog'

function ProjectDetails({ project, onPublished, onProjectChange, saved }) {
  const [publishing, setPublishing] = useState(false)
  const [finishing, setFinishing] = useState(false)
  const { user } = useSession()
  const { state } = useLocation()
  return <StaffPage title={project.name} action={<Link to={{ pathname: '..', search: state?.listSearch }}>← All projects</Link>}>
    <div className="staff-card flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2"><span>Website</span><Publication project={project} /></div>
      <div className="flex flex-wrap items-center gap-3">
        {project.is_published && <Link to={'/projects/' + project.id}>View public project</Link>}
        {canManageProject(user.role) && <Link className="staff-secondary" to="edit">Edit project</Link>}
        {canManageProject(user.role) && project.status === 'ongoing' &&
          <button type="button" className="staff-secondary" aria-haspopup="dialog" onClick={() => setFinishing(true)}>Finish project</button>}
        {canPublishProject(user.role) && <button type="button" className="staff-primary" aria-expanded={publishing}
          onClick={() => setPublishing(value => !value)}>{publishing ? 'Close publication form' :
            project.is_published ? 'Edit website publication' : 'Publish to website'}</button>}
      </div>
    </div>
    {finishing && <FinishProjectDialog project={project} onCancel={() => setFinishing(false)} onFinished={updated => {
      onProjectChange(updated)
      setFinishing(false)
    }} />}
    {publishing && <PublicationEditor project={project} cancel={() => setPublishing(false)} complete={onPublished} />}
    {saved && <section className="staff-card"><h2>Published website preview</h2>
      <div className="mt-3 flex flex-wrap items-start gap-4">
        {saved.profile_image && <ProjectImage image={saved.profile_image} className="publication-thumbnail" />}
        <div className="min-w-0 flex-1 wrap-anywhere"><Link to={'/projects/' + project.id}>{saved.title}</Link><p>{saved.summary}</p></div>
      </div>
    </section>}
    <AssignedStaff project={project} />
    <ProjectContent project={project} workspace />
  </StaffPage>
}

function WorkspaceRecord({ id }) {
  const [saved, setSaved] = useState(null)
  return <ProjectRecord workspace id={id}>{(project, refresh, setProject) =>
    <ProjectDetails project={project} saved={saved} onProjectChange={setProject} onPublished={publication => {
      setSaved(publication)
      refresh()
    }} />}</ProjectRecord>
}

export default function WorkspaceProjectDetails() {
  const { projectId } = useParams()
  return <WorkspaceRecord key={projectId} id={projectId} />
}
