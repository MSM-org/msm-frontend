import { roleLabel } from '../../config/staffConfig'

export default function AssignedStaff({ project, compact = false }) {
  const members = project.assigned_staff
  return <section className={compact ? 'border-t border-[#dce1e7] px-5 py-4' : 'staff-card'}>
    {compact ? <h3 className="mb-2 text-sm font-semibold">Assigned staff</h3> : <h2>Assigned staff</h2>}
    {members.length ? <ul aria-label="Assigned staff" className="flex flex-wrap gap-2">
      {members.map(person => <li key={person.pivot.id} className="project-badge">{person.name}{!compact && ' — ' + roleLabel(person.role)}{person.pivot?.status === 'closed' && ' · Finished'}</li>)}
    </ul> : <p>No staff assigned to this project.</p>}
  </section>
}
