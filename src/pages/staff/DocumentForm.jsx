import { useState } from 'react'
import { changedFields, fieldProblem, writeStaff } from '../../api/staff'
import { ActionForm, StaffField, StaffPage } from './StaffUI'

export default function DocumentForm({ person, document, onCancel, onComplete }) {
  const [issueDate, setIssueDate] = useState(document?.issue_date || '')

  function save(form, signal) {
    const file = form.get('file')
    form.delete('file')
    const fields = changedFields(Object.fromEntries(form), document)
    const collection = '/staff/' + person.id + '/documents'
    const path = document ? collection + '/' + document.id : collection
    if (file.name) {
      if (file.size > 10 * 1024 * 1024) throw fieldProblem('file', 'Choose a file of 10 MiB or smaller.')
      const supported = file.type ? ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)
        : /\.(pdf|jpe?g|png)$/i.test(file.name)
      if (!supported) throw fieldProblem('file', 'Choose a PDF, JPEG or PNG file.')
      const body = new FormData()
      for (const [key, value] of Object.entries(fields)) body.set(key, value)
      body.set('file', file)
      if (document) body.set('_method', 'PATCH')
      return writeStaff(path, 'POST', body, signal)
    }
    if (Object.keys(fields).length) return writeStaff(path, 'PATCH', fields, signal)
  }

  return <StaffPage title={document ? 'Edit document' : 'Add document'}>
    <p>{person.name}</p>
    <ActionForm label="Save document" onSave={save} onComplete={onComplete} onCancel={onCancel}>
      <div className="staff-grid">
        <StaffField label="Document name" name="name" required maxLength={255} defaultValue={document?.name} />
        <StaffField label="Type" name="type" required maxLength={255} defaultValue={document?.type} />
        <StaffField label="Issue date" type="date" name="issue_date" required value={issueDate} onChange={event => setIssueDate(event.target.value)} />
        <StaffField label="Expiry date" type="date" name="expiry_date" required min={issueDate} defaultValue={document?.expiry_date} />
        <StaffField label="Status" name="status" required maxLength={255} defaultValue={document?.status ?? 'active'} />
        <StaffField label={document ? 'Replacement file (optional)' : 'File'} type="file" name="file" required={!document}
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" hint="PDF, JPEG or PNG, up to 10 MiB." />
      </div>
    </ActionForm>
  </StaffPage>
}
