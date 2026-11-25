import { useEffect, useState } from 'react'
import MaterialSymbol from '../../components/MaterialSymbol'
import { email, phones } from '../../components/layout/site'

const location = 'Dubai, United Arab Emirates'
const postalAddress = 'P.O. Box 119753'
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

const services = [
  'HVAC & Air Conditioning',
  'Ventilation Systems',
  'Plumbing & Sanitary Installation',
  'Electrical Fitting & Maintenance',
  'False Ceiling & Light Partitions',
  'Floor & Wall Tiling',
  'Testing & Commissioning',
]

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
          {postalAddress}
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
      <div className="flex min-h-[140px] flex-col items-center justify-center gap-2 rounded-md border border-[#193151] bg-[#193151] p-5 text-center">
        <MaterialSymbol name="location_on" className="text-[28px] font-semibold text-[#B1C7F0]" />
        <p className={actionLabel}>{location}</p>
        <p className="text-xs/4 font-medium tracking-[0.5px] text-[#D5E3FF]">{postalAddress}</p>
      </div>
    </aside>
  )
}

function Field({ label, wide, children }) {
  return (
    <label className={`flex min-w-0 flex-col gap-1.5 ${wide ? 'sm:col-span-2' : ''}`}>
      <span className={labelStyle}>{label}</span>
      {children}
    </label>
  )
}

function RfqForm() {
  const [files, setFiles] = useState([])
  const [submitted, setSubmitted] = useState(false)

  function selectFiles(fileList) {
    setFiles(Array.from(fileList))
    setSubmitted(false)
  }

  function handleDrop(event) {
    event.preventDefault()
    const dropped = event.dataTransfer.files
    if (dropped.length) {
      event.currentTarget.querySelector('input').files = dropped
      selectFiles(dropped)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="rfq-form" aria-labelledby="rfq-heading" className="min-w-0 scroll-mt-36 rounded-lg border border-[#C4C6CF] bg-white p-6 md:p-8 lg:col-span-7">
      <h1 id="rfq-heading" className="mb-6 font-heading text-[28px]/9 font-semibold tracking-[-0.25px] text-[#0B2545]">Request for Quotation (RFQ)</h1>
      <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {requiredInputs.map(({ name, label, ...input }) => (
          <Field key={name} label={label}>
            <input {...input} name={name} required className={controlStyle} />
          </Field>
        ))}
        <Field label="Required Service">
          <select name="requiredService" required defaultValue="" className={`${controlStyle} rfq-select appearance-none`}>
            <option value="" disabled>Select a service</option>
            {services.map(service => <option key={service}>{service}</option>)}
          </select>
        </Field>
        <Field label="Expected Start Date">
          <input type="date" name="expectedStartDate" className={controlStyle} />
        </Field>
        <Field label="Scope Description" wide>
          <textarea name="scopeDescription" rows={3} placeholder="Describe the technical scope, system type, or capacity requirements" className={controlStyle} />
        </Field>
        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="rfq-attachments" className={labelStyle}>Attachment Upload</label>
          <label
            onDragOver={event => event.preventDefault()}
            onDrop={handleDrop}
            className="relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-[#005CBC] bg-[#F5F7FA] p-6 text-center transition-colors hover:bg-[#ECF0FF]/40 focus-within:ring-2 focus-within:ring-[#005CBC]"
          >
            <input id="rfq-attachments" type="file" name="attachments" multiple className="sr-only" aria-describedby="rfq-upload-hint" onChange={event => selectFiles(event.target.files)} />
            <MaterialSymbol name="upload_file" className="text-[28px] font-semibold text-[#005CBC]" />
            <span className={`${actionLabel} text-[#0B2545]`}>Upload Drawings, BOQs, or Project Briefs</span>
            <span id="rfq-upload-hint" className="text-sm/[22px] text-[#44474E]">Drag and drop files here or click to browse</span>
          </label>
          <ul aria-live="polite" className="empty:hidden">
            {files.map((file, index) => <li key={index} className="wrap-anywhere text-sm text-[#44474E]">{file.name}</li>)}
          </ul>
        </div>
        <Field label="Message" wide>
          <textarea name="message" rows={3} placeholder="Additional project notes or contact instructions" className={controlStyle} />
        </Field>
        <div className="pt-2 sm:col-span-2">
          <button type="submit" className={`btn h-auto w-full rounded-md border-0 bg-[#0B2545] px-6 py-3.5 text-white hover:bg-[#193151] focus-visible:ring-2 focus-visible:ring-[#005CBC] focus-visible:ring-offset-2 focus-visible:outline-none ${actionLabel}`}>
            Submit Request for Quotation
          </button>
          <p role="status" className="mt-3 text-center text-sm text-[#0B2545] empty:hidden">{submitted && 'RFQ prepared in this browser.'}</p>
        </div>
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
