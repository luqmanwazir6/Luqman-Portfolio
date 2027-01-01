import { Canvas, useThree, useFrame, useLoader } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, Suspense } from 'react'
import {
  CanvasTexture,
  TextureLoader,
  SRGBColorSpace,
  Vector3,
  MathUtils,
  BufferGeometry,
  LineDashedMaterial,
  Line,
} from 'three'
import { RoundedBox } from '@react-three/drei/core/RoundedBox'
import { layers } from '../../data/layers'
import { gsap } from '../../motion'

function Screen({ src }) {
  const texture = useLoader(TextureLoader, src)
  const ref = useRef(null)
  const invalidate = useThree((s) => s.invalidate)
  useLayoutEffect(() => {
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 4
    const tween = gsap.from(ref.current.material.color, {
      r: 0.28,
      g: 0.28,
      b: 0.28,
      duration: 0.42,
      onUpdate: invalidate,
    })
    return () => {
      tween.kill()
      texture.dispose()
      useLoader.clear(TextureLoader, src)
    }
  }, [texture, src, invalidate])
  return (
    <mesh position={[0, 0, 0.116]} ref={ref}>
      <planeGeometry args={[6, 3.35]} />
      <meshBasicMaterial toneMapped={false} map={texture} />
    </mesh>
  )
}

function Device({ src, view }) {
  const body = useRef(null)
  const { camera, invalidate, size } = useThree()
  const state = useRef({ x: 0, y: 0 })
  useLayoutEffect(() => {
    view.current.draw = invalidate
    const current = view.current
    return () => {
      delete current.draw
    }
  }, [view, invalidate])
  useFrame((_, delta) => {
    const progress = view.current.progress - 0.5
    const target = progress * 2.1
    const dt = Math.min(delta, 0.05)
    camera.position.x = MathUtils.damp(camera.position.x, target, 6, dt)
    camera.position.z = Math.max(7.45, (9.85 * size.height) / size.width) + Math.abs(progress) * 0.85
    camera.lookAt(0, 0, 0)
    const r = body.current.rotation
    const rx = state.current.y - 0.055,
      ry = state.current.x - 0.14 + progress * 0.34
    r.y = MathUtils.damp(r.y, ry, 7, dt)
    r.x = MathUtils.damp(r.x, rx, 7, dt)
    if (Math.abs(r.y - ry) + Math.abs(r.x - rx) + Math.abs(target - camera.position.x) > 0.001)
      invalidate()
  })
  return (
    <group
      ref={body}
      position={[0, 0.42, 0]}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse') {
          state.current = { x: e.pointer.x * 0.36, y: -e.pointer.y * 0.23 }
          invalidate()
        }
      }}
      onPointerOut={() => {
        state.current = { x: 0, y: 0 }
        invalidate()
      }}
    >
      <RoundedBox args={[6.28, 3.65, 0.18]} radius={0.085} smoothness={3}>
        <meshStandardMaterial color="#aeb0b2" metalness={0.7} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[6.24, 3.61, 0.045]} radius={0.021} position={[0, 0, 0.088]}>
        <meshStandardMaterial color="#171718" roughness={0.4} />
      </RoundedBox>
      <Suspense fallback={null}>
        <Screen src={src} />
      </Suspense>
      <mesh position={[0, 1.743, 0.119]}>
        <circleGeometry args={[0.026, 16]} />
        <meshStandardMaterial color="#565860" />
      </mesh>
      <RoundedBox args={[0.68, 1.25, 0.38]} position={[0, -2, -0.16]} radius={0.065}>
        <meshStandardMaterial color="#77797c" metalness={0.56} />
      </RoundedBox>
      <RoundedBox args={[2.15, 0.115, 1.28]} position={[0, -2.58, -0.015]} radius={0.052}>
        <meshStandardMaterial color="#b6b9b9" metalness={0.6} />
      </RoundedBox>
    </group>
  )
}

// An enamel dial on a bevelled rim follows the camera independently of the face.
function Dial({ view }) {
  const dial = useRef(null)
  const { invalidate, camera, size } = useThree()
  useLayoutEffect(() => {
    const current = view.current
    current.draw = invalidate
    camera.position.set(0, 0, 10)
    camera.zoom = size.width / 2.07
    camera.updateProjectionMatrix()
    invalidate()
    return () => {
      delete current.draw
    }
  }, [view, invalidate, camera, size])
  useFrame((_, dt) => {
    const { x, y } = view.current
    const r = dial.current.rotation
    r.x = MathUtils.damp(r.x, y * 0.3, 6, Math.min(dt, 0.05))
    r.y = MathUtils.damp(r.y, x * 0.3, 6, Math.min(dt, 0.05))
    if (Math.abs(r.x - y * 0.3) + Math.abs(r.y - x * 0.3) > 0.001) invalidate()
  })
  return (
    <group ref={dial}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.996, 1, 0.065, 128]} />
        <meshStandardMaterial color="#b53d20" roughness={0.48} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <circleGeometry args={[0.992, 128]} />
        <meshBasicMaterial color="#ff4b23" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.032]}>
        <torusGeometry args={[0.994, 0.008, 8, 128]} />
        <meshStandardMaterial color="#ec542c" roughness={0.28} metalness={0.32} />
      </mesh>
    </group>
  )
}

// Label textures keep raycast targets and text on the same plane.
function Label({ text, active, position, width }) {
  const texture = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 384
    c.height = 100
    const ctx = c.getContext('2d')
    ctx.fillStyle = active ? '#101010' : '#fafaf8'
    ctx.font = 'bold 50px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(text, 192, 67, 360)
    const t = new CanvasTexture(c)
    t.colorSpace = SRGBColorSpace
    return t
  }, [text, active])
  useEffect(() => () => texture.dispose(), [texture])
  return (
    <sprite position={position} scale={[width, width * 0.26, 1]}>
      <spriteMaterial depthTest={false} depthWrite={false} map={texture} toneMapped={false} />
    </sprite>
  )
}

const rows = layers.map(([title, group], i) => ({
  title,
  y: 3.35 - i * 1.68,
  z: (i - 2) * 0.6,
  nodes: Object.keys(group).map((name, j, arr) => ({ name, x: (j - (arr.length - 1) / 2) * 1.98 })),
}))
function Routes({ selected }) {
  const invalidate = useThree((s) => s.invalidate)
  const line = useMemo(() => {
    const points = rows.map(
      ({ y, z, nodes }) => new Vector3(nodes.find((n) => n.name === selected)?.x ?? 0, y, z - 0.06),
    )
    const item = new Line(
      new BufferGeometry().setFromPoints(points),
      new LineDashedMaterial({ color: '#ff653d', dashSize: 0.15, gapSize: 0.09 }),
    )
    return item.computeLineDistances()
  }, [selected])
  useEffect(() => {
    const tween = gsap.from(line.scale, {
      y: 0,
      duration: 0.65,
      ease: 'power3.out',
      onUpdate: invalidate,
    })
    return () => {
      tween.kill()
      line.material.dispose()
      line.geometry.dispose()
    }
  }, [line, invalidate])
  return <primitive object={line} />
}
function Architecture({ selected, select, zoom }) {
  const group = useRef(null)
  const { camera, size, invalidate } = useThree()
  const active = rows.find((r) => r.nodes.some((n) => n.name === selected))
  const x = active.nodes.find((n) => n.name === selected).x
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(group.current.position, {
        x: -x * (zoom - 0.92) * 0.8,
        y: -active.y * (zoom - 0.91),
        duration: 0.5,
        onUpdate: invalidate,
      })
      gsap.to(camera, {
        zoom: Math.min(size.width / 13.3, size.height / 10.5) * zoom,
        duration: 0.48,
        onUpdate: () => {
          camera.updateProjectionMatrix()
          invalidate()
        },
      })
    })
    return () => ctx.getTweens().forEach((t) => t.kill())
  }, [active, x, camera, size, zoom, invalidate])
  return (
    <group ref={group} rotation={[0.16, -0.12, 0]}>
      <Routes selected={selected} />
      {rows.map(({ title, y, z, nodes }) => (
        <group key={title} position={[0, y, z]}>
          <RoundedBox
            args={[nodes.length * 1.98 + 0.25, 0.11, 1.95]}
            position={[0, -0.41, 0]}
            radius={0.05}
          >
            <meshStandardMaterial
              color={active.title === title ? '#a44c34' : '#4b4d4e'}
              roughness={0.5}
              metalness={0.38}
            />
          </RoundedBox>
          <Label text={title.toUpperCase()} position={[0, 0.64, 0]} width={1.62} />
          {nodes.map(({ name, x }) => (
            <group
              key={name}
              position={[x, 0, name === selected ? 0.36 : 0]}
              onClick={(e) => {
                e.stopPropagation()
                select(name)
              }}
            >
              <RoundedBox args={[1.87, 0.72, 0.9]} radius={0.07} smoothness={2}>
                <meshStandardMaterial
                  color={selected === name ? '#ff572b' : '#323438'}
                  roughness={0.65}
                />
              </RoundedBox>
              <Label text={name} position={[0, 0, 0.51]} width={1.8} active={name === selected} />
            </group>
          ))}
        </group>
      ))}
    </group>
  )
}
function Recovery({ setLost }) {
  const { gl, invalidate } = useThree()
  // Avoid compiling or drawing with a context lost between scheduled frames.
  useFrame(({ gl, scene, camera }) => {
    if (!gl.getContext().isContextLost()) gl.render(scene, camera)
  }, 1)
  useLayoutEffect(() => {
    const el = gl.domElement
    if (gl.getContext().isContextLost()) setLost(true)
    const lose = (e) => {
      e.preventDefault()
      setLost(true)
    }
    const recover = () => {
      setLost(false)
      invalidate()
    }
    el.addEventListener('webglcontextlost', lose)
    el.addEventListener('webglcontextrestored', recover)
    return () => {
      el.removeEventListener('webglcontextlost', lose)
      el.removeEventListener('webglcontextrestored', recover)
      setLost(false)
    }
  }, [gl, invalidate, setLost])
  return null
}
export default function Scene({ type, lost, setLost, ...props }) {
  const map = type === 'map'
  const dial = type === 'dial'
  return (
    <Canvas
      aria-hidden="true"
      style={lost ? { position: 'absolute', inset: 0, visibility: 'hidden' } : undefined}
      frameloop="demand"
      dpr={[1, navigator.hardwareConcurrency <= 4 ? 1 : 1.65]}
      orthographic={map || dial}
      camera={map || dial ? { position: [0, 0, 16], zoom: 45 } : { position: [0, 1, 8], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
    >
      <Recovery setLost={setLost} />
      <hemisphereLight intensity={1.55} groundColor="#7f8287" />
      <directionalLight position={[4, 6, 4]} intensity={2.4} />
      <directionalLight position={[-6, 1, -2]} intensity={1.7} />
      {dial ? <Dial {...props} /> : map ? <Architecture {...props} /> : <Device {...props} />}
    </Canvas>
  )
}
