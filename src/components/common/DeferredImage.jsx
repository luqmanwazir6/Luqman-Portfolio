import { useEffect, useRef, useState } from 'react'

// Keep the browser's long native lazy-load margin from fetching an entire archive at once.
export default function DeferredImage({ src, srcSet, alt, ...props }) {
  const image = useRef(null)
  const [near, set] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          set(true)
          observer.disconnect()
        }
      },
      { rootMargin: '240px' },
    )
    observer.observe(image.current)
    return () => observer.disconnect()
  }, [])
  return (
    <img
      {...props}
      ref={image}
      srcSet={near ? srcSet : undefined}
      alt={near ? alt : ''}
      src={near ? src : undefined}
      decoding="async"
    />
  )
}
