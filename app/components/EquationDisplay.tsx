'use client'

import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

interface EquationDisplayProps {
  equation: string
  displayMode?: boolean
  className?: string
  label?: string
}

export default function EquationDisplay({ 
  equation, 
  displayMode = false, 
  className = "",
  label 
}: EquationDisplayProps) {
  if (displayMode) {
    return (
      <div className={`my-8 ${className}`}>
        {label && (
          <p className="text-sm text-gray-700 mb-3 font-semibold">{label}</p>
        )}
        <div className="bg-gray-50 border-2 border-gray-200 p-8 rounded-xl shadow-sm overflow-x-auto">
          <div className="flex justify-center">
            <div className="text-xl">
              <BlockMath 
                math={equation}
                errorColor="#dc2626"
                renderError={(error) => {
                  console.error('KaTeX Error:', error)
                  return <span className="text-red-600">Eroare LaTeX: {error.message}</span>
                }}
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <span className={`inline-block ${className}`}>
      <span className="text-lg">
        <InlineMath 
          math={equation}
          errorColor="#dc2626"
          renderError={(error) => {
            console.error('KaTeX Error:', error)
            return <span className="text-red-600">Eroare LaTeX: {error.message}</span>
          }}
        />
      </span>
    </span>
  )
} 