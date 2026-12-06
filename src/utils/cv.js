import { CV_PDF_BASE64 } from '../data/cvPdfData.js'

export const CV_FILENAME = 'Muhammad-Luqman-CV.pdf'

let cachedBytes = null
let cachedBlobUrl = null

/**
 * Decodes the genuine CV PDF binary once and returns a typed byte array.
 */
export function getCvPdfBytes() {
  if (cachedBytes) return cachedBytes
  const bin = atob(CV_PDF_BASE64)
  const arr = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i += 1) {
    arr[i] = bin.charCodeAt(i)
  }
  cachedBytes = arr
  return cachedBytes
}

/**
 * Returns a persistent same-origin blob: URL wrapping the genuine CV PDF.
 * Avoids `.pdf` URL path interception while opening natively in browser PDF viewers
 * and honoring `download="Muhammad-Luqman-CV.pdf"` across browsers.
 */
export function getCvPdfUrl() {
  if (typeof window === 'undefined') return '/cv.pdf'
  if (cachedBlobUrl) return cachedBlobUrl
  const bytes = getCvPdfBytes()
  const blob = new Blob([bytes], { type: 'application/pdf' })
  cachedBlobUrl = URL.createObjectURL(blob)
  return cachedBlobUrl
}
