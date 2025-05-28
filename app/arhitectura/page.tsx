'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { HiOutlineOfficeBuilding, HiOutlineLightBulb, HiOutlineCog, HiOutlineSun, HiOutlineHeart, HiOutlineEye, HiOutlineArrowRight } from 'react-icons/hi'

// Lazy load 3D components
const HyperboloidViewer = dynamic(
  () => import('../components/HyperboloidViewer'),
  { ssr: false }
)

const ParaboloidViewer = dynamic(
  () => import('../components/ParaboloidViewer'),
  { ssr: false }
)

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full mb-6">
            <span className="text-sm font-medium">Aplicații Arhitecturale</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Cuadrice în Arhitectură
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Explorați cum principiile matematice ale suprafețelor dublu riglate au revolutionat 
            arhitectura modernă, creând structuri spectaculoase și eficiente în întreaga lume.
          </p>
        </motion.div>

        {/* Structural Advantages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Avantajele Arhitecturale ale Cuadricelor Dublu Riglate
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-blue-900 mb-3">
                Eficiență Structurală
              </h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                Distribuția optimă a forțelor prin generatoarele rectilinii oferă 
                rezistență superioară cu material minim.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-green-900 mb-3">
                Economie Constructivă
              </h3>
              <p className="text-green-800 text-sm leading-relaxed">
                Folosirea elementelor prefabricate standard reduce costurile 
                și simplifică procesele de construcție.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-purple-900 mb-3">
                Expresie Estetică
              </h3>
              <p className="text-purple-800 text-sm leading-relaxed">
                Forme organice și dinamice care se integrează armonios 
                în peisaj și inspiră prin frumusețea lor.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0h2M7 3h10M9 10h6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-orange-900 mb-3">
                Funcționalitate
              </h3>
              <p className="text-orange-800 text-sm leading-relaxed">
                Crearea de spații vaste fără suport intermediar, 
                ideale pentru săli de spectacole și centre sportive.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Pioneers Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Arhitecți și Ingineri Vizionari
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Antoni Gaudí */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">AG</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Antoni Gaudí</h3>
                  <p className="text-gray-600">1852-1926 • Barcelona, Spania</p>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed">
                Arhitectul catalan este recunoscut pentru explorarea profundă a geometriei și a formelor 
                naturale în arhitectură. Gaudí a înțeles intuitiv și a aplicat principiile suprafețelor 
                riglate pentru a crea structuri stabile, eficiente și de o frumusețe organică.
              </p>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h4 className="font-semibold text-yellow-900 mb-3">Contribuții Majore</h4>
                <ul className="space-y-2 text-yellow-800 text-sm">
                  <li>• Utilizarea hiperboloizilor în Sagrada Família</li>
                  <li>• Dezvoltarea sistemului de calculare cu modele de sfoară</li>
                  <li>• Integrarea simbolismului religios în geometrie</li>
                  <li>• Eliminarea necesității contraforturilor clasice</li>
                </ul>
              </div>
            </div>

            {/* Félix Candela */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">FC</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Félix Candela</h3>
                  <p className="text-gray-600">1910-1997 • Spania-Mexic</p>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed">
                Arhitect și inginer spaniol-mexican, Candela a fost un pionier în proiectarea și 
                construcția structurilor subțiri de beton armat ("cascarones"), multe dintre ele 
                bazate pe forma paraboloidului hiperbolic.
              </p>

              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="font-semibold text-blue-900 mb-3">Realizări Emblematice</h4>
                <ul className="space-y-2 text-blue-800 text-sm">
                  <li>• Restaurantul Los Manantiales, Xochimilco</li>
                  <li>• Pânze subțiri de beton de doar 2-4 cm grosime</li>
                  <li>• Peste 800 de structuri de tip "cascaron"</li>
                  <li>• Teoretician al geometriei structurale</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Romanian Context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Contextul Românesc - Experimentele din Anii '60-'70
          </h2>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              În anii '60 și '70, arhitecții și inginerii români au participat la tendințele 
              internaționale de explorare a noilor forme structurale, în special a pânzelor 
              subțiri de beton. Aceste eforturi au fost adesea susținute de instituții de 
              învățământ și cercetare tehnică din țară.
            </p>

            <div className="bg-gradient-to-r from-red-50 to-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Gara din Predeal - Studiu de Caz
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-red-900 mb-3">Echipa de Proiectare</h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li><strong>Arhitecți:</strong> Irina Rosetti, Ilie Dumitrescu</li>
                    <li><strong>Ingineri:</strong> Mircea Mihăilescu, Ildikó Bucur Horváth</li>
                    <li><strong>Perioada:</strong> Studii începute toamna 1966, inaugurare 1968</li>
                    <li><strong>Context:</strong> Experimentare cu pânze subțiri de beton</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-yellow-900 mb-3">Caracteristici Tehnice</h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li><strong>Formă:</strong> Paraboloid hiperbolic asimetric</li>
                    <li><strong>Material:</strong> Învelitoare subțire de beton</li>
                    <li><strong>Plan:</strong> Romboidal</li>
                    <li><strong>Altitudine:</strong> 1.032 m (cel mai înalt punct CFR)</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white/60 rounded-lg">
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>Context internațional:</strong> Proiectul se înscrie în tendința globală 
                  promovată prin IASS (International Association for Shell and Spatial Structures), 
                  alături de proiecte similare precum Gara Ochota din Varșovia sau pavilionul 
                  izvorului 24 din Olănești.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modern Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Tehnologii Moderne de Proiectare și Construcție
          </h2>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Dezvoltarea tehnologiilor moderne a facilitat și a extins aplicarea cuadricelor 
            dublu riglate și a altor forme geometrice complexe în arhitectura contemporană.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">
                  Proiectare Parametrică și BIM
                </h3>
                <p className="text-blue-800 text-sm leading-relaxed">
                  Permit arhitecților și inginerilor să exploreze, să analizeze și să optimizeze 
                  geometrii complexe cu o precizie și o flexibilitate fără precedent.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-green-900 mb-3">
                  Fabricația Digitală
                </h3>
                <p className="text-green-800 text-sm leading-relaxed">
                  CNC, tăierea cu laser și imprimarea 3D facilitează producția exactă a 
                  componentelor structurale și a cofrajelor complexe.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-purple-900 mb-3">
                  Materiale Avansate
                </h3>
                <p className="text-purple-800 text-sm leading-relaxed">
                  Betonul de înaltă performanță, materialele compozite și aliajele ușoare 
                  permit realizarea unor forme și mai îndrăznețe și eficiente.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-orange-900 mb-3">
                  Analiza Structurală Avansată (FEA)
                </h3>
                <p className="text-orange-800 text-sm leading-relaxed">
                  Permite simularea detaliată a comportamentului structural, asigurând 
                  siguranța și optimizarea designului.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sustainability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Sustenabilitatea și Eficiența Energetică
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Reducerea Materialului</h3>
              <p className="text-gray-600 text-sm">
                Optimizarea structurală prin geometrii eficiente reduce consumul de material
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Eficiență Termică</h3>
              <p className="text-gray-600 text-sm">
                Formele aerodinamice îmbunătățesc performanța termică a clădirilor
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Lumină Naturală</h3>
              <p className="text-gray-600 text-sm">
                Eliminarea suporturilor intermediare maximizează penetrarea luminii naturale
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Durabilitate</h3>
              <p className="text-gray-600 text-sm">
                Structurile optimizate geometric oferă durabilitate superioară în timp
              </p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl shadow-xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-6">
            Explorează Aplicațiile în Practică
          </h2>
          <p className="text-xl mb-8 text-orange-100 max-w-3xl mx-auto leading-relaxed">
            Descoperă cum principiile matematice se transformă în realizări arhitecturale 
            spectaculoase prin studiile noastre de caz detaliate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/studii-de-caz"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-lg hover:bg-orange-50 transition-colors duration-200"
            >
              <span>Vezi Studii de Caz</span>
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/matematica"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-600 transition-colors duration-200"
            >
              Înțelege Matematica
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
} 