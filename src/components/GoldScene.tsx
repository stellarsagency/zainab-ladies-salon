import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Pearl({
  radius,
  speed,
  offset,
  size = 0.075,
}: {
  radius: number
  speed: number
  offset: number
  size?: number
}) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime * speed + offset
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius * 0.72, 0.35)
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshPhysicalMaterial
        color="#fff6df"
        metalness={0.45}
        roughness={0.1}
        clearcoat={1}
        emissive="#d8b26a"
        emissiveIntensity={0.35}
      />
    </mesh>
  )
}

function Sculpture() {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y += delta * 0.12
    group.current.rotation.z = Math.sin(t * 0.24) * 0.035

    group.current.position.y = Math.sin(t * 0.55) * 0.06
  })

  return (
    <group ref={group} rotation={[0.2, -0.35, 0.08]}>
      {/* Outer orbit */}
      <mesh rotation={[0.28, 0.14, 0]}>
        <torusGeometry args={[1.9, 0.022, 32, 200]} />
        <meshPhysicalMaterial
          color="#e7c990"
          metalness={0.68}
          roughness={0.24}
          clearcoat={1}
          clearcoatRoughness={0.14}
          emissive="#5b3f16"
          emissiveIntensity={0.35}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Signature double rings */}
      <mesh rotation={[0.08, -0.1, 0]}>
        <torusGeometry args={[1.48, 0.042, 40, 220]} />
        <meshPhysicalMaterial
          color="#d8b26a"
          metalness={0.72}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#5b3f16"
          emissiveIntensity={0.35}
          envMapIntensity={1.7}
        />
      </mesh>
      <mesh rotation={[0.62, 0.32, 0.5]}>
        <torusGeometry args={[1.22, 0.026, 32, 200]} />
        <meshPhysicalMaterial
          color="#f1d9a8"
          metalness={0.6}
          roughness={0.18}
          clearcoat={1}
          emissive="#6b4c1c"
          emissiveIntensity={0.32}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Floating jewel */}
      <Float speed={1.7} rotationIntensity={0.7} floatIntensity={0.7}>
        <mesh>
          <octahedronGeometry args={[0.34, 0]} />
          <meshPhysicalMaterial
            color="#f6e5bf"
            metalness={0.62}
            roughness={0.1}
            clearcoat={1}
            iridescence={0.2}
            iridescenceIOR={1.6}
            emissive="#8a6428"
            emissiveIntensity={0.4}
            envMapIntensity={1.8}
          />
        </mesh>
      </Float>

      <Pearl radius={1.48} speed={0.5} offset={0.4} />
      <Pearl radius={1.9} speed={0.32} offset={2.2} size={0.055} />
      <Pearl radius={1.22} speed={0.62} offset={4.1} size={0.045} />

      <Sparkles
        count={34}
        scale={[5.5, 4.5, 2.5]}
        size={2.2}
        speed={0.22}
        opacity={0.55}
        color="#f3d9a0"
      />
    </group>
  )
}

function PointerParallax() {
  const wrapper = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!wrapper.current) return
    wrapper.current.rotation.y = THREE.MathUtils.lerp(
      wrapper.current.rotation.y,
      state.pointer.x * 0.2,
      0.045,
    )
    wrapper.current.rotation.x = THREE.MathUtils.lerp(
      wrapper.current.rotation.x,
      state.pointer.y * -0.14,
      0.045,
    )
  })

  return (
    <group ref={wrapper}>
      <Sculpture />
    </group>
  )
}

/**
 * Avalon-style 3D gold orbit sculpture.
 * Kept transparent so it can float over the hero imagery.
 */
export default function GoldScene({ className = '' }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 38 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.75} />
        <spotLight
          position={[5, 6, 5]}
          angle={0.45}
          penumbra={1}
          intensity={5}
          color="#fff3dc"
        />
        <directionalLight position={[-5, 2, 4]} intensity={2.5} color="#e8c58b" />
        <pointLight position={[-5, -3, 4]} intensity={6} color="#d8a75a" />
        <Suspense fallback={null}>
          <PointerParallax />
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={4}
              color="#fff7e8"
              position={[0, 4, 4]}
              scale={[9, 9, 1]}
            />
            <Lightformer
              form="circle"
              intensity={3}
              color="#e4ba79"
              position={[-4, 1, 3]}
              scale={[5, 5, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#ffffff"
              position={[4, -2, 3]}
              scale={[5, 5, 1]}
            />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  )
}
