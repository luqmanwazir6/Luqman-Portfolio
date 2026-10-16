import React from 'react'
import { Check } from 'lucide-react'

export default function Toast({ message }) {
  if (!message) return null

  return (
    <aside className="toast-notice" role="status" aria-live="polite">
      <Check size={16} color="var(--palette-primary)" />
      <span>{message}</span>
    </aside>
  )
}
