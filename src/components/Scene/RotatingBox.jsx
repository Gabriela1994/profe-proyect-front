import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

export default function RotatingBox() {
  const mesh = useRef()

  useFrame((_, delta) => {
    mesh.current.rotation.x += delta * 0.4
    mesh.current.rotation.y += delta * 0.6
  })

  return (
    <mesh ref={mesh} castShadow>
      <boxGeometry args={[1.8, 1.8, 1.8]} />
      <meshStandardMaterial color="#006dff" roughness={0.25} metalness={0.1} />
    </mesh>
  )
}
