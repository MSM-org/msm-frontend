import { documentUrl } from '../../api/client'
import { FieldErrors, StaffField } from '../staff/StaffUI'

const sections = [
  ['site_photo', 'Site photos'],
  ['worksheet', 'Worksheets'],
  ['finished_work_photo', 'Finished work'],
]

export default function ReportFiles({ files, editable, busy, pending, errors, fileErrors, onUpload, onRemove }) {
  return sections.map(([category, label]) => {
    const saved = files.filter(file => file.category === category)
    const messages = [...(errors[category] || []), ...(fileErrors[category] || [])]
    return <section className="staff-form-section" key={category}>
      <h2>{label}</h2>
      {editable && <FieldErrors errors={messages.length ? { [category]: messages } : {}}>
        <StaffField name={category} label={'Add ' + label.toLowerCase()}
          type="file" accept=".jpg,.jpeg,.png,.pdf" hint="Optional. JPG, PNG or PDF, up to 10 MiB per file."
          multiple disabled={busy || Boolean(pending)} onChange={event => {
            const chosen = Array.from(event.target.files)
            event.target.value = ''
            if (chosen.length) onUpload(category, chosen)
          }} />
      </FieldErrors>}
      {pending?.category === category && <p role="status" className="staff-hint">{pending.message}</p>}
      {saved.length ? <ul aria-label={label}>{saved.map(file => <li key={file.id} className="staff-doc flex flex-wrap items-center justify-between gap-3">
        <a href={documentUrl(file.view_url)} target="_blank" rel="noreferrer">{file.original_name}</a>
        {editable && <button type="button" disabled={busy || Boolean(pending)} aria-label={'Remove ' + file.original_name}
          onClick={() => onRemove(file)}>Remove</button>}
      </li>)}</ul> : !editable && <p>No files.</p>}
    </section>
  })
}
