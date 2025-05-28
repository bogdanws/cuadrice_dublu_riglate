import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Studii de Caz | Cuadrice Dublu Riglate',
  description: 'Explorează exemple concrete de aplicare a suprafețelor cuadrice dublu riglate în arhitectura modernă din întreaga lume.',
}

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="pt-16">
        {children}
      </div>
    </div>
  )
}