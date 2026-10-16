import React from 'react'
import {
  Send,
  MessageCircle,
  CheckCircle2,
  X,
  Mail,
  Phone,
  Compass,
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
            Have a Project in Mind? <span className="gradient-text">Let's Build It</span>
          </h2>
          <p className="section-desc">
            Whether you need a full-stack MERN application, custom REST API, offline desktop software,
            or UI consultation, send me a message and I'll respond within 24 hours.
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
                <MessageCircle size={16} color="var(--palette-primary)" />
                <span>Send on WhatsApp</span>
              </button>
            </div>

            {contactStatus === 'ok' && (
              <div className="form-status-msg status-ok">
                <CheckCircle2 size={16} />
                <span>Message dispatched successfully! Thank you for reaching out.</span>
              </div>
            )}
            {contactStatus === 'err' && (
              <div className="form-status-msg status-err">
                <X size={16} />
                <span>Could not send form directly. Please use WhatsApp or email directly!</span>
              </div>
            )}
          </form>

          {/* Direct Connect Info Cards */}
          <div className="contact-info-cards">
            <div className="card info-card">
              <div className="info-card-left">
                <div className="info-icon">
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
                <div
                  className="info-icon"
                  style={{ color: 'var(--palette-primary)', background: 'rgba(143,162,138,0.15)' }}
                >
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
                <div
                  className="info-icon"
                  style={{ color: 'var(--palette-gold)', background: 'rgba(200,169,107,0.15)' }}
                >
                  <Compass size={20} />
                </div>
                <div>
                  <div className="info-label">Current Location</div>
                  <div className="info-value">Karachi, Sindh, Pakistan</div>
                </div>
              </div>
              <span className="skill-item-level" style={{ fontSize: '12px' }}>
                Open to Remote
              </span>
            </div>

            {/* Social Channels */}
            <div className="social-links-grid">
              {SOCIAL_LINKS.map((soc) => {
                const Icon = soc.icon
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    title={soc.label}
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
