import React, { useState } from 'react'
import {
  Send,
  MessageCircle,
  CheckCircle2,
  X,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Copy,
} from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/socialLinks.js'
import { SITE_CONFIG } from '../../config/config.js'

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

export default function ContactSection({
  handleEmailSubmit,
  handleWhatsAppSend,
  contactStatus,
  copyToClipboard,
}) {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextValues = { ...values, [name]: value }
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
    const ok = await handleEmailSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    })
    if (ok) {
      setValues({ name: '', email: '', message: '' })
      setTouched({})
      setErrors({})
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
    handleWhatsAppSend({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    })
  }

  return (
    <section className="fade-section" id="contact">
      <div className="wrap">
        <div className="section-head fade-item">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s Connect &amp; <span className="gradient-text">Discuss</span>
          </h2>
          <p className="section-desc">
            Have a question, want more details about my work, or looking to discuss an opportunity?
            Feel free to reach out directly.
          </p>
        </div>

        <div className="contact-grid fade-item">
          {/* Contact Form with accessible inline validation */}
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
              <button
                type="submit"
                className="btn btn-primary"
                disabled={contactStatus === 'sending'}
              >
                <Send size={16} />
                <span>{contactStatus === 'sending' ? 'Sending Message...' : 'Send Message'}</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={onWhatsAppClick}
              >
                <MessageCircle size={16} />
                <span>Send on WhatsApp</span>
              </button>
            </div>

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

          {/* Direct Contact Info Cards */}
          <div className="contact-info-cards">
            <div className="card spotlight-card info-card">
              <div className="info-card-left">
                <div className="info-icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="info-label">Direct Email</div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="info-value info-value-link"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="info-copy-btn"
                onClick={() => copyToClipboard(SITE_CONFIG.email, 'Email address')}
                title="Copy Email"
              >
                <Copy size={14} />
                <span>Copy</span>
              </button>
            </div>

            <div className="card spotlight-card info-card">
              <div className="info-card-left">
                <div className="info-icon" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="info-label">Phone &amp; WhatsApp</div>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="info-value info-value-link"
                    aria-label={`Call Muhammad Luqman at ${SITE_CONFIG.phoneDisplay} (${SITE_CONFIG.phoneLocal})`}
                  >
                    {SITE_CONFIG.phoneDisplay}{' '}
                    <span className="info-value-alt">({SITE_CONFIG.phoneLocal})</span>
                  </a>
                </div>
              </div>
              <div className="info-card-actions">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="info-copy-btn"
                  title="Chat on WhatsApp"
                  aria-label={`Chat with Muhammad Luqman on WhatsApp (${SITE_CONFIG.phoneDisplay})`}
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="info-copy-btn"
                  onClick={() => copyToClipboard('+923363100606', 'Phone number')}
                  title="Copy phone number"
                  aria-label={`Copy phone number ${SITE_CONFIG.phoneDisplay}`}
                >
                  <Copy size={14} />
                  <span>Copy</span>
                </button>
              </div>
            </div>

            <div className="card spotlight-card info-card">
              <div className="info-card-left">
                <div className="info-icon" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="info-label">Location</div>
                  <div className="info-value">{SITE_CONFIG.location}</div>
                </div>
              </div>
              <span className="skill-item-role">Open to Remote</span>
            </div>

            <div className="social-links-grid">
              {SOCIAL_LINKS.map((soc) => {
                const Icon = soc.icon
                const isExternal = soc.href.startsWith('http')
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="social-btn spotlight-card"
                    title={`${soc.label} (${soc.value})`}
                    aria-label={`${soc.label}: ${soc.value}`}
                  >
                    <Icon size={20} />
                    <span>{soc.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
