import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Interactiv',
  description: 'Interactiv',
}

export default function InteractivLayout({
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
);
}