'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'framer-motion'
import EquationDisplay from './components/EquationDisplay'

// Lazy load the 3D component for better performance
const HyperboloidViewer = dynamic(
  () => import('./components/HyperboloidViewer'),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Se încarcă modelul 3D...</p>
        </div>
      </div>
    )
  }
)

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Cuadrice Dublu Riglate
                  </span>
                  <br />
                  în Arhitectură
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 mt-6 leading-relaxed">
                  Unde matematica întâlnește frumusețea structurală
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Descoperă fascinanta lume a suprafețelor cuadrice dublu riglate și aplicațiile lor 
                  în arhitectura modernă. De la hiperboloizi la paraboloizi hiperbolici, explorează 
                  cum matematica devine artă structurală.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/matematica"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Explorează Matematica
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/studii-de-caz"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-200"
                >
                  Vezi Studii de Caz
                </Link>
              </div>
            </motion.div>

            {/* 3D Model */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <HyperboloidViewer showRulings={true} animate={true} />
              <div className="absolute -bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 border border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  <strong>Hiperboloid cu o pânză</strong> - Interacționează cu modelul 3D
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mathematical Foundation Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fundamentele Matematice
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Suprafețele cuadrice dublu riglate sunt definite prin ecuații matematice elegante 
              care generează forme cu proprietăți structurale excepționale.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Hyperboloid */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Hiperboloid cu o Pânză
              </h3>
              <p className="text-gray-700 mb-6">
                O suprafață dublu riglată definită prin ecuația canonică, utilizată în turnuri 
                și structuri înalte pentru eficiența sa structurală.
              </p>
              <EquationDisplay
                equation="\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = 1"
                displayMode={true}
                label="Ecuația canonică a hiperboloidului cu o pânză"
              />
              <Link
                href="/matematica/hiperboloid"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
              >
                Află mai multe
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            {/* Hyperbolic Paraboloid */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Paraboloid Hiperbolic
              </h3>
              <p className="text-gray-700 mb-6">
                Cunoscut și ca "șa de cal", această suprafață este ideală pentru acoperișuri 
                datorită formei sale distinctive și proprietăților structurale.
              </p>
              <EquationDisplay
                equation="\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = z"
                displayMode={true}
                label="Ecuația paraboloidului hiperbolic"
              />
              <Link
                href="/matematica/paraboloid"
                className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
              >
                Află mai multe
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Architectural Applications */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Aplicații în Arhitectură
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              De la Sagrada Família la Gara din Predeal, aceste forme geometrice 
              au inspirat arhitecți din întreaga lume.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Predeal Station */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/70/RO_BV_Predeal_train_station.jpg" alt="Gara din Predeal" width={500} height={300} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Gara din Predeal
                </h3>
                <p className="text-gray-600 mb-4">
                  În formă de paraboloid hiperbolic asimetric, 
                  o capodoperă a arhitecturii moderniste românești.
                </p>
                <Link
                  href="/studii-de-caz/gara-predeal"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Explorează →
                </Link>
              </div>
            </motion.div>

            {/* Sagrada Família */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img src="https://pbs.twimg.com/media/EPhy3xrWoAAySU1.jpg:large" alt="Sagrada Família" width={500} height={300} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Sagrada Família
                </h3>
                <p className="text-gray-600 mb-4">
                  Gaudí a utilizat hiperboloizi pentru a crea bolți 
                  spectaculoase cu proprietăți acustice excepționale.
                </p>
                <Link
                  href="/studii-de-caz/sagrada-familia"
                  className="text-orange-600 hover:text-orange-700 font-medium"
                >
                  Explorează →
                </Link>
              </div>
            </motion.div>

            {/* Kobe Tower */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img src="https://www.feel-kobe.jp/kobe-yakei/assets/media/DSC03860.jpg" alt="Sagrada Família" width={500} height={300} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Turnul Portului Kobe
                </h3>
                <p className="text-gray-600 mb-4">
                  Structură hiperboloidală de 90 de metri, 
                  demonstrând eficiența formei la înălțimi mari.
                </p>
                <Link
                  href="/studii-de-caz/kobe-tower"
                  className="text-red-600 hover:text-red-700 font-medium"
                >
                  Explorează →
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Începe Explorarea
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Descoperă cum matematica și arhitectura se îmbină pentru a crea 
              structuri care definesc orizontul modern.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/interactiv"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Modele Interactive
              </Link>
              <Link
                href="/arhitecti"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Arhitecți Celebri
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
