/**
 * CONTACT: form + WhatsApp/email CTAs + placeholder studio details.
 *
 * Form submission:
 *  - If VITE_FORM_ENDPOINT is set, the form POSTs JSON to it
 *    (Formspree, Getform, Basin, or your own serverless function).
 *  - Otherwise it runs in DEMO MODE and clearly says nothing was sent.
 *
 * Contact details live in src/config/site.js (all placeholders for now).
 */
import { useState } from 'react'
import { site } from '../config/site'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

const projectTypes = ['Residential', 'Villa', 'Interior', 'Commercial', 'Renovation', 'Landscape', 'Other']
const initial = { name: '', email: '', phone: '', projectType: '', message: '', company: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.phone && !/^[+\d][\d\s-]{6,}$/.test(v.phone)) e.phone = 'Please enter a valid phone number.'
  if (!v.projectType) e.projectType = 'Please choose a project type.'
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', msg: '' })

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.company) return // honeypot: bots fill hidden fields
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    if (!site.formEndpoint) {
      setStatus({
        state: 'demo',
        msg: 'Demo mode: the form is not connected yet, so this message was NOT sent. Add VITE_FORM_ENDPOINT to enable it (see docs/DEPLOY.md).',
      })
      return
    }
    setStatus({ state: 'sending', msg: 'Sending…' })
    try {
      const { company: _hp, ...payload } = values
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, source: 'website' }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setValues(initial)
      setStatus({ state: 'sent', msg: 'Thank you. Your message has been sent and the studio will get back to you soon.' })
    } catch {
      setStatus({ state: 'error', msg: 'Sorry, something went wrong. Please try again, or reach us on WhatsApp or email.' })
    }
  }

  const waText = encodeURIComponent(`Hello ${site.name}, I would like to discuss a project.`)
  const waHref = site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}?text=${waText}` : null
  const mailHref = site.contact.email ? `mailto:${site.contact.email}?subject=${encodeURIComponent('Project enquiry')}` : null

  return (
    <section id="contact" className="relative z-10 bg-bone py-28 md:py-40" aria-labelledby="contact-title">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" index="08" eyebrow="Contact" title="Let's Create Something Meaningful" />
          <p className="mt-8 max-w-md leading-relaxed text-warm">
            Tell us about your site, your plans and your timeline. Every project starts with a conversation.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <CtaLink href={waHref} label="WhatsApp" missing="Add a WhatsApp number in src/config/site.js" icon={<WhatsAppIcon />} />
            <CtaLink href={mailHref} label="Email us" missing="Add an email address in src/config/site.js" icon={<span aria-hidden="true">✉</span>} ghost />
          </div>

          <Reveal as="dl" className="mt-14 grid gap-8 text-sm sm:grid-cols-2">
            <div data-reveal-item>
              <dt className="eyebrow text-stone">Email</dt>
              <dd className="mt-2">{site.contact.emailDisplay}</dd>
            </div>
            <div data-reveal-item>
              <dt className="eyebrow text-stone">Phone / WhatsApp</dt>
              <dd className="mt-2">{site.contact.phoneDisplay}</dd>
            </div>
            <div data-reveal-item>
              <dt className="eyebrow text-stone">Studio</dt>
              <dd className="mt-2">
                {site.contact.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </dd>
            </div>
            <div data-reveal-item>
              <dt className="eyebrow text-stone">Hours</dt>
              <dd className="mt-2">{site.contact.hours}</dd>
            </div>
          </Reveal>
        </div>

        <form onSubmit={onSubmit} noValidate className="lg:col-span-6 lg:col-start-7" aria-describedby="form-status">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            <Field id="name" label="Name" value={values.name} onChange={onChange} error={errors.name} autoComplete="name" required />
            <Field id="email" label="Email" type="email" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" required />
            <Field id="phone" label="Phone (optional)" type="tel" value={values.phone} onChange={onChange} error={errors.phone} autoComplete="tel" />
            <div>
              <label htmlFor="f-projectType" className="eyebrow text-stone">
                Project type <span aria-hidden="true">*</span>
              </label>
              <select
                id="f-projectType"
                name="projectType"
                value={values.projectType}
                onChange={onChange}
                required
                aria-invalid={!!errors.projectType}
                aria-describedby={errors.projectType ? 'e-projectType' : undefined}
                className="mt-3 w-full appearance-none border-b border-charcoal/25 bg-transparent py-3 text-lg outline-none focus:border-gold"
              >
                <option value="">Select…</option>
                {projectTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              {errors.projectType && <p id="e-projectType" className="mt-2 text-sm text-[#9a3b2e]">{errors.projectType}</p>}
            </div>
            <div className="sm:col-span-2">
              <Field id="message" label="Message" as="textarea" value={values.message} onChange={onChange} error={errors.message} required />
            </div>
            {/* honeypot (hidden from people and screen readers) */}
            <div className="hidden" aria-hidden="true">
              <label>
                Company <input name="company" tabIndex={-1} value={values.company} onChange={onChange} autoComplete="off" />
              </label>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <button type="submit" className="btn-solid" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending…' : 'Send enquiry'}
              <span aria-hidden="true">→</span>
            </button>
            <p id="form-status" role="status" aria-live="polite" className={`max-w-sm text-sm ${status.state === 'error' ? 'text-[#9a3b2e]' : 'text-warm'}`}>
              {status.msg}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

function Field({ id, label, as = 'input', error, required, ...rest }) {
  const Tag = as
  return (
    <div>
      <label htmlFor={`f-${id}`} className="eyebrow text-stone">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <Tag
        id={`f-${id}`}
        name={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `e-${id}` : undefined}
        rows={as === 'textarea' ? 4 : undefined}
        className="mt-3 w-full resize-none border-b border-charcoal/25 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-stone focus:border-gold aria-[invalid=true]:border-[#9a3b2e]"
        {...rest}
      />
      {error && (
        <p id={`e-${id}`} className="mt-2 text-sm text-[#9a3b2e]">
          {error}
        </p>
      )}
    </div>
  )
}

function CtaLink({ href, label, missing, icon, ghost }) {
  const cls = ghost ? 'btn-ghost' : 'btn-solid'
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {icon}
        {label}
      </a>
    )
  }
  return (
    <span className={`${cls} cursor-not-allowed opacity-60`} aria-disabled="true" title={missing}>
      {icon}
      {label}
      <span className="sr-only">: not configured yet. {missing}</span>
    </span>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
    </svg>
  )
}
