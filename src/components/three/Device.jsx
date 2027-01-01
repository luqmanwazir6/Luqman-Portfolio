import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import {
  TextureLoader,
  SRGBColorSpace,
  MathUtils,
  Vector3,
  CanvasTexture,
  EquirectangularReflectionMapping,
} from 'three'
import { RoundedBox } from '@react-three/drei/core/RoundedBox'
import { FEATURED, imageUrl } from '../../data/stories'
import { gsap } from '../../motion'

const urls = FEATURED.map((p) => imageUrl(p.image))
const vertexShader = `
 varying vec2 tex;
 void main(){
   tex=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const fragmentShader = `
 varying vec2 tex;
 uniform sampler2D scholar,donation,restaurant;
 uniform vec3 weights;
 uniform float reveal;
 void main(){
   // Rectify the four visible display corners in the original POS photograph.
   vec2 pos=vec2(mix(.239,.256,tex.y)+tex.x*mix(.531,.498,tex.y),.243+.55*tex.y);
   vec3 color=texture2D(scholar,tex).rgb*weights.x
             +texture2D(donation,tex).rgb*weights.y
             +texture2D(restaurant,pos).rgb*weights.z;
   float reflection=smoothstep(.64,1.4,tex.y-tex.x*.38);
   gl_FragColor=vec4(mix(vec3(.009),color,reveal)+.018*reflection,1.);
   #include <colorspace_fragment>
 }`
function Screen({ index }) {
  const textures = useLoader(TextureLoader, urls)
  const invalidate = useThree((s) => s.invalidate)
  const uniforms = useMemo(
    () => ({
      scholar: { value: textures[0] },
      donation: { value: textures[1] },
      restaurant: { value: textures[2] },
      weights: { value: new Vector3() },
      reveal: { value: 0 },
    }),
    [textures],
  )
  useLayoutEffect(() => {
    textures.forEach((t) => {
      t.colorSpace = SRGBColorSpace
      t.anisotropy = 4
      t.needsUpdate = true
    })
    const tween = gsap.to(uniforms.reveal, {
      value: 1,
      duration: 0.72,
      ease: 'power2.out',
      onUpdate: invalidate,
    })
    return () => {
      tween.kill()
      textures.forEach((t) => t.dispose())
      useLoader.clear(TextureLoader, urls)
    }
  }, [textures, uniforms, invalidate])
  useLayoutEffect(() => {
    // Retain the current mix when the user reverses direction mid-transition.
    const weights = uniforms.weights.value
    const next = new Vector3().setComponent(index, 1)
    if (!weights.lengthSq()) weights.copy(next)
    const fade = gsap.to(weights, {
      x: next.x,
      y: next.y,
      z: next.z,
      duration: 0.64,
      ease: 'power2.inOut',
      onUpdate: invalidate,
    })
    return () => fade.kill()
  }, [index, uniforms, invalidate])
  return (
    <mesh position={[0, 0, 0.116]}>
      <planeGeometry args={[6, 3.35]} />
      <shaderMaterial
        toneMapped={false}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  )
}

// Small procedural studio panorama for view-dependent aluminum highlights.
export function Studio() {
  const { scene, invalidate } = useThree()
  useLayoutEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 128
    const c = canvas.getContext('2d')
    c.fillStyle = '#46494c'
    c.fillRect(0, 0, 256, 128)
    c.fillStyle = '#cbcaca'
    c.fillRect(0, 0, 256, 42)
    c.fillStyle = '#fff'
    c.fillRect(16, 20, 30, 61)
    c.fillRect(192, 30, 55, 36)
    const env = new CanvasTexture(canvas)
    env.colorSpace = SRGBColorSpace
    env.mapping = EquirectangularReflectionMapping
    scene.environment = env
    invalidate()
    return () => {
      scene.environment = null
      env.dispose()
    }
  }, [scene, invalidate])
  return null
}

function ContactShadow() {
  return (
    <mesh position={[0, -2.645, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[5.4, 3.6]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        vertexShader={vertexShader}
        fragmentShader={`
   varying vec2 tex;
   void main(){
    vec2 d=abs(tex-.5)*2.;
    float occlusion=1.-smoothstep(.31,.51,max(d.x,d.y));
    float shadow=1.-smoothstep(.15,1.,length(d));
    gl_FragColor=vec4(.06,.06,.065,.38*occlusion+.24*shadow);
   }`}
      />
    </mesh>
  )
}
export default function Device({ index, view }) {
  const body = useRef(null)
  const { camera, invalidate, size } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  useLayoutEffect(() => {
    const current = view.current
    current.draw = invalidate
    invalidate()
    return () => {
      delete current.draw
    }
  }, [view, invalidate, index])
  useFrame((_, delta) => {
    const p = view.current.progress
    const approach = MathUtils.smoothstep(p, 0, 0.36)
    const exit = MathUtils.smoothstep(p, 0.72, 1)
    const dt = Math.min(delta, 0.05)
    let moving = false
    const damp = (obj, key, to) => {
      obj[key] = MathUtils.damp(obj[key], to, 7, dt)
      if (Math.abs(obj[key] - to) > 0.001) moving = true
    }
    damp(camera.position, 'x', (p - 0.5) * 1.25)
    damp(
      camera.position,
      'z',
      Math.max(7.3, (10.35 * size.height) / size.width) + (1 - approach) * 1.05 + exit * 0.65,
    )
    camera.lookAt(0, 0, 0)
    damp(
      body.current.rotation,
      'y',
      [-0.18, 0.105, -0.075][index] + pointer.current.x - (1 - approach) * 0.22,
    )
    damp(body.current.rotation, 'x', -0.045 + pointer.current.y)
    if (moving) invalidate()
  })
  return (
    <>
      <Studio />
      <group
        ref={body}
        position={[0, 0.42, 0]}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') {
            pointer.current.x = e.pointer.x * 0.19
            pointer.current.y = -e.pointer.y * 0.1
            invalidate()
          }
        }}
        onPointerLeave={() => {
          pointer.current.x = pointer.current.y = 0
          invalidate()
        }}
      >
        <ContactShadow />
        <RoundedBox args={[0.7, 1.48, 0.28]} position={[0, -1.88, -0.21]} radius={0.065} smoothness={2}>
          <meshStandardMaterial color="#969798" metalness={0.84} roughness={0.32} />
        </RoundedBox>
        <RoundedBox
          args={[2.12, 0.115, 1.28]}
          position={[0, -2.58, -0.015]}
          radius={0.05}
          smoothness={2}
        >
          <meshStandardMaterial color="#cbcdd0" metalness={0.86} roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[6.23, 3.59, 0.18]} radius={0.085} smoothness={3}>
          <meshStandardMaterial color="#d4d6d9" metalness={0.84} roughness={0.27} />
        </RoundedBox>
        <RoundedBox args={[6.18, 3.54, 0.045]} radius={0.021} position={[0, 0, 0.088]} smoothness={2}>
          <meshStandardMaterial color="#08080a" roughness={0.34} />
        </RoundedBox>
        <Screen index={index} />
        <mesh position={[0, 1.722, 0.119]}>
          <circleGeometry args={[0.019, 12]} />
          <meshStandardMaterial color="#343740" metalness={0.65} roughness={0.12} />
        </mesh>
      </group>
    </>
  )
}
