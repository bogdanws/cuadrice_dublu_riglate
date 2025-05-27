import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Fundamentele Matematice | Cuadrice Dublu Riglate',
  description: 'Explorează fundamentele matematice ale suprafețelor cuadrice dublu riglate: hiperboloizi și paraboloizi hiperbolici.',
}

export default function MathematicsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="pt-16">
        {children}
      </div>
    </div>
  )
} 