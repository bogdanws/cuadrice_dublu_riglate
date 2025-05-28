'use client';
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import EquationDisplay from '@/app/components/EquationDisplay'
import { FaMapMarkerAlt, FaCalendarAlt, FaUser, FaRuler, FaArrowRight, FaArrowLeft, FaChurch, FaTools, FaInfoCircle, FaCheckCircle } from 'react-icons/fa'

export default function SagradaFamiliaCaseStudyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-gray-600">
            <li><Link href="/" className="hover:text-blue-600">Acasă</Link></li>
            <li className="text-gray-400">/</li>
            <li><Link href="/studii-de-caz" className="hover:text-blue-600">Studii de Caz</Link></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium">Sagrada Família</li>
          </ol>
        </nav>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full mb-6">
            <span className="text-sm font-medium">Hiperboloid cu o Pânză</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Sagrada Família
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Capodopera lui Antoni Gaudí - o basilică extraordinară care utilizează 
            hiperboloide și alte suprafețe riglate pentru a crea o arhitectură unică în lume.
          </p>
        </motion.div>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Informații Generale</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaMapMarkerAlt className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Locație</h3>
              <p className="text-gray-600">Barcelona, Spania</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaCalendarAlt className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Perioada</h3>
              <p className="text-gray-600">1882-prezent</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaUser className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Arhitect</h3>
              <p className="text-gray-600">Antoni Gaudí</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaRuler className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Înălțime</h3>
              <p className="text-gray-600">172,5 m (finalizare)</p>
            </div>
          </div>
        </motion.div>

        {/* Photo Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Galerie Foto - Sagrada Família
          </h2>
          <p className="text-gray-700 mb-8 leading-relaxed">
            Explorați detaliile architecturale spectaculoase ale Sagradei Família, cu structurile hiperboloidale complexe 
            care definesc viziunea unică a lui Antoni Gaudí.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/sagrada-familia/nativity-facade.jpg"
                  alt="Fațada Nașterii cu detalii hiperboloidale"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Fațada Nașterii</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/sagrada-familia/interior-columns.jpg"
                  alt="Coloanele hiperboloidale din interior"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Coloanele hiperboloidale</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/sagrada-familia/vaulted-ceiling.jpg"
                  alt="Bolțile cu forme hiperboloidale"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Bolțile hiperboloidale</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/sagrada-familia/towers-exterior.jpg"
                  alt="Turnurile cu structuri hiperboloidale"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Turnurile hiperboloidale</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/sagrada-familia/passion-facade.avif"
                  alt="Fațada Patimilor cu geometrie complexă"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Fațada Patimilor</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/sagrada-familia/stained-glass.png"
                  alt="Ferestrele cu vitralii și forme hiperboloidale"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Vitraliile și geometria</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Gaudí's Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Viziunea lui Antoni Gaudí
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
                <FaChurch className="mr-3" />
                Conceptul Arhitectural
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Gaudí a conceput Sagrada Família ca o <strong>"Biblie de piatră"</strong>, 
                unde fiecare element arhitectural să povestească din Evanghelii. 
                Utilizarea suprafețelor dublu riglate nu a fost doar o alegere estetică, 
                ci o manifestare a principiilor geometrice divine.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Arhitectul catalan a studiat intensiv formele din natură - 
                copacii, florile, cochiliile - observând că acestea folosesc 
                în mod natural suprafețe riglate pentru a obține rezistență maximă cu material minim.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-4 flex items-center">
                <FaTools className="mr-3" />
                Inovația Tehnică
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Gaudí a dezvoltat un sistem revoluționar de calculare a forțelor 
                folosind <strong>modele de sfoară și greutăți</strong>. Această metodă 
                i-a permis să determine forma optimă a bolților și să elimine 
                necesitatea contraforturilor clasice.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Hiperboloidele și paraboloidele hiperbolice permit distribuția 
                naturală a greutății și oferă stabilitate structurală superioară, 
                în timp ce creează spații luminoase și armonioase.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Geometric Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Elementele Geometrice ale Basilicii
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4 flex items-center">
                <FaInfoCircle className="mr-3" />
                Aplicații ale Hiperboloidelor
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-purple-50 rounded-xl p-6">
                  <h4 className="font-semibold text-purple-900 mb-3">Coloanele</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Coloanele principale folosesc forme hiperboloidale pentru 
                    a distribui optimal greutatea bolților superioare, 
                    ramificându-se ca copacii către tavan.
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-semibold text-blue-900 mb-3">Bolțile</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Bolțile navei centrale utilizează intersecții de hiperboloide 
                    pentru a crea spații vaste fără suport intermediar, 
                    permițând pătrunderea naturală a luminii.
                  </p>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h4 className="font-semibold text-green-900 mb-3">Ferestrele</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Deschiderile ferestrelor sunt încadrate de suprafețe hiperboloidale 
                    care creează efecte de lumină și umbră dramatice, 
                    întărind simbolismul religios.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <FaCheckCircle className="text-orange-600 mr-3" />
                Avantaje Structurale
              </h3>
              <ul className="grid md:grid-cols-2 gap-2 text-gray-700 text-sm">
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span><strong>Autoportanță:</strong> Eliminarea contraforturilor clasice</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span><strong>Distribuția forțelor:</strong> Transferul natural al greutății</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span><strong>Lumina naturală:</strong> Maximizarea deschiderilor</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span><strong>Acustică optimă:</strong> Forme care îmbunătățesc sunetul</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span><strong>Economia de material:</strong> Rezistență maximă cu grosime minimă</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 mr-2 mt-1">•</span>
                  <span><strong>Flexibilitate designului:</strong> Adaptarea la forme complexe</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Construction Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Progresul Construcției (1882-prezent)
          </h2>

          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Construcția Sagradei Família a început în 1882 și continuă și astăzi, 
              fiind un proiect care traversează generații de arhitecți și ingineri. 
              <strong>Finalizarea este planificată pentru 2026</strong>, marcând 
              centenarul morții lui Gaudí.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-4">
                  Epoca Gaudí (1882-1926)
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><strong>1882-1893:</strong> Cripta și absida</li>
                  <li><strong>1894-1930:</strong> Fațada Nașterii</li>
                  <li><strong>1903-1926:</strong> Prima școală Sagrada Família</li>
                  <li><strong>1925:</strong> Primul turn finalizat (Sant Bartomeu)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-4">
                  Era Modernă (1952-prezent)
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><strong>1954-1977:</strong> Fațada Patimilor</li>
                  <li><strong>2000-2010:</strong> Nava centrală și bolțile</li>
                  <li><strong>2010:</strong> Consacrare de către Papa Benedict XVI</li>
                  <li><strong>2019-2026:</strong> Finalizarea turnurilor și Fațadei Gloriei</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Tehnologia Modernă în Construcție
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                În prezent, construcția beneficiază de tehnologii avansate pentru 
                a realiza viziunea complexă a lui Gaudí. Modelarea 3D computerizată 
                și tăierea cu laser permit realizarea precisă a suprafețelor riglate.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Echipele moderne folosesc parametrii matematici exacti ai hiperboloidelor 
                și paraboloidelor hiperbolice pentru a crea piese de piatră care se 
                îmbină perfect în geometria complexă a basilicii.
              </p>
            </div>
          </div>
        </motion.div>

        {/* World Heritage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Patrimoniul Mondial UNESCO
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-4">
                Recunoașterea Internațională
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                În 2005, UNESCO a inclus Sagrada Família pe lista Patrimoniului 
                Mondial, recunoscând valoarea sa arhitecturală și culturală excepțională. 
                Este considerată capodopera lui Antoni Gaudí.
              </p>
            </div>

            <div className="bg-red-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-red-800 mb-4">
                Impact Cultural
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Basilica atrage anual peste 4,5 milioane de vizitatori, 
                devenind unul dintre cele mai fotografiate monumente din lume. 
                Influența sa asupra arhitecturii moderne este incomensurabilă.
              </p>
            </div>

            <div className="bg-indigo-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-indigo-800 mb-4">
                Cercetarea Științifică
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Sagrada Família servește ca laborator pentru studiul aplicării 
                geometriei în arhitectură, inspirând generații de matematicieni 
                și arhitecți în înțelegerea suprafețelor riglate.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-6">
            Moștenirea Matematică a lui Gaudí
          </h2>
          <p className="text-xl leading-relaxed mb-6 opacity-90">
            Sagrada Família demonstrează că matematica și arta nu sunt domenii separate, 
            ci se întrepătrund pentru a crea opere de o frumusețe și complexitate extraordinară. 
            Viziunea lui Gaudí continuă să inspire arhitectura contemporană.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/studii-de-caz/predeal" 
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition-colors"
            >
              <FaArrowLeft className="w-4 h-4 mr-2" />
              <span>Studiul Anterior: Predeal</span>
            </Link>
            <Link 
              href="/studii-de-caz/kobe-tower" 
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition-colors"
            >
              <span>Următorul Studiu: Kobe Tower</span>
              <FaArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link 
              href="/matematica" 
              className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition-colors"
            >
              <span>Explorează Matematica</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
} 