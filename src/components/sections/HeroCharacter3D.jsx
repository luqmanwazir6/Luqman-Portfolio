import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { RotateCw } from 'lucide-react'

const MODEL_URL = `${import.meta.env.BASE_URL}models/character.glb`

// Verified 10x10 sprite-atlas UV offsets for Boy01_FacialAnimMap.png (glTF flipY = false)
const EYE_CELLS = {
  center: [0.0, 0.0],
  left: [0.0, 0.3],
  farLeft: [0.0, 0.4],
  right: [0.0, 0.1],
  farRight: [0.0, 0.2],
  up: [0.0, 0.6],
  down: [0.0, 0.8],
  blink: [0.2, 0.2],
  happy: [0.2, 0.3],
}

const MOUTH_CELLS = {
  neutral: [0.0, 0.0],
  smile: [0.0, 0.1],
  grin: [0.0, 0.2],
}

/**
 * Error boundary so a missing WebGL context or GLB load error fails gracefully.
 */
class Hero3DErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="hero-char-fallback-card" role="status">
          <div className="hero-char-badge-orb">3D</div>
          <p>Interactive 3D character requires WebGL enabled in your browser.</p>
        </div>
      )
    }
    return this.props.children
  }
}

/**
 * Subtle animated blue orbital rings framing the character on the stage floor.
 */
function StageOrbitalRing({ reducedMotion }) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)

  useFrame((_, delta) => {
    if (reducedMotion) return
    if (outerRef.current) outerRef.current.rotation.z += delta * 0.25
    if (innerRef.current) innerRef.current.rotation.z -= delta * 0.38
  })

  return (
    <group position={[0, -0.94, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh ref={outerRef}>
        <ringGeometry args={[0.76, 0.8, 64]} />
        <meshBasicMaterial color="#2196F3" transparent opacity={0.35} />
      </mesh>
      <mesh ref={innerRef}>
        <ringGeometry args={[0.62, 0.645, 64, 1, 0, Math.PI * 1.45]} />
        <meshBasicMaterial color="#90CAF9" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0, 0, -0.005]}>
        <circleGeometry args={[0.6, 48]} />
        <meshBasicMaterial color="#2196F3" transparent opacity={0.07} />
      </mesh>
    </group>
  )
}

/**
 * Rigged 3D cartoon character controller handling:
 * - Built-in Mixamo standing idle AnimationMixer playback
 * - Full 360-degree horizontal rotation + vertical camera angle orbit
 * - Additive Neck / Head / Spine bone cursor tracking after mixer evaluation
 * - Facial sprite-atlas UV eye cursor tracking, warm smile, and natural blinking
 */
function CharacterRig({ pointerState, reducedMotion, onReady }) {
  const gltf = useGLTF(MODEL_URL)
  const rootGroupRef = useRef(null)
  const { camera } = useThree()

  useEffect(() => {
    onReady?.()
  }, [onReady])

  const smoothState = useRef({
    yaw: 0,
    pitch: 0.04,
    headYaw: 0,
    headPitch: 0,
    floatY: 0,
    blinkTimer: 2.6,
    isBlinking: false,
    blinkRemaining: 0,
    lastEyeKey: '',
  })

  // Clone material textures once so Eyes, Mouth, and Brows UV offsets operate independently
  const { bones, eyeTex, mouthTex } = useMemo(() => {
    const foundBones = {
      hips: null,
      spine1: null,
      spine2: null,
      neck: null,
      head: null,
    }
    let clonedEyeTex = null
    let clonedMouthTex = null

    gltf.scene.traverse((obj) => {
      if (obj.isBone || obj.type === 'Bone' || obj.name.startsWith('mixamorig:')) {
        if (obj.name === 'mixamorig:Hips') foundBones.hips = obj
        else if (obj.name === 'mixamorig:Spine1') foundBones.spine1 = obj
        else if (obj.name === 'mixamorig:Spine2') foundBones.spine2 = obj
        else if (obj.name === 'mixamorig:Neck') foundBones.neck = obj
        else if (obj.name === 'mixamorig:Head') foundBones.head = obj
      }

      if (obj.isMesh && obj.material) {
        obj.castShadow = true
        obj.receiveShadow = true
        const mat = obj.material
        const name = mat.name || ''

        if (name.includes('Eyes') || name.includes('Mouth') || name.includes('Brows')) {
          if (mat.map) {
            const independentTex = mat.map.clone()
            independentTex.wrapS = THREE.RepeatWrapping
            independentTex.wrapT = THREE.RepeatWrapping
            independentTex.minFilter = THREE.LinearFilter
            independentTex.magFilter = THREE.LinearFilter
            independentTex.generateMipmaps = false
            independentTex.needsUpdate = true
            mat.map = independentTex

            if (name.includes('Eyes')) {
              clonedEyeTex = independentTex
              independentTex.offset.set(EYE_CELLS.center[0], EYE_CELLS.center[1])
            } else if (name.includes('Mouth')) {
              clonedMouthTex = independentTex
              independentTex.offset.set(MOUTH_CELLS.smile[0], MOUTH_CELLS.smile[1])
            }
          }
          mat.transparent = true
          mat.alphaTest = 0.08
          mat.depthWrite = false
          mat.polygonOffset = true
          mat.polygonOffsetFactor = -1
          mat.roughness = 0.55
          mat.needsUpdate = true
        } else {
          // Body material: rich Pixar matte shading with restored denim/cloth normal map
          mat.roughness = 0.72
          mat.metalness = 0.04
          mat.envMapIntensity = 0.65
          mat.needsUpdate = true
        }
      }
    })

    return {
      bones: foundBones,
      eyeTex: clonedEyeTex,
      mouthTex: clonedMouthTex,
    }
  }, [gltf.scene])

  // Dedicated AnimationMixer ensures additive bone tracking runs cleanly AFTER keyframe evaluation
  const mixer = useMemo(() => new THREE.AnimationMixer(gltf.scene), [gltf.scene])

  useEffect(() => {
    const clip = gltf.animations?.[0]
    if (!clip) return undefined
    const action = mixer.clipAction(clip, gltf.scene)
    action.reset().play()
    // Advance once immediately so frame 0 starts in natural standing idle (arms down, not T-pose)
    mixer.update(0)
    return () => {
      action.stop()
      mixer.stopAllAction()
    }
  }, [gltf.animations, gltf.scene, mixer])

  // Reusable quaternions/eulers to avoid per-frame GC allocations
  const scratch = useMemo(
    () => ({
      qNeck: new THREE.Quaternion(),
      qHead: new THREE.Quaternion(),
      qSpine: new THREE.Quaternion(),
      eTmp: new THREE.Euler(0, 0, 0, 'YXZ'),
    }),
    [],
  )

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const s = smoothState.current
    const p = pointerState.current

    // 1. Evaluate Mixamo standing idle keyframe pose first
    if (reducedMotion) {
      mixer.setTime(0.4)
    } else {
      mixer.update(dt)
    }

    // 2. Determine target 360-degree yaw & vertical camera pitch
    let targetYaw = p.dragYaw
    let targetPitch = p.dragPitch

    if (!p.isDragging) {
      if (p.inStage && !reducedMotion) {
        // Full 360° horizontal sweep (-PI to +PI) across stage width
        targetYaw = p.dragYaw + p.stageX * Math.PI
        targetPitch = p.dragPitch - p.stageY * 0.24
      } else if (p.inHero && !reducedMotion) {
        // Gentle torso engagement toward cursor while reading text outside stage
        targetYaw = p.heroX * 0.24
        targetPitch = -p.heroY * 0.08
      } else {
        // Smooth decay of drag offset back to idle front pose when pointer leaves
        p.dragYaw = THREE.MathUtils.damp(p.dragYaw, 0, 3.2, dt)
        p.dragPitch = THREE.MathUtils.damp(p.dragPitch, 0, 3.2, dt)
        targetYaw = p.dragYaw
        targetPitch = p.dragPitch
      }
    }

    const dampFactor = p.isDragging ? 14 : p.inStage ? 6.5 : 3.6
    s.yaw = THREE.MathUtils.damp(s.yaw, targetYaw, dampFactor, dt)
    s.pitch = THREE.MathUtils.damp(s.pitch, THREE.MathUtils.clamp(targetPitch, -0.28, 0.34), 6.5, dt)

    // Subtle idle vertical float & micro-breathe
    const t = state.clock.elapsedTime
    const floatOffset = reducedMotion ? 0 : Math.sin(t * 1.45) * 0.025
    s.floatY = THREE.MathUtils.damp(s.floatY, floatOffset, 5, dt)

    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.y = s.yaw
      rootGroupRef.current.position.y = -0.95 + s.floatY
    }

    // Orbit camera subtly in vertical arc so shoes never sink into floor shadow
    const radius = 3.55
    const camPitch = 0.05 + s.pitch
    camera.position.set(0, 0.1 + Math.sin(camPitch) * radius * 0.65, Math.cos(camPitch) * radius)
    camera.lookAt(0, -0.02, 0)

    // 3. Head, Neck & Spine additive bone tracking (only when front/3-quarter facing camera!)
    // Normalize current yaw to [-PI, PI] to test front visibility
    const wrappedYaw = Math.atan2(Math.sin(s.yaw), Math.cos(s.yaw))
    const frontFactor = THREE.MathUtils.clamp((Math.cos(wrappedYaw) + 0.15) / 1.15, 0, 1)

    const lookSrcX = p.inStage ? p.stageX : p.inHero ? p.heroX : 0
    const lookSrcY = p.inStage ? p.stageY : p.inHero ? p.heroY : 0

    // Keep head lag natural rather than twisting backward like an owl at 180deg
    const desiredHeadYaw = reducedMotion ? 0 : lookSrcX * 0.38 * frontFactor
    const desiredHeadPitch = reducedMotion ? 0 : lookSrcY * 0.24 * frontFactor

    s.headYaw = THREE.MathUtils.damp(s.headYaw, desiredHeadYaw, 7.5, dt)
    s.headPitch = THREE.MathUtils.damp(s.headPitch, desiredHeadPitch, 7.5, dt)

    if (bones.spine2 && !reducedMotion) {
      const breathe = Math.sin(t * 2.1) * 0.018
      scratch.eTmp.set(breathe + s.headPitch * 0.15, s.headYaw * 0.18, 0)
      scratch.qSpine.setFromEuler(scratch.eTmp)
      bones.spine2.quaternion.multiply(scratch.qSpine)
    }

    if (bones.neck) {
      scratch.eTmp.set(s.headPitch * 0.42, s.headYaw * 0.42, 0)
      scratch.qNeck.setFromEuler(scratch.eTmp)
      bones.neck.quaternion.multiply(scratch.qNeck)
    }

    if (bones.head) {
      scratch.eTmp.set(s.headPitch * 0.65, s.headYaw * 0.68, -s.headYaw * 0.12)
      scratch.qHead.setFromEuler(scratch.eTmp)
      bones.head.quaternion.multiply(scratch.qHead)
    }

    // 4. Natural blinking & UV eye direction tracking via Boy01_FacialAnimMap
    if (eyeTex) {
      if (!reducedMotion) {
        if (s.isBlinking) {
          s.blinkRemaining -= dt
          if (s.blinkRemaining <= 0) {
            s.isBlinking = false
            s.blinkTimer = 2.4 + ((t * 7.3) % 3.2)
          }
        } else {
          s.blinkTimer -= dt
          if (s.blinkTimer <= 0) {
            s.isBlinking = true
            s.blinkRemaining = 0.13
          }
        }
      } else {
        s.isBlinking = false
      }

      let cellKey = 'center'
      if (s.isBlinking) {
        cellKey = 'blink'
      } else if ((p.inHero || p.inStage) && frontFactor > 0.35 && !reducedMotion) {
        if (Math.abs(lookSrcX) > 0.2 || Math.abs(lookSrcY) > 0.28) {
          if (Math.abs(lookSrcX) >= Math.abs(lookSrcY) * 0.9) {
            if (lookSrcX > 0.65) cellKey = 'farRight'
            else if (lookSrcX > 0.18) cellKey = 'right'
            else if (lookSrcX < -0.65) cellKey = 'farLeft'
            else if (lookSrcX < -0.18) cellKey = 'left'
          } else {
            cellKey = lookSrcY > 0.25 ? 'down' : 'up'
          }
        }
      }

      if (s.lastEyeKey !== cellKey) {
        const [ox, oy] = EYE_CELLS[cellKey] || EYE_CELLS.center
        eyeTex.offset.set(ox, oy)
        s.lastEyeKey = cellKey
      }
    }

    // Maintain warm friendly smile on mouth material
    if (mouthTex) {
      const [mx, my] = p.isDragging || (p.inStage && Math.abs(s.headYaw) > 0.22) ? MOUTH_CELLS.grin : MOUTH_CELLS.smile
      if (mouthTex.offset.x !== mx || mouthTex.offset.y !== my) {
        mouthTex.offset.set(mx, my)
      }
    }
  })

  return (
    <group ref={rootGroupRef} position={[0, -0.95, 0]} scale={1}>
      <primitive object={gltf.scene} />
    </group>
  )
}

/**
 * Interactive 3D Hero Character Scene rendered via Three.js + React Three Fiber + Drei.
 */
export default function HeroCharacter3D() {
  const stageRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isDraggingUI, setIsDraggingUI] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const pointerState = useRef({
    inStage: false,
    inHero: false,
    stageX: 0,
    stageY: 0,
    heroX: 0,
    heroY: 0,
    isDragging: false,
    lastClientX: 0,
    lastClientY: 0,
    dragYaw: 0,
    dragPitch: 0,
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Track subtle cursor presence across Hero section without spinning character away from reader
  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return undefined
    const heroEl = stageEl.closest('.hero') || document.body

    const onHeroMove = (e) => {
      if (e.pointerType === 'touch') return
      const rect = heroEl.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1
      pointerState.current.inHero = true
      pointerState.current.heroX = THREE.MathUtils.clamp(nx, -1, 1)
      pointerState.current.heroY = THREE.MathUtils.clamp(ny, -1, 1)

      // Update drag rotation cleanly anywhere inside viewport while dragging
      if (pointerState.current.isDragging) {
        const dx = e.clientX - pointerState.current.lastClientX
        const dy = e.clientY - pointerState.current.lastClientY
        pointerState.current.lastClientX = e.clientX
        pointerState.current.lastClientY = e.clientY
        pointerState.current.dragYaw += dx * 0.012
        pointerState.current.dragPitch = THREE.MathUtils.clamp(
          pointerState.current.dragPitch + dy * 0.006,
          -0.28,
          0.34,
        )
      }
    }

    const onHeroLeave = () => {
      pointerState.current.inHero = false
      pointerState.current.inStage = false
      pointerState.current.isDragging = false
      setIsDraggingUI(false)
    }

    const onWindowPointerUp = () => {
      if (pointerState.current.isDragging) {
        pointerState.current.isDragging = false
        setIsDraggingUI(false)
      }
    }

    heroEl.addEventListener('pointermove', onHeroMove, { passive: true })
    heroEl.addEventListener('pointerleave', onHeroLeave, { passive: true })
    window.addEventListener('pointerup', onWindowPointerUp, { passive: true })
    window.addEventListener('pointercancel', onWindowPointerUp, { passive: true })

    return () => {
      heroEl.removeEventListener('pointermove', onHeroMove)
      heroEl.removeEventListener('pointerleave', onHeroLeave)
      window.removeEventListener('pointerup', onWindowPointerUp)
      window.removeEventListener('pointercancel', onWindowPointerUp)
    }
  }, [])

  const handleStagePointerMove = (e) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1

    if (e.pointerType !== 'touch') {
      pointerState.current.inStage = true
      pointerState.current.stageX = THREE.MathUtils.clamp(nx, -1, 1)
      pointerState.current.stageY = THREE.MathUtils.clamp(ny, -1, 1)
    }

    if (pointerState.current.isDragging && e.pointerType === 'touch') {
      const dx = e.clientX - pointerState.current.lastClientX
      const dy = e.clientY - pointerState.current.lastClientY
      pointerState.current.lastClientX = e.clientX
      pointerState.current.lastClientY = e.clientY
      pointerState.current.dragYaw += dx * 0.015
      pointerState.current.dragPitch = THREE.MathUtils.clamp(
        pointerState.current.dragPitch + dy * 0.007,
        -0.25,
        0.3,
      )
    }
  }

  const handleStagePointerDown = (e) => {
    pointerState.current.isDragging = true
    pointerState.current.lastClientX = e.clientX
    pointerState.current.lastClientY = e.clientY
    setIsDraggingUI(true)
  }

  const handleStagePointerLeave = () => {
    pointerState.current.inStage = false
  }

  return (
    <div
      ref={stageRef}
      className={`hero-char-stage hero-char-3d-stage ${isDraggingUI ? 'is-dragging' : ''}`}
      onPointerMove={handleStagePointerMove}
      onPointerDown={handleStagePointerDown}
      onPointerLeave={handleStagePointerLeave}
      aria-label="Interactive 3D cartoon developer character. Move mouse left or right, or drag to rotate 360 degrees."
    >
      <div className="hero-char-ambient" aria-hidden="true" />

      {!isLoaded && (
        <div className="hero-char-loader" role="status" aria-live="polite">
          <span className="hero-char-spinner" aria-hidden="true" />
          <span>Loading 3D Character…</span>
        </div>
      )}

      <Hero3DErrorBoundary>
        <div className="hero-char-canvas-wrap">
          <Canvas
            dpr={[1, 1.5]}
            shadows
            camera={{ position: [0, 0.25, 3.55], fov: 34, near: 0.1, far: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            {/* Balanced studio lighting tuned for our blue portfolio palette */}
            <ambientLight intensity={1.05} color="#E3F2FD" />
            <hemisphereLight args={['#E3F2FD', '#0D47A1', 0.9]} />

            {/* Warm-neutral front key light for natural skin & orange hoodie pop */}
            <directionalLight
              position={[2.4, 3.6, 4.0]}
              intensity={1.55}
              color="#fffbf5"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />

            {/* Signature Blue Rim Light (#2196F3 / #90CAF9) separating silhouette */}
            <directionalLight position={[-3.2, 2.5, -2.6]} intensity={1.7} color="#2196F3" />
            <directionalLight position={[2.8, 1.8, -3.0]} intensity={1.15} color="#90CAF9" />

            {/* Soft upward fill bounce from the stage floor */}
            <pointLight position={[0, -0.4, 2.2]} intensity={0.45} color="#90CAF9" />

            <Suspense fallback={null}>
              <CharacterRig
                pointerState={pointerState}
                reducedMotion={reducedMotion}
                onReady={() => setIsLoaded(true)}
              />
              <StageOrbitalRing reducedMotion={reducedMotion} />
              {isLoaded && (
                <ContactShadows
                  position={[0, -0.945, 0]}
                  opacity={0.42}
                  scale={3.6}
                  blur={2.2}
                  far={2.6}
                  frames={2}
                  resolution={256}
                  color="#0D47A1"
                />
              )}
            </Suspense>
          </Canvas>
        </div>
      </Hero3DErrorBoundary>

      <div className="hero-char-hint" aria-hidden="true">
        <RotateCw size={13} />
        <span>Hover or drag · 360°</span>
      </div>
    </div>
  )
}

useGLTF.preload(MODEL_URL)
