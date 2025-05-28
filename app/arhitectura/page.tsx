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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Aplicații în Arhitectură
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Suprafețele cuadrice dublu riglate oferă arhitecților o combinație unică de eficiență structurală, 
          frumusețe estetică și fezabilitate constructivă, transformând conceptele matematice în realități arhitecturale spectaculoase.
        </p>
      </motion.div>

      {/* Why Architects Choose These Surfaces */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            De ce Aleg Arhitecții Aceste Suprafețe?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <HiOutlineOfficeBuilding className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Eficiență Structurală</h3>
              <p className="text-gray-700 leading-relaxed">
                Distribuția optimă a forțelor prin generatoarele rectilinii permite construirea 
                de structuri rezistente cu materiale minime.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <HiOutlineLightBulb className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Inovație Estetică</h3>
              <p className="text-gray-700 leading-relaxed">
                Forme geometrice elegante care creează efecte vizuale spectaculoase 
                și integrare armonioasă cu peisajul.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <HiOutlineCog className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Fezabilitate Constructivă</h3>
              <p className="text-gray-700 leading-relaxed">
                Construcție cu grinzi drepte standard, reducând complexitatea 
                și costurile de execuție.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Structural Advantages */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl shadow-lg p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">Avantaje Structurale</h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Distribuția Forțelor</h3>
                <p className="text-green-100 leading-relaxed mb-4">
                  Suprafețele dublu riglate permit distribuția uniformă a încărcărilor prin 
                  intermediul generatoarelor rectilinii, creând structuri extrem de eficiente.
                </p>
                <ul className="space-y-2 text-green-100">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-300 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Forțele se transmit prin drepte, nu prin curbe complexe</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-300 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Reducerea tensiunilor concentrate în puncte critice</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-300 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Capacitate de susținere a încărcărilor mari</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4">Eficiența Materialelor</h3>
                <p className="text-green-100 leading-relaxed mb-4">
                  Utilizarea optimă a materialelor prin exploatarea proprietăților geometrice naturale.
                </p>
                <div className="bg-white/10 rounded-lg p-4">
                  <p className="text-sm text-green-100">
                    <strong>Exemplu:</strong> Un hiperboloid poate susține aceeași încărcătură ca o structură 
                    cilindrică folosind cu 30-40% mai puțin material.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-xl font-semibold mb-4">Comparație Structurală</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Rezistența la compresiune</span>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-white/20 rounded-full mr-2">
                        <div className="w-20 h-2 bg-green-300 rounded-full"></div>
                      </div>
                      <span className="text-sm">95%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Eficiența materialelor</span>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-white/20 rounded-full mr-2">
                        <div className="w-22 h-2 bg-blue-300 rounded-full"></div>
                      </div>
                      <span className="text-sm">90%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Ușurința construcției</span>
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-white/20 rounded-full mr-2">
                        <div className="w-18 h-2 bg-purple-300 rounded-full"></div>
                      </div>
                      <span className="text-sm">85%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-xl font-semibold mb-4">Beneficii Inginerești</h4>
                <ul className="space-y-2 text-green-100 text-sm">
                  <li>• Reducerea vibrațiilor structurale</li>
                  <li>• Rezistență îmbunătățită la vânt</li>
                  <li>• Stabilitate seismică superioară</li>
                  <li>• Durabilitate pe termen lung</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Construction Feasibility */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Fezabilitatea Construcției cu Grinzi Drepte
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hyperboloid Construction */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Construcția Hiperboloidului
            </h3>
            
            <div className="mb-6">
              <HyperboloidViewer showRulings={true} animate={false} />
            </div>

            <div className="space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Principiul Constructiv</h4>
                <p className="text-blue-800 text-sm">
                  Fiecare generatoare rectilinie poate fi realizată cu o grindă dreaptă standard, 
                  iar intersecția lor creează forma hiperboloidală finală.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Avantaje Constructive:</h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Utilizarea grinzilor prefabricate standard</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Reducerea timpului de execuție</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Control precis al geometriei finale</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Costuri reduse de producție</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Exemplu practic:</strong> Turnul Portului Kobe folosește 36 de grinzi drepte 
                  din oțel pentru a crea structura hiperboloidală de 90 de metri înălțime.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Paraboloid Construction */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Construcția Paraboloidului Hiperbolic
            </h3>
            
            <div className="mb-6">
              <ParaboloidViewer showRulings={true} animate={false} />
            </div>

            <div className="space-y-4">
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Principiul Constructiv</h4>
                <p className="text-purple-800 text-sm">
                  Două familii de grinzi drepte se intersectează pentru a forma suprafața 
                  în formă de &ldquo;șa de cal&rdquo;, ideală pentru acoperișuri.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">Avantaje pentru Acoperișuri:</h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Drenaj natural al apei de ploaie</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Rezistență excelentă la vânt</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Spații interioare fără stâlpi intermediari</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    <span>Efecte acustice naturale</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Exemplu practic:</strong> Gara din Predeal folosește un paraboloid hiperbolic 
                  asimetric care acoperă o suprafață de peste 1000 m² cu grinzi drepte din beton.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Aesthetic Appeal */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Frumusețea Estetică și Impactul Visual
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <HiOutlineSun className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Efecte de Lumină și Umbră</h3>
              <p className="text-gray-700 leading-relaxed">
                Suprafețele curbate creează jocuri dinamice de lumină și umbră care se schimbă 
                pe parcursul zilei, oferind experiențe vizuale unice.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <HiOutlineHeart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Integrare cu Peisajul</h3>
              <p className="text-gray-700 leading-relaxed">
                Formele organice ale suprafețelor cuadrice se integrează natural cu mediul înconjurător, 
                creând o armonie între arhitectură și natură.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <HiOutlineEye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Impact Vizual Modern</h3>
              <p className="text-gray-700 leading-relaxed">
                Designul contemporani și formele geometrice sofisticate creează repere arhitecturale 
                distinctive care definesc identitatea urbană.
              </p>
            </motion.div>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Proprietăți Optice</h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Reflexia controlată a luminii naturale</li>
                <li>• Reducerea încălzirii solare excesive</li>
                <li>• Crearea de spații luminoase fără orbire</li>
                <li>• Efecte vizuale spectaculoase la apus și răsărit</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Beneficii Psihologice</h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Senzația de spațiu deschis și libertate</li>
                <li>• Reducerea stresului prin forme organice</li>
                <li>• Stimularea creativității și inspirației</li>
                <li>• Conexiune vizuală cu natura și cerul</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Engineering Benefits */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Beneficii Inginerești Detaliate
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Distribuția Încărcărilor</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Suprafețele dublu riglate permit o distribuție uniformă a încărcărilor, 
                  eliminând punctele de concentrare a tensiunilor.
                </p>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Principiul Fizic</h4>
                  <p className="text-blue-800 text-sm">
                    Forțele se transmit prin generatoarele rectilinii către punctele de sprijin, 
                    creând un sistem structural extrem de eficient.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Eficiența Materialelor</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Reducerea greutății</span>
                    <span className="text-green-600 font-semibold">30-40%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Economie de material</span>
                    <span className="text-green-600 font-semibold">25-35%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Reducerea costurilor</span>
                    <span className="text-green-600 font-semibold">20-30%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Rezistența Structurală</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>Rezistența la vânt:</strong> Forma aerodinamică reduce presiunea vântului</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>Stabilitatea seismică:</strong> Distribuția forțelor îmbunătățește comportamentul la cutremur</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>Durabilitatea:</strong> Reducerea punctelor de uzură și deteriorare</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-3">Studiu de Caz: Eficiența</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Analiza structurală a Turnului Portului Kobe arată că forma hiperboloidală 
                  permite susținerea unei încărcări de 2000 de tone cu doar 1200 de tone de oțel, 
                  comparativ cu 1800 de tone necesare pentru o structură cilindrică echivalentă.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl shadow-lg p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold mb-6">
            Explorează Aplicațiile Practice
          </h2>
          <p className="text-xl mb-8 text-green-100 max-w-3xl mx-auto">
            Descoperă cum aceste principii matematice și arhitecturale se materializează 
            în construcții reale din întreaga lume.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/studii-de-caz"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Vezi Studii de Caz
              <HiOutlineArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/matematica"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-colors duration-200"
            >
              Înțelege Matematica
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  )
} 