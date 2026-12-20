import React from 'react'

export function GithubIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

export function LinkedinIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function InstagramIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function XTwitterIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function FacebookIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export function ThreadsIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.16 11.12c-.12-.06-.25-.12-.38-.17-.22-2.78-1.74-4.37-4.4-4.39h-.04c-1.59 0-2.92.68-3.74 1.91l1.48 1.02c.61-.93 1.56-1.13 2.26-1.13h.03c.88.01 1.54.26 1.97.76.31.36.52.86.63 1.5-.79-.13-1.64-.17-2.55-.12-2.57.15-4.22 1.65-4.11 3.74.06 1.06.58 1.97 1.48 2.57.76.5 1.74.75 2.76.7 1.35-.08 2.41-.59 3.15-1.53.56-.71.91-1.62 1.07-2.77.64.39 1.12.9 1.38 1.51.45 1.04.47 2.74-.92 4.13-1.22 1.22-2.69 1.75-4.91 1.77-2.46-.02-4.33-.81-5.54-2.34-1.14-1.43-1.73-3.51-1.75-6.17.02-2.66.61-4.74 1.75-6.17 1.21-1.53 3.08-2.32 5.54-2.34 2.48.02 4.38.82 5.65 2.37.62.76 1.09 1.72 1.4 2.84l1.73-.46c-.37-1.38-.95-2.56-1.74-3.53C16.18 2.98 13.84 2.02 11.15 2h-.02C8.1 2.02 5.79 3.01 4.24 4.95 2.87 6.67 2.16 9.1 2.14 12.16v.01c.02 3.06.73 5.49 2.1 7.21 1.55 1.94 3.86 2.93 6.89 2.95h.02c2.69-.02 4.59-.73 6.16-2.3 2.04-2.04 1.98-4.6 1.31-6.16-.47-1.08-1.35-1.97-2.46-2.75zm-4.95 4.95c-1.12.06-2.29-.44-2.35-1.51-.04-.79.57-1.67 2.38-1.78.21-.01.41-.02.61-.02.66 0 1.28.06 1.84.19-.21 2.61-1.44 3.06-2.48 3.12z" />
    </svg>
  )
}

export function YoutubeIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  )
}

export function TiktokIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  )
}

export function SnapchatIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2.5c-2.9 0-4.9 2.05-4.9 5.05v1.65c-.55-.15-1.1-.05-1.35.3-.35.48-.05 1.15.65 1.4.4.14.6.32.55.6-.1.7-.9 1.95-2.65 2.6-.5.18-.7.68-.48 1.08.2.36.7.56 1.58.78.38.1.54.3.62.72.07.36.33.66.75.66.44 0 .92-.16 1.5-.16.82 0 1.44.4 2.08.9.55.43 1.08.85 1.65.85s1.1-.42 1.65-.85c.64-.5 1.26-.9 2.08-.9.58 0 1.06.16 1.5.16.42 0 .68-.3.75-.66.08-.42.24-.62.62-.72.88-.22 1.38-.42 1.58-.78.22-.4.02-.9-.48-1.08-1.75-.65-2.55-1.9-2.65-2.6-.05-.28.15-.46.55-.6.7-.25 1-.92.65-1.4-.25-.35-.8-.45-1.35-.3V7.55c0-3-2-5.05-4.9-5.05z" />
    </svg>
  )
}

// ================= REAL BRAND TECH ICONS (MERN & ECOSYSTEM) =================
export function ReactIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" fill="none" className={className}>
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  )
}

export function NextjsIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 180 180" fill="none" className={className}>
      <circle cx="90" cy="90" r="88" fill="#050505" stroke="rgba(255,255,255,0.25)" strokeWidth="4" />
      <path
        d="M149.5 157.5L69.1 54H54v72h12.1V69.4L140 164.8c3.3-2.2 6.5-4.6 9.5-7.3z"
        fill="url(#nextGrad1)"
      />
      <rect x="115" y="54" width="12" height="72" fill="url(#nextGrad2)" />
      <defs>
        <linearGradient id="nextGrad1" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nextGrad2" x1="121" y1="54" x2="120.8" y2="106.9" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function TypeScriptIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <rect width="128" height="128" rx="20" fill="#3178C6" />
      <path
        d="M72 60.1V49H34v11.1h12.6v57.9h12.8V60.1H72zm14.2 38.4c3.9 5.6 9.4 9.1 17 9.1 6.8 0 11.5-3.4 11.5-8.8 0-5.8-4.4-7.9-12.9-11.5-12.3-5.3-17.8-11-17.8-21.7 0-12 9.4-20.7 24.3-20.7 10.4 0 18.3 3.9 23.3 11.2l-8.7 7c-3.2-4.6-7.8-7.1-14.4-7.1-6.1 0-10.1 3.5-10.1 8.1 0 5.3 3.8 7.2 12.6 11 12.8 5.5 18.2 11.2 18.2 22.3 0 13.1-10 21.7-25.8 21.7-12.8 0-21.8-5.3-26.7-13.6l9.5-7z"
        fill="#ffffff"
      />
    </svg>
  )
}

export function JavaScriptIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <rect width="128" height="128" rx="20" fill="#F7DF1E" />
      <path
        d="M74.9 98.4c2.2 3.7 5.2 6.1 9.7 6.1 4.9 0 8-2.4 8-5.8 0-4-3.2-5.5-8.6-7.8l-3-1.3c-8.5-3.6-14.1-8.2-14.1-18.3 0-9.1 7-16 17.7-16 7.7 0 13.3 2.7 17.2 9.4l-7.5 4.8c-2-3.6-4.2-5.1-8.7-5.1-4.1 0-7 2.6-7 5.6 0 3.7 2.7 5.3 7.4 7.3l3 1.3c10.1 4.3 15.5 8.8 15.5 19 0 10.8-8.5 16.7-19.8 16.7-11 0-18-5.2-21.8-12.8l9.1-5.1zm-38.9 1.1c1.7 2.9 3.9 5.4 8.1 5.4 4.3 0 7.1-2.1 7.1-10.4V46h11.2v48.7c0 14.2-8.3 20.4-20.1 20.4-9.2 0-14.8-4.6-17.8-11.1l11.5-4.5z"
        fill="#000000"
      />
    </svg>
  )
}

export function NodejsIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <path d="M64 8.4l48.6 28.1v56.2L64 120.7 15.4 92.6V36.5L64 8.4z" fill="#339933" />
      <path d="M64 8.4L15.4 36.5l48.6 28.1 48.6-28.1L64 8.4z" fill="#66CC33" />
      <path d="M64 64.5L15.4 36.5v56.2L64 120.7V64.5z" fill="#539E43" />
      <path d="M64 64.5v56.2l48.6-28.1V36.5L64 64.5z" fill="#339933" />
    </svg>
  )
}

export function ExpressIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <circle cx="64" cy="64" r="58" fill="rgba(255,255,255,0.06)" stroke="currentColor" strokeWidth="3" opacity="0.45" />
      <text
        x="64"
        y="80"
        textAnchor="middle"
        fill="currentColor"
        fontSize="54"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-3"
      >
        ex
      </text>
    </svg>
  )
}

export function MongoIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <path
        d="M64 12c-2.3 8.2-13.6 27.5-22.3 47.7-10.4 24.3-7.5 45.4 6.8 57.9 3.9 3.4 9.1 5.9 15.5 7.4V12z"
        fill="#47A248"
      />
      <path
        d="M64 12c2.3 8.2 13.6 27.5 22.3 47.7 10.4 24.3 7.5 45.4-6.8 57.9-3.9 3.4-9.1 5.9-15.5 7.4V12z"
        fill="#5BBF5C"
      />
      <path
        d="M64 125c-.2-.5-.5-1.1-.7-1.7-1.1-2.9-1.3-6.1-.6-9.1.7-3.1 2.3-5.9 4.6-8.1.4.6.7 1.2.9 1.8 1.1 2.9 1.3 6.1.6 9.1-.8 3.1-2.4 5.9-4.8 8z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

export function PostgresIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <path
        d="M64 14C36.4 14 14 36.4 14 64c0 19.3 11 36.1 27.2 44.5 1.5-6.5 2.8-13.8 3.8-21.7-7-1.8-12-8.2-12-15.8 0-9 7.3-16.3 16.3-16.3 4.2 0 8.1 1.6 11 4.2 4.4-4.8 10.7-7.9 17.7-7.9 5.2 0 10 1.7 13.9 4.6 2.6-3 6.4-4.9 10.8-4.9 7.9 0 14.3 6.4 14.3 14.3 0 7.1-5.1 13-11.9 14.1 1.2 8.4 2.7 16.2 4.4 23.1C103 99.8 114 83.2 114 64c0-27.6-22.4-50-50-50z"
        fill="#336791"
      />
      <circle cx="53" cy="59" r="4.5" fill="#ffffff" />
      <circle cx="75" cy="59" r="4.5" fill="#ffffff" />
      <path d="M48 82c5-3 10-4 16-4s11 1 16 4" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function TailwindIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <path
        d="M32 48c4-8 10-12 18-12 12 0 15 9 22 10 7 1 12-4 16-10-4 8-10 12-18 12-12 0-15-9-22-10-7-1-12 4-16 10zm-16 32c4-8 10-12 18-12 12 0 15 9 22 10 7 1 12-4 16-10-4 8-10 12-18 12-12 0-15-9-22-10-7-1-12 4-16 10z"
        fill="#38BDF8"
      />
    </svg>
  )
}

export function ReduxIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <g fill="#764ABC">
        <path d="M64 20c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm-30.8 17.8c-4.4 0-8 3.6-8 8 0 4.4 3.6 8 8 8s8-3.6 8-8c0-4.4-3.6-8-8-8zm61.6 0c-4.4 0-8 3.6-8 8 0 4.4 3.6 8 8 8s8-3.6 8-8c0-4.4-3.6-8-8-8zm-46.2 46.2c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm30.8 0c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" />
        <ellipse cx="64" cy="64" rx="34" ry="16" fill="none" stroke="#764ABC" strokeWidth="4" transform="rotate(-30 64 64)" />
        <ellipse cx="64" cy="64" rx="34" ry="16" fill="none" stroke="#764ABC" strokeWidth="4" transform="rotate(30 64 64)" />
        <ellipse cx="64" cy="64" rx="34" ry="16" fill="none" stroke="#764ABC" strokeWidth="4" transform="rotate(90 64 64)" />
      </g>
    </svg>
  )
}

export function GitIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <path
        d="M123.6 57.5L70.5 4.4c-3.2-3.2-8.4-3.2-11.6 0L47.3 16c4.3 2.6 7.4 7 8.3 12.2 4.8 1.9 8.2 6.5 8.3 11.9 0 1.2-.2 2.3-.5 3.4l16.1 16.1c1.1-.3 2.2-.5 3.4-.5 7.1 0 12.8 5.7 12.8 12.8s-5.7 12.8-12.8 12.8-12.8-5.7-12.8-12.8c0-1.2.2-2.3.5-3.4L55 52.4c-1.1.3-2.2.5-3.4.5-4.5 0-8.5-2.4-10.8-6l-20 20c-3.2 3.2-3.2 8.4 0 11.6l53.1 53.1c3.2 3.2 8.4 3.2 11.6 0l53.1-53.1c3.2-3.2 3.2-8.4 0-11.6z"
        fill="#F05032"
      />
      <circle cx="51.6" cy="38.7" r="7.7" fill="#ffffff" />
      <circle cx="83.1" cy="71.9" r="7.7" fill="#ffffff" />
      <path d="M51.6 44v34.4" stroke="#ffffff" strokeWidth="5.5" />
      <circle cx="51.6" cy="85.4" r="7.7" fill="#ffffff" />
    </svg>
  )
}

export function DockerIcon({ size = 42, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
      <path
        d="M120.5 56.4c-1.6-.9-10.5-5.3-21.7-2.3-1.6-4.9-5-9.2-9.6-12.2l-2.4 2.1c4.5 3.8 6.9 8.5 7.3 14.1-1.3.8-3.4 1.8-6.1 2.3H5.9c-2.4 8.7-.3 23.9 9.8 33.3 11.4 10.6 28.5 13.5 52.8 13.5 38.6 0 54.4-16.7 57.3-36.2 3.8-2 6.6-5.8 7.2-9.9l-12.5-4.7z"
        fill="#2496ED"
      />
      <g fill="#2496ED">
        <rect x="18" y="47" width="10" height="9" rx="1.5" />
        <rect x="31" y="47" width="10" height="9" rx="1.5" />
        <rect x="44" y="47" width="10" height="9" rx="1.5" />
        <rect x="57" y="47" width="10" height="9" rx="1.5" />
        <rect x="70" y="47" width="10" height="9" rx="1.5" />
        <rect x="31" y="35" width="10" height="9" rx="1.5" />
        <rect x="44" y="35" width="10" height="9" rx="1.5" />
        <rect x="57" y="35" width="10" height="9" rx="1.5" />
        <rect x="44" y="23" width="10" height="9" rx="1.5" />
      </g>
    </svg>
  )
}
