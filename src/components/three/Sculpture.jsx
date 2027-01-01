import { ContactShadows } from '@react-three/drei/core/ContactShadows'
import { useMemo, useRef, useLayoutEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Shape, MathUtils, DataTexture, RepeatWrapping } from 'three'
import { pieces } from '../../data/assembly'
import { Studio } from './Device'

const surfaces = {
  graphite: { color: '#242523', metalness: 0.46, roughness: 0.48 },
  ceramic: { color: '#fff7e6', metalness: 0.08, roughness: 0.35 },
  aluminium: { color: '#c4c5c6', metalness: 0.9, roughness: 0.46 },
}
const shapes = pieces.map(({ outline }) => {
  const shape = new Shape()
  outline.forEach(([x, y], i) => shape[i ? 'lineTo' : 'moveTo']((x - 34.5) / 10, (21 - y) / 10))
  shape.closePath()
  return shape
})
const bevel = {
  depth: 0.73,
  bevelEnabled: true,
  bevelSegments: 3,
  bevelThickness: 0.035,
  bevelSize: 0.014,
  curveSegments: 1,
}
function brushedMetal() {
  const pixels = new Uint8Array(16 * 256 * 4)
  for (let i = 0; i < 16 * 256; i++) {
    const value = 180 + Math.floor(14 * Math.sin(139 * Math.floor(i / 16)) + 8 * Math.cos(i * 53))
    pixels.set([value, value, value, 255], i * 4)
  }
  const t = new DataTexture(pixels, 16, 256)
  t.wrapT = t.wrapS = RepeatWrapping
  t.repeat.set(0.13, 0.42)
  t.needsUpdate = true
  return t
}
export default function Sculpture({ view, selected, select, override }) {
  const { camera, size, invalidate } = useThree()
  const body = useRef(null),
    split = useRef(view.current.split)
  const metal = useMemo(brushedMetal, [])
  useLayoutEffect(() => () => metal.dispose(), [metal])
  useLayoutEffect(() => {
    const v = view.current
    v.draw = invalidate
    invalidate()
    return () => {
      delete v.draw
    }
  }, [view, invalidate, override, selected])
  useFrame((_, delta) => {
    const dt = Math.min(0.06, delta)
    const v = view.current
    const goal = override ?? v.split
    const s = (split.current = MathUtils.damp(split.current, goal, 7, dt))
    let moving = Math.abs(s - goal) > 0.001
    const group = body.current
    group.rotation.set(0.16 + s * 0.15, -0.28 + 0.48 * v.progress, -0.035 + s * 0.055)
    group.children.forEach((mesh, i) => {
      if (i === pieces.length) return
      const [x, y, z] = pieces[i].offset
      const target = (z * s) / 10 + (i === selected ? 0.75 : 0)
      mesh.position.set((x * s) / 10, (-y * s) / 10, MathUtils.damp(mesh.position.z, target, 8, dt))
      if (Math.abs(mesh.position.z - target) > 0.001) moving = true
    })
    camera.position.set(0, 0.6, Math.max(9, (12.5 * size.height) / size.width) + s * 2.9)
    camera.lookAt(0, 0, 0)
    if (moving) invalidate()
  })
  return (
    <>
      <Studio />
      <directionalLight intensity={1.85} position={[-4, 8, 4]} />
      <group ref={body}>
        {pieces.map((p, i) => (
          <group
            key={p.label}
            onClick={(e) => {
              e.stopPropagation()
              select(i)
            }}
          >
            <mesh position={[0, 0, -0.36]}>
              <extrudeGeometry args={[shapes[i], bevel]} />
              <meshStandardMaterial
                {...surfaces[p.finish]}
                roughnessMap={p.finish === 'aluminium' ? metal : null}
                color={i === selected ? '#da4d27' : surfaces[p.finish].color}
              />
            </mesh>
          </group>
        ))}
        <mesh position={[2.7, 0.15, 0.05]}>
          <boxGeometry args={[0.84, 0.84, 0.92]} />
          <meshStandardMaterial color="#c74727" roughness={0.36} />
        </mesh>
      </group>
      <ContactShadows
        position={[0, -3.18, 0]}
        scale={14}
        resolution={256}
        blur={3.2}
        far={6}
        opacity={0.58}
        color="#342a21"
        smooth={false}
      />
    </>
  )
}
