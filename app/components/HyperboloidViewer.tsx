'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text, Line } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import { Vector3, BufferGeometry, Float32BufferAttribute, Mesh, Group } from 'three'
import { useFrame } from '@react-three/fiber'

interface HyperboloidProps {
  a?: number
  b?: number
  c?: number
  showRulings?: boolean
  animate?: boolean
}

function Hyperboloid({ a = 2, b = 2, c = 3, showRulings = true, animate = true }: HyperboloidProps) {
  const meshRef = useRef<Mesh>(null)
  const groupRef = useRef<Group>(null)

  // Generate hyperboloid surface
  const geometry = useMemo(() => {
    const geometry = new BufferGeometry()
    const vertices = []
    const indices = []
    const uSegments = 32
    const vSegments = 32

    // Generate vertices for hyperboloid of one sheet
    for (let i = 0; i <= uSegments; i++) {
      const u = (i / uSegments) * Math.PI * 2
      for (let j = 0; j <= vSegments; j++) {
        const v = ((j / vSegments) - 0.5) * 4 // z parameter from -2 to 2
        
        // Hyperboloid parametric equations
        const x = a * Math.sqrt(1 + (v * v) / (c * c)) * Math.cos(u)
        const y = b * Math.sqrt(1 + (v * v) / (c * c)) * Math.sin(u)
        const z = v

        vertices.push(x, y, z)
      }
    }

    // Generate indices
    for (let i = 0; i < uSegments; i++) {
      for (let j = 0; j < vSegments; j++) {
        const a = i * (vSegments + 1) + j
        const b = a + vSegments + 1
        const c = a + 1
        const d = b + 1

        indices.push(a, b, c)
        indices.push(b, d, c)
      }
    }

    geometry.setIndex(indices)
    geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
    geometry.computeVertexNormals()

    return geometry
  }, [a, b, c])

  // Generate ruling lines
  const rulingLines = useMemo(() => {
    if (!showRulings) return []
    
    const lines = []
    const numLines = 12
    
    for (let i = 0; i < numLines; i++) {
      const u = (i / numLines) * Math.PI * 2
      const points = []
      
      // Generate points along a ruling line
      for (let t = -2; t <= 2; t += 0.2) {
        const x = a * Math.sqrt(1 + (t * t) / (c * c)) * Math.cos(u)
        const y = b * Math.sqrt(1 + (t * t) / (c * c)) * Math.sin(u)
        const z = t
        points.push(new Vector3(x, y, z))
      }
      
      lines.push(points)
    }
    
    return lines
  }, [a, b, c, showRulings])

  // Animation
  useFrame((state) => {
    if (animate && groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <group ref={groupRef}>
      {/* Main hyperboloid surface */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhongMaterial
          color="#4a90e2"
          transparent
          opacity={0.7}
          wireframe={false}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh geometry={geometry}>
        <meshBasicMaterial
          color="#2563eb"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Ruling lines */}
      {rulingLines.map((points, index) => (
        <Line
          key={index}
          points={points}
          color="#ef4444"
          lineWidth={2}
          transparent
          opacity={0.8}
        />
      ))}

      {/* Coordinate axes */}
      <Line
        points={[new Vector3(-4, 0, 0), new Vector3(4, 0, 0)]}
        color="#666666"
        lineWidth={1}
      />
      <Line
        points={[new Vector3(0, -4, 0), new Vector3(0, 4, 0)]}
        color="#666666"
        lineWidth={1}
      />
      <Line
        points={[new Vector3(0, 0, -3), new Vector3(0, 0, 3)]}
        color="#666666"
        lineWidth={1}
      />

      {/* Axis labels */}
      <Text
        position={[4.2, 0, 0]}
        fontSize={0.3}
        color="#666666"
        anchorX="left"
        anchorY="middle"
      >
        X
      </Text>
      <Text
        position={[0, 4.2, 0]}
        fontSize={0.3}
        color="#666666"
        anchorX="center"
        anchorY="bottom"
      >
        Y
      </Text>
      <Text
        position={[0, 0, 3.2]}
        fontSize={0.3}
        color="#666666"
        anchorX="center"
        anchorY="middle"
      >
        Z
      </Text>
    </group>
  )
}

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Se încarcă modelul 3D...</p>
      </div>
    </div>
  )
}

export default function HyperboloidViewer({ 
  a = 2, 
  b = 2, 
  c = 3, 
  showRulings = true,
  animate = true 
}: HyperboloidProps) {
  return (
    <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg overflow-hidden">
      <Canvas
        camera={{ position: [8, 6, 8], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={0.8} />
          <pointLight position={[-10, -10, -5]} intensity={0.4} />

          {/* 3D Model */}
          <Hyperboloid 
            a={a} 
            b={b} 
            c={c} 
            showRulings={showRulings}
            animate={animate}
          />

          {/* Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={20}
          />
        </Suspense>
      </Canvas>
    </div>
  )
} 