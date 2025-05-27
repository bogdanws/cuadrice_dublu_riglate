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
      <div className={`my-6 ${className}`}>
        {label && (
          <p className="text-sm text-gray-600 mb-2 font-medium">{label}</p>
        )}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
          <div className="flex justify-center">
            <BlockMath math={equation} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <span className={`inline-block ${className}`}>
      <InlineMath math={equation} />
    </span>
  )
} 