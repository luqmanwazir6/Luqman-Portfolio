import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Boundary } from '../common/UI'
const Scene = lazy(() => import('./Scene'))
let supported
function available() {
  if (supported === undefined) {
    let gl
    try {
      gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    } catch {
      return false
    }
    supported = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  return supported
}
export default function Viewport({ fallback, onAvailability, reserveSpace, ...props }) {
  const ref = useRef(null)
  const [visible, show] = useState(false)
  const [lost, setLost] = useState(false)
  useEffect(() => {
    const el = ref.current
    const query = matchMedia('(min-width: 800px) and (prefers-reduced-motion: no-preference)')
    let near = false
    const decide = () => {
      const allowed = query.matches && !navigator.connection?.saveData && !(navigator.deviceMemory < 4)
      if (near || !allowed) onAvailability?.(allowed && available())
      show(near && allowed && available())
    }
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting
        decide()
      },
      { rootMargin: '90px' },
    )
    io.observe(el)
    query.addEventListener('change', decide)
    return () => {
      io.disconnect()
      query.removeEventListener('change', decide)
    }
  }, [onAvailability])
  return (
    <div className={'viewport ' + props.type} ref={ref}>
      {visible ? (
        <Boundary fallback={fallback}>
          <Suspense fallback={fallback}>
            {lost && fallback}
            <Scene {...props} lost={lost} setLost={setLost} />
          </Suspense>
        </Boundary>
      ) : reserveSpace ? null : (
        fallback
      )}
    </div>
  )
}
