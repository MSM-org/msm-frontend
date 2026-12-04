import { useEffect, useRef, useState } from 'react'
import { writeWithCSRF } from '../../api/client'
import { projectProblem, publicationFields, workspaceProjects } from '../../config/projectsConfig'
import { ActionForm, StaffField, StaffResource } from '../staff/StaffUI'
import { ProjectImage } from './ProjectUI'
import { publicationBody, systemFields } from './publicationForm'

function ImagePicker({ name, label, image, required, onSelect }) {
  const [file, setFile] = useState(null)
  const preview = useRef(null)
  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(file)
    preview.current.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])
  return <div className="space-y-2">
    {file ? <img ref={preview} alt={'Selected image: ' + file.name} className="publication-thumbnail" />
      : image && <ProjectImage image={image} className="publication-thumbnail" />}
    <StaffField label={label} name={name} type="file" accept="image/jpeg,image/png,image/webp" required={required}
      hint="JPEG, PNG or WebP, up to 10 MiB." onChange={event => {
        const selection = event.target.files[0] ?? null
        setFile(selection)
        onSelect?.(selection)
      }} />
  </div>
}

function OrderedRows({ label, rows, setRows, children }) {
  const sequence = useRef(0)
  function move(index, offset) {
    const next = [...rows]
    const [item] = next.splice(index, 1)
    next.splice(index + offset, 0, item)
    setRows(next)
  }
  return <>
    {rows.map((row, index) => <fieldset className="publication-row" key={row.key}>
      <legend>{label} {index + 1}</legend>
      {children(row, index)}
      <div className="staff-actions">
        <button type="button" disabled={index === 0} onClick={() => move(index, -1)}>Move up</button>
        <button type="button" disabled={index === rows.length - 1} onClick={() => move(index, 1)}>Move down</button>
        <button type="button" onClick={() => setRows(rows.filter(item => item.key !== row.key))}>Remove</button>
      </div>
    </fieldset>)}
    <button type="button" className="staff-secondary" onClick={() => setRows([...rows, { key: 'new-' + sequence.current++ }])}>Add {label.toLowerCase()}</button>
  </>
}

function initialRows(rows = []) {
  return rows.map((row, index) => ({ ...row, key: 'saved-' + index }))
}

function PublicationForm({ project, saved, path, cancel, complete }) {
  const initial = saved ?? { ...project, title: project.name }
  const cover = saved?.profile_image ?? (!saved ? project.profile_image : null)
  const [coverFile, setCoverFile] = useState(null)
  const [gallery, setGallery] = useState(() => initialRows(saved?.detail_images))
  const [systems, setSystems] = useState(() => initialRows(initial.systems))
  function save(form, signal) {
    const body = publicationBody(form, saved, gallery, systems)
    return writeWithCSRF(path, 'POST', body, signal, { fieldMessages: true })
  }
  return <ActionForm label={saved ? 'Save website changes' : 'Publish to website'} onSave={save}
    onComplete={({ data }) => complete(data)} onCancel={cancel} describeError={projectProblem} showFieldSummary>
    <section className="staff-form-section">
      <h2>{saved ? 'Edit website publication' : 'Publish to website'}</h2>
      <p className="staff-notice">{saved ? 'Saving updates the visitor website.' : 'Review the suggested project details and choose what visitors will see.'}</p>
      <div className="project-form-grid">{publicationFields.map(field =>
        <StaffField key={field.name} maxLength={255} {...field} defaultValue={initial[field.name] ?? ''}
          rows={field.multiline ? 3 : undefined} />)}</div>
    </section>
    <section className="staff-form-section"><h2>Portfolio display</h2>
      <div className="project-options project-form-grid">
        <StaffField name="sort_order" label="Portfolio order" type="number" min="0" max="4294967295" step="1" required defaultValue={saved?.sort_order ?? 0} />
        <label><input type="checkbox" name="is_featured" defaultChecked={saved?.is_featured ?? false} />Featured project</label>
      </div>
    </section>
    <section className="staff-form-section"><h2>Cover image</h2>
      <div className="project-form-grid">
        <ImagePicker name="cover" label={cover ? 'Replace cover' : 'Upload cover'} image={cover} onSelect={setCoverFile} />
        <StaffField name="cover_alt_text" label="Cover alt text" maxLength={255} defaultValue={cover?.alt_text ?? ''}
          required={Boolean(coverFile || cover?.alt_text)} hint="Describe the image for visitors using a screen reader." />
      </div>
    </section>
    <section className="staff-form-section"><h2>Website gallery</h2>
      <OrderedRows label="Gallery image" rows={gallery} setRows={setGallery}>{(image, index) =>
        <div className="project-form-grid">
          {image.id ? <ProjectImage image={image} className="publication-thumbnail" /> :
            <ImagePicker label="Upload gallery image" name={'gallery.' + index + '.file'} required />}
          <StaffField label="Image alt text" name={'gallery.' + index + '.alt_text'} defaultValue={image.alt_text ?? ''} maxLength={255} />
          <StaffField label="Caption" name={'gallery.' + index + '.caption'} defaultValue={image.caption ?? ''} multiline rows={2} maxLength={16000} />
        </div>}</OrderedRows>
    </section>
    <section className="staff-form-section"><h2>Public system specifications</h2>
      <OrderedRows label="System" rows={systems} setRows={setSystems}>{(system, index) =>
        <div className="project-form-grid">{systemFields.map(field => <StaffField key={field.name} maxLength={255} {...field}
          defaultValue={system[field.name] ?? ''} name={'systems.' + index + '.' + field.name} />)}</div>}</OrderedRows>
    </section>
    {saved?.public_progress_images?.length > 0 && <section className="staff-form-section"><h2>Approved progress photos</h2>
      <div className="project-gallery">{saved.public_progress_images.map(image => <figure key={image.id}>
        <ProjectImage image={image} /><figcaption>{image.caption}</figcaption>
      </figure>)}</div>
    </section>}
  </ActionForm>
}

export default function PublicationEditor({ project, cancel, complete }) {
  const path = workspaceProjects + '/' + project.id + '/publish'
  return <StaffResource path={path} describeError={projectProblem}>{saved =>
    <PublicationForm project={project} saved={saved} path={path} cancel={cancel} complete={complete} />
  }</StaffResource>
}
