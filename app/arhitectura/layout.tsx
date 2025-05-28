import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aplicații în Arhitectură | Cuadrice Dublu Riglate',
  description: 'Descoperă avantajele structurale și frumusețea estetică a suprafețelor cuadrice dublu riglate în arhitectura modernă.',
}

export default function ArchitectureLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="pt-16">
        {children}
      </div>
    </div>
  )
} 