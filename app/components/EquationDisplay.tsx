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
      <div className={`my-4 md:my-8 ${className}`}>
        {label && (
          <p className="text-sm text-gray-700 mb-2 md:mb-3 font-semibold px-2 md:px-0">{label}</p>
        )}
        <div className="bg-gray-50 border-2 border-gray-200 p-3 md:p-8 rounded-xl shadow-sm overflow-x-auto mx-1 md:mx-0 max-w-full">
          <div className="flex justify-center min-w-max">
            <div className="text-sm sm:text-base md:text-lg lg:text-xl max-w-full">
              <BlockMath 
                math={equation}
                errorColor="#dc2626"
                renderError={(error) => {
                  console.error('KaTeX Error:', error)
                  return <span className="text-red-600 text-xs sm:text-sm">Eroare LaTeX: {error.message}</span>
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
      <span className="text-xs sm:text-sm md:text-base lg:text-lg">
        <InlineMath 
          math={equation}
          errorColor="#dc2626"
          renderError={(error) => {
            console.error('KaTeX Error:', error)
            return <span className="text-red-600 text-xs">Eroare LaTeX: {error.message}</span>
          }}
        />
      </span>
    </span>
  )
} 