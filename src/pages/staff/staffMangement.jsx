import { useNavigate } from 'react-router'
import { useSession } from '../../auth/useSession'
import { assignableRoles, canManagePerson, directoryPath, roleLabel } from '../../config/staffConfig'
import { changedFields, fieldProblem, writeStaff } from '../../api/staff'
import Icon from '../../components/Icon'
import { ActionForm, StaffField, StaffPage } from './StaffUI'

export default function StaffManagement({ person, onComplete, onCancel }) {
  const { user } = useSession()
  const navigate = useNavigate()
  const base = directoryPath(user.role)
  const roles = assignableRoles.filter(role => canManagePerson(user.role, role))

  async function save(form, signal) {
    const fields = Object.fromEntries(form)
    if (!fields.phone) fields.phone = null
    if (!fields.password && !fields.password_confirmation && person) {
      delete fields.password
      delete fields.password_confirmation
    } else {
      if (Array.from(fields.password).length < 8 || new TextEncoder().encode(fields.password).length > 72) {
        throw fieldProblem('password', 'Use at least 8 characters and at most 72 bytes.')
      }
      if (fields.password !== fields.password_confirmation) {
        throw fieldProblem('password_confirmation', 'Enter the same password in both fields.')
      }
    }
    const changes = changedFields(fields, person)
    if (person && !Object.keys(changes).length) return { data: person }
    return writeStaff(person ? '/staff/' + person.id : '/staff', person ? 'PATCH' : 'POST', changes, signal)
  }

  return <StaffPage title={person ? 'Edit ' + person.name : 'Add staff member'}>
    <ActionForm label={person ? 'Save changes' : 'Create staff member'} onSave={save}
      onComplete={onComplete || (result => navigate(base + '/' + result.data.id, {
        replace: true, state: { createdStaffId: result.data.id },
      }))}
      onCancel={onCancel || (() => navigate(base))}>
      <section className="staff-form-section">
        <h2><Icon name="groups" className="staff-section-icon" />Contact details</h2>
        <div className="staff-grid">
          <StaffField label="Full name" name="name" required defaultValue={person?.name} />
          <StaffField label="Email" type="email" name="email" required defaultValue={person?.email} />
          <StaffField label="Phone (optional)" type="tel" name="phone" defaultValue={person?.phone ?? ''} />
        </div>
      </section>
      <section className="staff-form-section">
        <h2><Icon name="shield" className="staff-section-icon" />Workspace access</h2>
        <div className="staff-grid">
          <StaffField label="Role" name="role" defaultValue={person?.role || ''} required>
            <option value="" disabled>Select a role</option>
            {person?.role === 'staff' && <option value="staff">Staff (legacy)</option>}
            {roles.map(role => <option key={role} value={role}>{roleLabel(role)}</option>)}
          </StaffField>
          <StaffField label="Status" name="status" defaultValue={person?.status || 'active'}>
            <option value="active">Active</option><option value="inactive">Inactive</option>
          </StaffField>
          <StaffField label="Username" name="user_name" required defaultValue={person?.user_name}
            autoCapitalize="none" spellCheck={false} autoComplete="off" />
        </div>
        <div className="staff-grid staff-passwords">
          <StaffField label={person ? 'New password (optional)' : 'Password'} type="password" name="password"
            required={!person} minLength={8} autoComplete="new-password" hint="At least 8 characters, up to 72 bytes." />
          <StaffField label="Confirm password" type="password" name="password_confirmation" required={!person} autoComplete="new-password" />
        </div>
      </section>
    </ActionForm>
  </StaffPage>
}
