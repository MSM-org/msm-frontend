import { Link, useParams } from 'react-router'
import { ProjectRecord, ProjectContent } from '../../projects/ProjectUI'

export default function PublicProjectDetails() {
  const { projectId } = useParams()
  return <main className="project-public">
    <div className="project-container pt-6"><Link className="project-back" to="/projects">← All projects</Link></div>
    <ProjectRecord id={projectId}>{project => <>
      <header className="project-hero"><div className="project-container">
        <h1>{project.name}</h1>{project.project_type && <p>{project.project_type}</p>}
      </div></header>
      <div className="project-container project-body"><ProjectContent project={project} /></div>
    </>}</ProjectRecord>
  </main>
}
