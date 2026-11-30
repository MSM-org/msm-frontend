import { Link } from 'react-router'
import { useSession } from '../../auth/useSession'
import { canManageProject, projectLocation, workStatusLabels } from '../../config/projectsConfig'
import { StaffPage } from '../staff/StaffUI'
import { ProjectCollection, Publication } from './ProjectUI'

export default function ProjectsList() {
  const { user } = useSession()
  return <StaffPage title="Projects" action={canManageProject(user.role) && <Link className="staff-primary" to="new">Create project</Link>}>
    <ProjectCollection workspace>{result => <section className="staff-card">
      <div className="project-list-heading"><h2>Workspace projects</h2><span>{result.total} {result.total === 1 ? 'project' : 'projects'}</span></div>
      {result.data.length ? <div className="staff-scroll"><table className="staff-table">
        <thead><tr><th>Project</th><th>Location</th><th>Work status</th><th>Publication</th></tr></thead>
        <tbody>{result.data.map(project => <tr key={project.id}>
          <td><Link to={String(project.id)}>{project.name}</Link></td>
          <td>{projectLocation(project) || '—'}</td><td>{workStatusLabels[project.status] || '—'}</td>
          <td><Publication project={project} /></td>
        </tr>)}</tbody>
      </table></div> : <p>No projects in the workspace yet.</p>}
    </section>}</ProjectCollection>
  </StaffPage>
}
