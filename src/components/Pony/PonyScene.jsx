import { Bounds, ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { ACESFilmicToneMapping } from 'three'
import { Model as PonyModel } from './PonyModel.jsx'
import './pony-scene.css'

export default function PonyScene({ ponies }) {
  return (
    <section className="pony-scene" aria-label="Visor 3D del pony">
      <Canvas
        camera={{ position: [3, 2, 5], fov: 50, near: 0.01, far: 1000 }}
        dpr={[1, 2]}
        gl={{ antialias: true, toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
        shadows
      >
        <color attach="background" args={['#26232e']} />
        <hemisphereLight args={['#f7e4ff', '#17131d', 1.2]} />
        <directionalLight castShadow position={[-4, 6, 5]} intensity={4.5} color="#ffd9ad" shadow-mapSize={[2048, 2048]} />
        <pointLight position={[4, 2, 3]} color="#ff8bc9" intensity={20} distance={12} />
        <spotLight position={[-3, 5, -4]} color="#b8c7ff" intensity={28} angle={0.55} penumbra={0.8} distance={15} />
        <Environment resolution={256}>
          <Lightformer form="rect" color="#fff0d8" intensity={6} position={[-4, 4, 3]} scale={[5, 5, 1]} />
          <Lightformer form="rect" color="#ff99cf" intensity={3} position={[4, 1, -3]} scale={[3, 3, 1]} />
        </Environment>
        <Suspense fallback={null}>
          <Bounds key={ponies.length} fit margin={1.3}>
            {ponies.map((pony) => (
              <PonyModel key={pony.id} colors={pony.colors} position={pony.position} />
            ))}
          </Bounds>
        </Suspense>
        <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={12} blur={2.5} far={5} />
        <OrbitControls makeDefault enablePan enableZoom enableRotate minDistance={0.05} maxDistance={50} />
      </Canvas>
    </section>
  )
}
