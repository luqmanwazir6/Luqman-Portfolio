import React from 'react'

export default function AmbientBackground() {
  return (
    <div className="bg-ambient" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-ambient-blob blob-1" />
      <div className="bg-ambient-blob blob-2" />
      <div className="bg-ambient-blob blob-3" />
    </div>
  )
}
