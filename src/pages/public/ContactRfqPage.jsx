import { useEffect, useRef, useState } from 'react'
import { request } from '../../api/client'
import { rfqProblem, writeRfq } from '../../api/rfq'
import MaterialSymbol from '../../components/MaterialSymbol'
import { email, phones } from '../../components/layout/site'

const location = 'Dubai, United Arab Emirates'
const postalAddress = 'P.O. Box 119753'
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(location)}&z=11&output=embed`
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${postalAddress}, ${location}`)}`
const mailto = `mailto:${email}`
const labelStyle = 'font-heading text-[13px]/[18px] font-semibold tracking-[0.25px] text-[#0B2545]'
const controlStyle = 'w-full min-w-0 rounded-md border border-[#C4C6CF] bg-white px-3.5 py-2.5 text-base/[26px] text-[#1B1B1E] placeholder:text-[#74777F] focus:border-[#005CBC] focus:ring-2 focus:ring-[#005CBC]/20 focus:outline-none'
const actionLabel = 'font-heading text-sm/5 font-semibold tracking-[0.25px]'
const quickAction = `inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-white transition-colors hover:bg-[#193151] ${actionLabel}`

const requiredInputs = [
  { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter full name', autoComplete: 'name' },
  { name: 'companyName', label: 'Company Name', type: 'text', placeholder: 'Enter company name', autoComplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter email address', autoComplete: 'email' },
  { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', placeholder: '+971 XX XXX XXXX', autoComplete: 'tel' },
  { name: 'projectName', label: 'Project Name', type: 'text', placeholder: 'Enter project name' },
  { name: 'projectLocation', label: 'Project Location', type: 'text', placeholder: 'e.g. Dubai, UAE' },
]

function attachmentErrors(files) {
  const errors = {}
  if (files.length > 3) errors.attachments = ['Choose up to three files.']
  files.forEach((file, index) => {
    if (file.size > 5 * 1024 * 1024 || !/\.(pdf|jpe?g|png)$/i.test(file.name)) {
      errors['attachments.' + index] = ['Choose a PDF, JPEG or PNG file of 5 MiB or less.']
    }
  })
  return errors
}

function ContactDetail({ icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <MaterialSymbol name={icon} className="mt-0.5 text-lg font-semibold text-[#B1C7F0]" />
      <div className="min-w-0 text-base/[26px]">
        <span className="block text-xs/4 font-medium tracking-[0.5px] text-[#D5E3FF]">{label}</span>
        {children}
      </div>
    </div>
  )
}

function DirectContact() {
  return (
    <aside aria-labelledby="contact-company" className="flex min-w-0 flex-col gap-6 rounded-lg bg-[#0B2545] p-6 text-white md:p-8 lg:col-span-5">
      <div>
        <h2 id="contact-company" className="font-heading text-xl/7 font-semibold">MSM Technical Services L.L.C</h2>
        <p className="mt-1 text-sm/[22px] text-[#D5E3FF]">{location}</p>
      </div>
      <div className="flex flex-col gap-4 border-t border-[#193151] pt-5">
        <ContactDetail label="Postal Address" icon="markunread_mailbox">
          <a href={mapsUrl} className="underline hover:text-[#B1C7F0]">{postalAddress}</a>
        </ContactDetail>
        <ContactDetail label="Email" icon="mail">
          <a href={mailto} className="break-all underline hover:text-[#B1C7F0]">{email}</a>
        </ContactDetail>
        <ContactDetail label="Phone" icon="call">
          {phones.map(phone => <a key={phone.href} href={phone.href} className="block tabular-nums hover:text-[#B1C7F0]">{phone.label}</a>)}
        </ContactDetail>
      </div>
      <div className="grid grid-cols-2 gap-3 pt-2">
        <a href={phones[0].href} className={`${quickAction} border-0 bg-[#005CBC]`}>
          <MaterialSymbol name="call" className="shrink! text-lg" /><span>Call Now</span>
        </a>
        <a href={mailto} className={`${quickAction} border border-[#D5E3FF] bg-transparent`}>
          <MaterialSymbol name="mail" className="shrink! text-lg" /><span>Email Us</span>
        </a>
      </div>
      <figure className="overflow-hidden rounded-md border border-[#193151] bg-[#193151]">
        <iframe
          title={`Google Maps view of ${location}`}
          src={mapEmbedUrl}
          className="block h-56 w-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className={actionLabel}>{location}</p>
            <p className="text-xs/4 text-[#D5E3FF]">{postalAddress}</p>
          </div>
          <a href={mapsUrl} className="text-sm underline hover:text-[#B1C7F0]">View on Google Maps</a>
        </figcaption>
      </figure>
    </aside>
  )
}

function Field({ label, wide, errors, children }) {
  return (
    <label className={`flex min-w-0 flex-col gap-1.5 ${wide ? 'sm:col-span-2' : ''}`}>
      <span className={labelStyle}>{label}</span>
      {children}
      {errors && <span className="text-sm text-red-800">{errors.join(' ')}</span>}
    </label>
  )
}

function RfqForm() {
  const [files, setFiles] = useState([])
  const [services, setServices] = useState(null)
  const [catalogError, setCatalogError] = useState(false)
  const [revision, setRevision] = useState(0)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [busy, setBusy] = useState(false)
  const pending = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])
  useEffect(() => {
    const controller = new AbortController()
    request('/rfq-services', { signal: controller.signal }).then(({ data }) => {
      if (!controller.signal.aborted) setServices(data)
    }).catch(() => {
      if (!controller.signal.aborted) setCatalogError(true)
    })
    return () => controller.abort()
  }, [revision])

  function reloadServices() {
    setServices(null)
    setCatalogError(false)
    setRevision(value => value + 1)
  }

  function selectFiles(fileList) {
    const selected = Array.from(fileList)
    setFiles(selected)
    setErrors(previous => ({
      ...Object.fromEntries(Object.entries(previous).filter(([key]) => !key.startsWith('attachments'))),
      ...attachmentErrors(selected),
    }))
    setReceipt(null)
  }

  function handleDrop(event) {
    event.preventDefault()
    const dropped = event.dataTransfer.files
    if (!busy && dropped.length) selectFiles(dropped)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending.current || !services?.length) return
    const form = event.currentTarget
    const issues = attachmentErrors(files)
    setErrors(issues)
    setReceipt(null)
    setNotice('')
    if (Object.keys(issues).length) {
      form.elements.attachments.focus()
      return
    }
    const body = new FormData(form)
    body.delete('attachments')
    files.forEach(file => body.append('attachments[]', file))
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    try {
      const result = await writeRfq('/rfqs', 'POST', body, controller.signal)
      if (controller.signal.aborted) return
      setReceipt(result.data.id)
      form.reset()
      setFiles([])
    } catch (error) {
      if (controller.signal.aborted) return
      setErrors(error.errors || {})
      setNotice(rfqProblem(error))
      if (error.errors?.requiredService) {
        form.elements.requiredService.value = ''
        reloadServices()
      }
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  function fieldChanged(event) {
    setReceipt(null)
    const { name } = event.target
    if (name !== 'attachments' && errors[name]) {
      setErrors(previous => {
        const remaining = { ...previous }
        delete remaining[name]
        return remaining
      })
    }
  }

  let servicePrompt = 'Select a service'
  if (catalogError) servicePrompt = 'Services unavailable'
  else if (!services) servicePrompt = 'Loading services…'
  else if (!services.length) servicePrompt = 'No services available'

  return (
    <section id="rfq-form" aria-labelledby="rfq-heading" className="min-w-0 scroll-mt-36 rounded-lg border border-[#C4C6CF] bg-white p-6 md:p-8 lg:col-span-7">
      <h1 id="rfq-heading" className="mb-6 font-heading text-[28px]/9 font-semibold tracking-[-0.25px] text-[#0B2545]">Request for Quotation (RFQ)</h1>
      <form onSubmit={handleSubmit} onChange={fieldChanged} aria-busy={busy}>
        <fieldset disabled={busy} className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">
          {requiredInputs.map(({ name, label, ...input }) => (
            <Field key={name} label={label} errors={errors[name]}>
              <input {...input} name={name} required maxLength={name === 'mobileNumber' ? 50 : 255}
                aria-invalid={Boolean(errors[name])} className={controlStyle} />
            </Field>
          ))}
          <div>
            <Field label="Required Service" errors={errors.requiredService}>
              <select name="requiredService" required defaultValue="" disabled={!services?.length}
                aria-invalid={Boolean(errors.requiredService)} className={`${controlStyle} rfq-select appearance-none`}>
                <option value="" disabled>{servicePrompt}</option>
                {services?.map(service => <option key={service.key} value={service.key}>{service.label}</option>)}
              </select>
            </Field>
            {(catalogError || services?.length === 0) && <button type="button" onClick={reloadServices} className="mt-2 text-sm text-[#005CBC] underline">Reload services</button>}
          </div>
          <Field label="Expected Start Date" errors={errors.expectedStartDate}>
            <input type="date" name="expectedStartDate" aria-invalid={Boolean(errors.expectedStartDate)} className={controlStyle} />
          </Field>
          <Field label="Scope Description" wide errors={errors.scopeDescription}>
            <textarea name="scopeDescription" maxLength={16000} aria-invalid={Boolean(errors.scopeDescription)} rows={3} placeholder="Describe the technical scope, system type, or capacity requirements" className={controlStyle} />
          </Field>
          <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="rfq-attachments" className={labelStyle}>Attachment Upload</label>
            <label
              onDragOver={event => event.preventDefault()}
              onDrop={handleDrop}
              className="relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-[#005CBC] bg-[#F5F7FA] p-6 text-center transition-colors hover:bg-[#ECF0FF]/40 focus-within:ring-2 focus-within:ring-[#005CBC]"
            >
              <input id="rfq-attachments" type="file" name="attachments" accept=".pdf,.jpg,.jpeg,.png" multiple className="sr-only" aria-describedby="rfq-upload-hint" onChange={event => selectFiles(event.target.files)} />
              <MaterialSymbol name="upload_file" className="text-[28px] font-semibold text-[#005CBC]" />
              <span className={`${actionLabel} text-[#0B2545]`}>Upload Drawings, BOQs, or Project Briefs</span>
              <span id="rfq-upload-hint" className="text-sm/[22px] text-[#44474E]">Choose or drop up to 3 PDF, JPEG or PNG files, 5 MiB each.</span>
            </label>
            <ul aria-live="polite" className="empty:hidden">
              {files.map((file, index) => <li key={index} className="wrap-anywhere text-sm text-[#44474E]">{file.name}
                {errors['attachments.' + index] && <span className="ml-2 text-red-800">{errors['attachments.' + index].join(' ')}</span>}
              </li>)}
            </ul>
            {errors.attachments && <span role="alert" className="text-sm text-red-800">{errors.attachments.join(' ')}</span>}
            {files.length > 0 && <button type="button" className="self-start text-sm text-[#005CBC] underline" onClick={event => {
              event.currentTarget.form.elements.attachments.value = ''
              selectFiles([])
            }}>Clear files</button>}
          </div>
          <Field label="Message" wide errors={errors.message}>
            <textarea name="message" maxLength={16000} aria-invalid={Boolean(errors.message)} rows={3} placeholder="Additional project notes or contact instructions" className={controlStyle} />
          </Field>
          <div className="pt-2 sm:col-span-2">
            <button type="submit" disabled={busy || !services?.length} className={`btn h-auto w-full rounded-md border-0 bg-[#0B2545] px-6 py-3.5 text-white hover:bg-[#193151] focus-visible:ring-2 focus-visible:ring-[#005CBC] focus-visible:ring-offset-2 focus-visible:outline-none ${actionLabel}`}>
              {busy ? 'Submitting…' : 'Submit Request for Quotation'}
            </button>
            {notice && <p role="alert" className="mt-3 text-sm text-red-800">{notice}</p>}
            <p role="status" className="mt-3 text-center text-sm text-[#0B2545] empty:hidden">{receipt != null && `Quotation received. Your reference is #${receipt}.`}</p>
          </div>
        </fieldset>
      </form>
    </section>
  )
}

export default function ContactRfqPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Contact & Request for Quotation — MSM Technical Services L.L.C'
    return () => { document.title = previousTitle }
  }, [])

  return (
    <main className="flex-1 bg-white py-12 font-sans text-[#1B1B1E] antialiased md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12">
        <DirectContact />
        <RfqForm />
      </div>
    </main>
  )
}
