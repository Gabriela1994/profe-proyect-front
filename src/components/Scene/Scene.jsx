import { Bounds, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Model as CarModel } from '../Car/CarModel.jsx'
import './scene.css'

export default function Scene() {
  return (
    <section className="scene" aria-label="Escena 3D interactiva">
      <Canvas
        camera={{ position: [3, 2, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#dcecff']} />
        <hemisphereLight args={['#ffffff', '#6f7990', 2]} />
        <directionalLight castShadow position={[3, 4, 2]} intensity={3} />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.35}>
            <CarModel />
          </Bounds>
        </Suspense>
        <gridHelper args={[10, 10, '#4f6f92', '#9db7d4']} />
        <OrbitControls makeDefault target={[0, 0, 0]} />
      </Canvas>
    </section>
  )
}
