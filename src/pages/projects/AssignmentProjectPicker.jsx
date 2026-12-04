import { StaffField } from '../staff/StaffUI'

export default function AssignmentProjectPicker({ projects, value, onChange, required, hint }) {
  return <StaffField label="Project" name="project_id" required={required} value={value} hint={hint} onChange={event => {
    onChange(projects.find(project => String(project.id) === event.target.value) || null)
  }}>
    <option value="">{projects.length ? 'Select a project' : 'No projects available'}</option>
    {projects.map(project => <option key={project.id} value={project.id}>{project.name}</option>)}
  </StaffField>
}
