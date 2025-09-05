import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { OrbitControls, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei'

function AnimatedSphere() {
  return (
    <Sphere visible args={[1, 100, 200]} scale={2.5}>
      <MeshDistortMaterial
        color="#4F46E5"
        attach="material"
        distort={0.3}
        speed={1.5}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  )
}

function FloatingCube() {
  return (
    <mesh position={[-3, 2, -2]} rotation={[0.5, 0.5, 0]}>
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshStandardMaterial 
        color="#EC4899" 
        metalness={0.9}
        roughness={0.1}
        emissive="#EC4899"
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}

function FloatingTorus() {
  return (
    <mesh position={[3, -1, -1]} rotation={[0.2, 0.8, 0]}>
      <torusGeometry args={[0.6, 0.2, 16, 100]} />
      <meshStandardMaterial 
        color="#8B5CF6" 
        metalness={0.8}
        roughness={0.2}
        emissive="#8B5CF6"
        emissiveIntensity={0.3}
      />
    </mesh>
  )
}

export default function ThreeDBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -10]} color="#4F46E5" intensity={0.8} />
          <pointLight position={[10, 10, 10]} color="#EC4899" intensity={0.6} />
          
          <AnimatedSphere />
          <FloatingCube />
          <FloatingTorus />
          
          <Stars 
            radius={120} 
            depth={80} 
            count={9000} 
            factor={6} 
            saturation={0.8} 
            fade 
            speed={2} 
          />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}