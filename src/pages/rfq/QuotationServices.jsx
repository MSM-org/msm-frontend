import { useState } from 'react'
import { changedFields } from '../../api/staff'
import { catalogPath, rfqProblem, writeRfq } from '../../api/rfq'
import { ActionForm, StaffField, StaffPage, StaffResource } from '../staff/StaffUI'

function ServiceEditor({ service, onCancel, onComplete }) {
  function save(form, signal) {
    const fields = {
      label: form.get('label').trim(),
      sort_order: Number(form.get('sort_order')),
      is_active: form.get('is_active') === 'true',
    }
    if (!service) return writeRfq(catalogPath, 'POST', { ...fields, key: form.get('key') }, signal)
    const changes = changedFields(fields, service)
    if (Object.keys(changes).length) return writeRfq(catalogPath + '/' + encodeURIComponent(service.key), 'PATCH', changes, signal)
  }
  return <ActionForm label={service ? 'Save changes' : 'Create service'} onSave={save}
    onCancel={onCancel} onComplete={onComplete} describeError={rfqProblem}>
    <div className="staff-form-section">
      <h2>{service ? 'Edit service' : 'Add service'}</h2>
      <div className="staff-grid">
        <StaffField name="key" label="Service key" defaultValue={service?.key} readOnly={Boolean(service)}
          required maxLength={80} pattern="[a-z0-9]+(-[a-z0-9]+)*"
          hint={service ? 'Permanent identifier' : 'Use lowercase letters, numbers and single hyphens.'} />
        <StaffField name="label" label="Display name" defaultValue={service?.label} maxLength={255} required />
        <StaffField name="sort_order" label="Display order" type="number" min={0} max={4294967295}
          step={1} defaultValue={service?.sort_order ?? 0} required hint="Lower numbers appear first." />
        <StaffField name="is_active" label="Availability" defaultValue={String(service?.is_active ?? true)}>
          <option value="true">Active</option><option value="false">Inactive</option>
        </StaffField>
      </div>
    </div>
  </ActionForm>
}

function Catalog({ services, refresh }) {
  const [editing, setEditing] = useState(undefined)
  if (editing !== undefined) return <ServiceEditor service={editing} onComplete={refresh} onCancel={() => setEditing(undefined)} />
  return <section className="staff-card">
    <div className="staff-section-heading"><h2>Required Service options</h2>
      <button type="button" className="staff-primary" onClick={() => setEditing(null)}>Add service</button>
    </div>
    {services.length ? <div className="staff-scroll"><table className="staff-table">
      <thead><tr><th>Service</th><th>Display order</th><th>Availability</th><th></th></tr></thead>
      <tbody>{services.map(service => <tr key={service.key}>
        <td>{service.label}<div className="staff-hint">{service.key}</div></td>
        <td>{service.sort_order}</td><td>{service.is_active ? 'Active' : 'Inactive'}</td>
        <td><button type="button" aria-label={'Edit ' + service.label} onClick={() => setEditing(service)}>Edit</button></td>
      </tr>)}</tbody>
    </table></div> : <p>No services configured.</p>}
  </section>
}

export default function QuotationServices() {
  return <StaffPage title="Quotation services">
    <StaffResource path={catalogPath} describeError={rfqProblem}>{(services, refresh) =>
      <Catalog services={services} refresh={refresh} />}</StaffResource>
  </StaffPage>
}
