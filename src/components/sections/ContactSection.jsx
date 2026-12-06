import React from 'react'
import {
  Send,
  MessageCircle,
  CheckCircle2,
  X,
  Mail,
  Phone,
  MapPin,
  Copy,
} from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/socialLinks.js'

export default function ContactSection({
  handleEmailSubmit,
  handleWhatsAppSend,
  contactStatus,
  copyToClipboard,
}) {
  return (
    <section className="fade-section" id="contact">
      <div className="wrap">
        <div className="section-head fade-item">
          <h2 className="section-title">
            Have a Project in Mind? <span className="gradient-text">Let&apos;s Build It</span>
          </h2>
          <p className="section-desc">
            Whether you need a full-stack web application, RESTful API architecture, offline desktop
            software, or UI consultation, send a message and I will respond promptly.
          </p>
        </div>

        <div className="contact-grid fade-item">
          {/* Contact Form */}
          <form className="card contact-form" onSubmit={handleEmailSubmit}>
            <div className="form-group">
              <label htmlFor="user-name">Your Full Name</label>
              <input
                id="user-name"
                name="name"
                type="text"
                className="form-control"
                placeholder="e.g. Alex Johnson"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="user-email">Email Address</label>
              <input
                id="user-email"
                name="email"
                type="email"
                className="form-control"
                placeholder="e.g. alex@company.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="user-message">Project Description &amp; Details</label>
              <textarea
                id="user-message"
                name="message"
                className="form-control"
                placeholder="Briefly describe what you would like to build..."
                required
              />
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
                onClick={handleWhatsAppSend}
              >
                <MessageCircle size={16} />
                <span>Send on WhatsApp</span>
              </button>
            </div>

            {contactStatus === 'ok' && (
              <div className="form-status-msg status-ok">
                <CheckCircle2 size={16} />
                <span>Message dispatched successfully. Thank you for reaching out.</span>
              </div>
            )}
            {contactStatus === 'err' && (
              <div className="form-status-msg status-err">
                <X size={16} />
                <span>Could not send form directly. Please use WhatsApp or email directly.</span>
              </div>
            )}
          </form>

          {/* Direct Contact Info Cards */}
          <div className="contact-info-cards">
            <div className="card info-card">
              <div className="info-card-left">
                <div className="info-icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="info-label">Direct Email</div>
                  <div className="info-value">luqmandevelper@gmail.com</div>
                </div>
              </div>
              <button
                type="button"
                className="info-copy-btn"
                onClick={() => copyToClipboard('luqmandevelper@gmail.com', 'Email address')}
                title="Copy Email"
              >
                <Copy size={14} />
                <span>Copy</span>
              </button>
            </div>

            <div className="card info-card">
              <div className="info-card-left">
                <div className="info-icon" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="info-label">Phone &amp; WhatsApp</div>
                  <div className="info-value">+92 345 0541641</div>
                </div>
              </div>
              <button
                type="button"
                className="info-copy-btn"
                onClick={() => copyToClipboard('+923450541641', 'WhatsApp number')}
                title="Copy WhatsApp"
              >
                <Copy size={14} />
                <span>Copy</span>
              </button>
            </div>

            <div className="card info-card">
              <div className="info-card-left">
                <div className="info-icon" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="info-label">Location</div>
                  <div className="info-value">Dera Ismail Khan &amp; Karachi, Pakistan</div>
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
                    rel={isExternal ? 'me noopener noreferrer' : undefined}
                    className="social-btn"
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
