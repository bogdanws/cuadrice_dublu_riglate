'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text, Line } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import { Vector3, BufferGeometry, Float32BufferAttribute, Mesh, Group } from 'three'
import { useFrame } from '@react-three/fiber'

interface CrossSectionProps {
  type: 'hyperboloid' | 'paraboloid'
  a: number
  b: number
  c?: number // Only for hyperboloid
  sliceZ: number
  showSurface: boolean
  animate: boolean
}

function CrossSection({ type, a, b, c = 3, sliceZ, showSurface, animate }: CrossSectionProps) {
  const meshRef = useRef<Mesh>(null)
  const groupRef = useRef<Group>(null)
  const sliceRef = useRef<Group>(null)

  // Generate surface geometry
  const surfaceGeometry = useMemo(() => {
    const geometry = new BufferGeometry()
    const vertices = []
    const indices = []
    const uSegments = 32
    const vSegments = 32

    if (type === 'hyperboloid') {
      // Hyperboloid surface
      for (let i = 0; i <= uSegments; i++) {
        const u = (i / uSegments) * Math.PI * 2
        for (let j = 0; j <= vSegments; j++) {
          const v = ((j / vSegments) - 0.5) * 4 // z parameter from -2 to 2
          
          const x = a * Math.sqrt(1 + (v * v) / (c * c)) * Math.cos(u)
          const y = b * Math.sqrt(1 + (v * v) / (c * c)) * Math.sin(u)
          const z = v

          vertices.push(x, y, z)
        }
      }
    } else {
      // Hyperbolic paraboloid surface
      for (let i = 0; i <= uSegments; i++) {
        const u = ((i / uSegments) - 0.5) * 6 // x parameter from -3 to 3
        for (let j = 0; j <= vSegments; j++) {
          const v = ((j / vSegments) - 0.5) * 6 // y parameter from -3 to 3
          
          const x = u
          const y = v
          const z = (u * u) / (a * a) - (v * v) / (b * b)

          vertices.push(x, y, z)
        }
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
  }, [type, a, b, c])

  // Generate cross-section curve
  const crossSectionCurve = useMemo(() => {
    const points = []
    const numPoints = 100

    if (type === 'hyperboloid') {
      // Cross-section of hyperboloid at z = sliceZ
      const discriminant = 1 + (sliceZ * sliceZ) / (c * c)
      if (discriminant > 0) {
        const radius = Math.sqrt(discriminant)
        for (let i = 0; i <= numPoints; i++) {
          const angle = (i / numPoints) * Math.PI * 2
          const x = a * radius * Math.cos(angle)
          const y = b * radius * Math.sin(angle)
          const z = sliceZ
          points.push(new Vector3(x, y, z))
        }
      }
    } else {
      // Cross-section of paraboloid at z = sliceZ
      for (let i = 0; i <= numPoints; i++) {
        const x = ((i / numPoints) - 0.5) * 6 // x from -3 to 3
        // Solve: sliceZ = x²/a² - y²/b²  =>  y² = b²(x²/a² - sliceZ)
        const discriminant = (x * x) / (a * a) - sliceZ
        if (discriminant >= 0) {
          const y = b * Math.sqrt(discriminant)
          points.push(new Vector3(x, y, sliceZ))
          if (y !== 0) {
            points.push(new Vector3(x, -y, sliceZ))
          }
        }
      }
    }

    return points
  }, [type, a, b, c, sliceZ])

  // Animation
  useFrame((state) => {
    if (animate && groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {/* Main surface (if enabled) */}
      {showSurface && (
        <>
          <mesh ref={meshRef} geometry={surfaceGeometry}>
            <meshPhongMaterial
              color={type === 'hyperboloid' ? "#4a90e2" : "#8b5cf6"}
              transparent
              opacity={0.3}
              wireframe={false}
            />
          </mesh>

          {/* Wireframe overlay */}
          <mesh geometry={surfaceGeometry}>
            <meshBasicMaterial
              color={type === 'hyperboloid' ? "#2563eb" : "#7c3aed"}
              wireframe
              transparent
              opacity={0.2}
            />
          </mesh>
        </>
      )}

      {/* Cutting plane */}
      <mesh position={[0, 0, sliceZ]}>
        <planeGeometry args={[8, 8]} />
        <meshPhongMaterial
          color="#fbbf24"
          transparent
          opacity={0.2}
          side={2} // DoubleSide
        />
      </mesh>

      {/* Cross-section curve */}
      {crossSectionCurve.length > 0 && (
        <Line
          points={crossSectionCurve}
          color="#dc2626"
          lineWidth={4}
          transparent
          opacity={0.9}
        />
      )}

      {/* Slice plane indicator */}
      <group ref={sliceRef}>
        <Line
          points={[new Vector3(-4, -4, sliceZ), new Vector3(4, 4, sliceZ)]}
          color="#fbbf24"
          lineWidth={2}
          transparent
          opacity={0.6}
        />
        <Line
          points={[new Vector3(-4, 4, sliceZ), new Vector3(4, -4, sliceZ)]}
          color="#fbbf24"
          lineWidth={2}
          transparent
          opacity={0.6}
        />
      </group>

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

      {/* Slice indicator label */}
      <Text
        position={[0, 0, sliceZ + 0.5]}
        fontSize={0.3}
        color="#dc2626"
        anchorX="center"
        anchorY="middle"
      >
        z = {sliceZ.toFixed(1)}
      </Text>
    </group>
  )
}

export default function CrossSectionAnalyzer({ 
  type, 
  a, 
  b, 
  c = 3, 
  sliceZ, 
  showSurface, 
  animate 
}: CrossSectionProps) {
  return (
    <div className="w-full h-96 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg overflow-hidden">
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
          <CrossSection 
            type={type}
            a={a} 
            b={b} 
            c={c}
            sliceZ={sliceZ}
            showSurface={showSurface}
            animate={animate}
          />

          {/* Controls */}
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
          />
        </Suspense>
      </Canvas>
    </div>
  )
} 