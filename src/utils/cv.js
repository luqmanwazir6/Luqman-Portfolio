export const CV_FILENAME = 'Muhammad-Luqman-CV.pdf'

/**
 * Resolves the canonical URL to public/cv.pdf regardless of relative base config (`./`).
 */
export function getCvPdfUrl() {
  const rawBase = import.meta.env.BASE_URL || '/'
  if (typeof window === 'undefined') {
    if (rawBase === './' || rawBase === '.') return '/cv.pdf'
    return `${rawBase.replace(/\/?$/, '/')}cv.pdf`
  }

  const originRoot = `${window.location.origin}/`
  const resolvedBase =
    rawBase === './' || rawBase === '.'
      ? originRoot
      : new URL(rawBase.replace(/\/?$/, '/'), originRoot).href

  return new URL('cv.pdf', resolvedBase).href
}

/**
 * Opens Muhammad Luqman's actual CV PDF in a dedicated browser tab cleanly.
 */
export function openCvInNewTab() {
  const url = getCvPdfUrl()
  window.open(url, '_blank', 'noopener,noreferrer')
}

/**
 * Downloads the genuine CV PDF binary as Muhammad-Luqman-CV.pdf.
 * Verifies HTTP status and `%PDF` signature so an HTML fallback or empty response is never saved.
 */
export async function downloadCvPdf(onToast) {
  const url = getCvPdfUrl()
  try {
    const response = await fetch(url, { cache: 'no-store' })
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const buffer = await response.arrayBuffer()
    if (!buffer.byteLength) {
      throw new Error('Empty CV file')
    }

    const header = new TextDecoder().decode(buffer.slice(0, 5))
    if (!header.startsWith('%PDF')) {
      throw new Error('Received non-PDF response')
    }

    const pdfBlob = new Blob([buffer], { type: 'application/pdf' })
    const blobUrl = URL.createObjectURL(pdfBlob)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = CV_FILENAME
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000)

    onToast?.(`Downloading ${CV_FILENAME}...`)
  } catch {
    onToast?.('Unable to download automatically — opening CV PDF instead.')
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}
