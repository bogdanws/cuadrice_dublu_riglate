'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text, Line } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import { Vector3, BufferGeometry, Float32BufferAttribute, Mesh, Group } from 'three'
import { useFrame } from '@react-three/fiber'

interface ParaboloidProps {
  a?: number
  b?: number
  showRulings?: boolean
  animate?: boolean
}

function HyperbolicParaboloid({ a = 2, b = 2, showRulings = true, animate = true }: ParaboloidProps) {
  const meshRef = useRef<Mesh>(null)
  const groupRef = useRef<Group>(null)

  // Generate hyperbolic paraboloid surface
  const geometry = useMemo(() => {
    const geometry = new BufferGeometry()
    const vertices = []
    const indices = []
    const uSegments = 32
    const vSegments = 32

    // Generate vertices for hyperbolic paraboloid: z = (x²/a² - y²/b²)
    for (let i = 0; i <= uSegments; i++) {
      const u = ((i / uSegments) - 0.5) * 6 // x parameter from -3 to 3
      for (let j = 0; j <= vSegments; j++) {
        const v = ((j / vSegments) - 0.5) * 6 // y parameter from -3 to 3
        
        // Hyperbolic paraboloid parametric equations
        const x = u
        const y = v
        const z = (u * u) / (a * a) - (v * v) / (b * b)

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
  }, [a, b])

  // Generate ruling lines for hyperbolic paraboloid
  const rulingLines = useMemo(() => {
    if (!showRulings) return []
    
    const lines = []
    const numLines = 8
    
    // First family of rulings
    for (let i = 0; i < numLines; i++) {
      const t = ((i / (numLines - 1)) - 0.5) * 4 // parameter from -2 to 2
      const points = []
      
      // Generate points along a ruling line of first family
      for (let s = -3; s <= 3; s += 0.3) {
        const x = s
        const y = t + s
        const z = (x * x) / (a * a) - (y * y) / (b * b)
        points.push(new Vector3(x, y, z))
      }
      
      lines.push(points)
    }
    
    // Second family of rulings
    for (let i = 0; i < numLines; i++) {
      const t = ((i / (numLines - 1)) - 0.5) * 4 // parameter from -2 to 2
      const points = []
      
      // Generate points along a ruling line of second family
      for (let s = -3; s <= 3; s += 0.3) {
        const x = s
        const y = t - s
        const z = (x * x) / (a * a) - (y * y) / (b * b)
        points.push(new Vector3(x, y, z))
      }
      
      lines.push(points)
    }
    
    return lines
  }, [a, b, showRulings])

  // Animation
  useFrame((state) => {
    if (animate && groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {/* Main paraboloid surface */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhongMaterial
          color="#8b5cf6"
          transparent
          opacity={0.7}
          wireframe={false}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh geometry={geometry}>
        <meshBasicMaterial
          color="#7c3aed"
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
          color={index < rulingLines.length / 2 ? "#ef4444" : "#f59e0b"}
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

export default function ParaboloidViewer({ 
  a = 2, 
  b = 2, 
  showRulings = true,
  animate = true 
}: ParaboloidProps) {
  return (
    <div className="w-full h-96 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg overflow-hidden">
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
          <HyperbolicParaboloid 
            a={a} 
            b={b} 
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