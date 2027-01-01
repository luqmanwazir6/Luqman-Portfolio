import { useState, useEffect } from 'react'
import { Send, MessageCircle, CheckCircle2, X, AlertCircle, Copy } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/socialLinks'
import { SITE_CONFIG, WEB3FORMS_KEY } from '../../config/config'
import { External, SectionHead } from '../common/UI'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_MESSAGE_LEN = 1200

function validateFields(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).'
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).'
  } else if (message.length > MAX_MESSAGE_LEN) {
    errors.message = `Message must be under ${MAX_MESSAGE_LEN} characters.`
  }
  return errors
}

export default function ContactSection({ copyToClipboard, inquiry }) {
  const [contactStatus, status] = useState('')
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  useEffect(() => {
    if (!inquiry) return
    status('')
    setValues((old) => {
      const request = 'I would like to request a demo of ' + inquiry.title + '.'
      const draft = old.message.replace(/^I would like to request a demo of [^\n]+\.(?:\n\n)?/, '')
      const message = request + (draft ? '\n\n' + draft : '')
      return message.length > MAX_MESSAGE_LEN ? old : { ...old, message }
    })
  }, [inquiry])

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextValues = { ...values, [name]: value }
    status('')
    setValues(nextValues)
    if (touched[name]) {
      setErrors(validateFields(nextValues))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validateFields(values))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validateFields(values)
    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`user-${firstField}`)?.focus()
      return
    }
    if (e.currentTarget.elements.botcheck.checked) return
    const { name, email, message } = values
    const subject = 'Portfolio inquiry from ' + name.trim()
    if (!WEB3FORMS_KEY) {
      status('draft')
      location.href =
        'mailto:' +
        SITE_CONFIG.email +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(name + ' <' + email + '>\n\n' + message)
      return
    }
    status('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, name, email, message }),
      })
      if (!res.ok || !(await res.json()).success) throw Error()
      status('ok')
      setValues({ name: '', email: '', message: '' })
      setTouched({})
    } catch {
      status('err')
    }
  }

  const onWhatsAppClick = () => {
    const nextErrors = validateFields(values)
    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`user-${firstField}`)?.focus()
      return
    }
    const text = values.name + ' <' + values.email + '>\n\n' + values.message
    window.open(
      SITE_CONFIG.whatsappUrl + '?text=' + encodeURIComponent(text),
      '_blank',
      'noopener,noreferrer',
    )
  }
  return (
    <section
      className="section contact"
      id="contact"
      data-component="ContactSection"
      data-note="Fields are validated locally. The form opens an email draft or submits through Web3Forms when configured."
    >
      <div className="wrap grid">
        <div>
          <SectionHead number="06" label="Contact">
            Let’s build something meaningful
          </SectionHead>
          <div className="contact-line">
            <a href={'mailto:' + SITE_CONFIG.email}>{SITE_CONFIG.email}</a>
            <button
              className="icon"
              aria-label="Copy email"
              onClick={() => copyToClipboard(SITE_CONFIG.email, 'Email')}
            >
              <Copy />
            </button>
          </div>
          <div className="contact-line">
            <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
            <button
              className="icon"
              aria-label="Copy phone number"
              onClick={() => copyToClipboard(SITE_CONFIG.phoneHref.slice(4), 'Phone number')}
            >
              <Copy />
            </button>
          </div>
          <div className="socials">
            {SOCIAL_LINKS.filter((s) => s.label !== 'Email').map((s) => (
              <External key={s.label} href={s.href}>
                {s.label}
              </External>
            ))}
          </div>
        </div>
        <form className="card contact-form" onSubmit={onSubmit} noValidate>
          <input
            type="checkbox"
            name="botcheck"
            className="sr-only"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="form-group">
            <label htmlFor="user-name">Your Full Name</label>
            <input
              id="user-name"
              name="name"
              type="text"
              autoComplete="name"
              className={`form-control ${touched.name && errors.name ? 'input-invalid' : ''}`}
              placeholder="e.g. Alex Johnson"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.name && errors.name)}
              aria-describedby={touched.name && errors.name ? 'user-name-error' : undefined}
              required
            />
            {touched.name && errors.name && (
              <p id="user-name-error" className="field-error" role="alert">
                <AlertCircle size={13} aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="user-email">Email Address</label>
            <input
              id="user-email"
              name="email"
              type="email"
              autoComplete="email"
              className={`form-control ${touched.email && errors.email ? 'input-invalid' : ''}`}
              placeholder="e.g. alex@company.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={touched.email && errors.email ? 'user-email-error' : undefined}
              required
            />
            {touched.email && errors.email && (
              <p id="user-email-error" className="field-error" role="alert">
                <AlertCircle size={13} aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div className="form-group">
            <div className="form-label-row">
              <label htmlFor="user-message">Project Description &amp; Details</label>
              <span className="form-char-count mono" aria-hidden="true">
                {values.message.length}/{MAX_MESSAGE_LEN}
              </span>
            </div>
            <textarea
              id="user-message"
              name="message"
              maxLength={MAX_MESSAGE_LEN}
              className={`form-control ${touched.message && errors.message ? 'input-invalid' : ''}`}
              placeholder="Briefly describe what you would like to build..."
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.message && errors.message)}
              aria-describedby={touched.message && errors.message ? 'user-message-error' : undefined}
              required
            />
            {touched.message && errors.message && (
              <p id="user-message-error" className="field-error" role="alert">
                <AlertCircle size={13} aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn primary" disabled={contactStatus === 'sending'}>
              <Send size={16} />
              <span>
                {contactStatus === 'sending'
                  ? 'Sending Message...'
                  : WEB3FORMS_KEY
                    ? 'Send Message'
                    : 'Open email draft'}
              </span>
            </button>

            <button type="button" className="btn outline" onClick={onWhatsAppClick}>
              <MessageCircle size={16} />
              <span>Send on WhatsApp</span>
            </button>
          </div>

          {contactStatus === 'draft' && (
            <p role="status">
              Send the draft in your email app. If it didn’t open, use the direct email link above.
            </p>
          )}
          {contactStatus === 'ok' && (
            <div className="form-status-msg status-ok" role="status">
              <CheckCircle2 size={16} />
              <span>Message dispatched successfully. Thank you for reaching out.</span>
            </div>
          )}
          {contactStatus === 'err' && (
            <div className="form-status-msg status-err" role="alert">
              <X size={16} />
              <span>Could not send form directly. Please use WhatsApp or email directly.</span>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
