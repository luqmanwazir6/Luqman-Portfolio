import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import {
  CanvasTexture,
  Shape,
  CubicBezierCurve3,
  SRGBColorSpace,
  Vector3,
  MathUtils,
  BufferGeometry,
  LineBasicMaterial,
  Line,
} from 'three'
import { RoundedBox } from '@react-three/drei/core/RoundedBox'
import { layers } from '../../data/layers'
import { gsap } from '../../motion'
import Device from './Device'

function letter(vertices) {
  const shape = new Shape()
  vertices.forEach(([x, y], i) => shape[i ? 'lineTo' : 'moveTo'](x - 38, y - 20))
  shape.closePath()
  return shape
}
const initials = [
  letter([
    [0, 0],
    [0, 39],
    [9, 39],
    [20, 23],
    [31, 39],
    [40, 39],
    [40, 0],
    [31, 0],
    [31, 24],
    [20, 8],
    [9, 24],
    [9, 0],
  ]),
  letter([
    [45, 0],
    [45, 39],
    [54, 39],
    [54, 9],
    [65, 9],
    [65, 0],
  ]),
]
const bevel = { depth: 6, bevelSize: 0.7, bevelThickness: 0.7, bevelSegments: 2 }
function Initials() {
  return (
    <group position={[-0.694, 0.295, 0.11]} rotation={[0.12, -0.18, 0.04]} scale={0.00365}>
      <mesh>
        <extrudeGeometry args={[initials, bevel]} />
        <meshStandardMaterial attach="material-0" color="#252526" roughness={0.73} metalness={0.2} />
        <meshStandardMaterial attach="material-1" color="#888680" roughness={0.35} metalness={0.64} />
      </mesh>
      <mesh position={[34, -15, 4]}>
        <boxGeometry args={[8, 9, 8]} />
        <meshStandardMaterial color="#ffad42" metalness={0.28} />
      </mesh>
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
      <Initials />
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
    ctx.font = 'bold 54px Arial'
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
const nodesByName = new Map(
  rows.flatMap(({ nodes, y, z }) => nodes.map(({ name, x }) => [name, new Vector3(x, y, z + 0.16)])),
)
function Routes({ selected, linked }) {
  const invalidate = useThree((s) => s.invalidate)
  const paths = useMemo(() => {
    const a = nodesByName.get(selected)
    return linked.map((name) => {
      const b = nodesByName.get(name)
      const curve = new CubicBezierCurve3(
        a,
        new Vector3(a.x, (a.y + b.y) / 2, a.z),
        new Vector3(b.x, (a.y + b.y) / 2, b.z),
        b,
      )
      const geometry = new BufferGeometry().setFromPoints(curve.getPoints(48))
      geometry.setDrawRange(0, 0)
      return new Line(geometry, new LineBasicMaterial({ color: '#ff8254', toneMapped: false }))
    })
  }, [selected, linked])
  useLayoutEffect(() => {
    if (!paths.length) return
    const progress = { value: 0 }
    const tween = gsap.to(progress, {
      value: 49,
      duration: 0.78,
      ease: 'power2.out',
      onUpdate: () => {
        paths.forEach((line) => line.geometry.setDrawRange(0, Math.ceil(progress.value)))
        invalidate()
      },
    })
    return () => {
      tween.kill()
      paths.forEach((p) => {
        p.geometry.dispose()
        p.material.dispose()
      })
    }
  }, [paths, invalidate])
  return paths.map((line, i) => <primitive object={line} key={linked[i]} />)
}
function Architecture({ selected, linked, select, zoom }) {
  const { camera, size, invalidate } = useThree()
  const active = rows.find((r) => r.nodes.some((n) => n.name === selected))
  const x = active.nodes.find((n) => n.name === selected).x
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(camera.position, {
        x: x * (Math.max(1, zoom) - 0.95) * 0.8,
        y: active.y * (Math.max(1, zoom) - 0.93),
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
    <group rotation={[0.16, -0.12, 0]}>
      <Routes selected={selected} linked={linked} />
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
                  color={selected === name ? '#ff673c' : linked.includes(name) ? '#7d432f' : '#323438'}
                  roughness={0.65}
                />
              </RoundedBox>
              <Label text={name} position={[0, 0, 0.51]} width={1.84} active={name === selected} />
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
