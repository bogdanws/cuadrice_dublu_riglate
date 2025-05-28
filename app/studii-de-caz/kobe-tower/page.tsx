'use client';
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import EquationDisplay from '@/app/components/EquationDisplay'
import { FaMapMarkerAlt, FaCalendarAlt, FaUser, FaRuler, FaArrowRight, FaArrowLeft, FaBuilding, FaTools, FaInfoCircle, FaCheckCircle } from 'react-icons/fa'

export default function KobeTowerCaseStudyPage() {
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
            <li className="text-gray-900 font-medium">Turnul Portului Kobe</li>
          </ol>
        </nav>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-red-100 text-red-800 rounded-full mb-6">
            <span className="text-sm font-medium">Hiperboloid cu o Pânză</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Turnul Portului Kobe
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Un turn de observație iconic de 108 metri care exemplifică frumusețea 
            structurală a hiperboloidului, inspirat de tamburul tradițional japonez tsuzumi.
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
              <p className="text-gray-600">Kobe, Japonia</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaCalendarAlt className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Anul construcției</h3>
              <p className="text-gray-600">1963</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaUser className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Arhitect</h3>
              <p className="text-gray-600">Nikken Sekkei Company</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaRuler className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Înălțime</h3>
              <p className="text-gray-600">108 metri</p>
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
            Galerie Foto - Turnul Portului Kobe
          </h2>
          <p className="text-gray-700 mb-8 leading-relaxed">
            Explorați designul distinctiv al Turnului Portului Kobe, cu structura sa hiperboloidală inspirată 
            de instrumentul tradițional japonez tsuzumi.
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
                  src="/images/kobe-tower/exterior-day.jpg"
                  alt="Turnul Portului Kobe în timpul zilei"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Vedere exterioară de zi</p>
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
                  src="/images/kobe-tower/night-illuminated.jpg"
                  alt="Turnul iluminat noaptea"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Iluminare nocturnă</p>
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
                  src="/images/kobe-tower/structure-details.jpg"
                  alt="Detalii structurale hiperboloidale"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Detalii structurale</p>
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
                  src="/images/kobe-tower/port-context.jpg"
                  alt="Turnul în contextul portului Kobe"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Context portuar</p>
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
                  src="/images/kobe-tower/observation-deck.webp"
                  alt="Platforma de observație"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Platforma de observație</p>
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
                  src="/images/kobe-tower/cityscape-view.jpg"
                  alt="Vedere asupra orașului de pe turn"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Vedere panoramică</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Design Inspiration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Inspirația Designului
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
                <FaBuilding className="mr-3" />
                Tsuzumi - Tamburul Japonez
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Forma turnului este inspirată de <strong>tsuzumi</strong>, un tambur tradițional japonez 
                folosit în teatrul Noh și Kabuki. Această alegere simbolică reflectă profunda 
                conexiune dintre arhitectura modernă și tradițiile culturale japoneze.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Silueta caracteristică a tamburului, cu îngustarea la mijloc și lărgirea 
                către capete, se traduce perfect în forma matematică a hiperboloidului, 
                creând o structură recognoscibilă și plină de semnificație culturală.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-4 flex items-center">
                <FaTools className="mr-3" />
                Simbolismul Portuar
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Turnul servește ca un <strong>far modern</strong> pentru portul Kobe, 
                unul dintre cele mai importante porturi comerciale ale Japoniei. 
                Culoarea sa roșu-aprins îl face vizibil de la mare distanță, 
                ghidând navele către port.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Structura hiperboloidală oferă stabilitate excepțională împotriva 
                vânturilor puternice de la mare, în timp ce permite o vizibilitate 
                optimă din toate direcțiile.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Engineering Marvel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Inovația Inginerească
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4 flex items-center">
                <FaInfoCircle className="mr-3" />
                Avantajele Structurale ale Hiperboloidului
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-purple-50 rounded-xl p-6">
                  <h4 className="font-semibold text-purple-900 mb-3">Rezistența la Vânt</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Forma hiperboloidală reduce dramatic rezistența la vânt 
                    comparativ cu structurile cilindrice sau conice, 
                    fiind crucială pentru stabilitatea într-un mediu costier.
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-semibold text-blue-900 mb-3">Economia de Material</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Suprafața riglată permite utilizarea elementelor structurale 
                    drepte, reducând costurile de fabricație și simplificând 
                    procesul de construcție.
                  </p>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h4 className="font-semibold text-green-900 mb-3">Stabilitatea Seismică</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    În Japonia, predispusă la cutremure, forma hiperboloidală 
                    oferă flexibilitate structurală și distribuție optimă 
                    a forțelor seismice.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <FaCheckCircle className="text-red-600 mr-3" />
                Caracteristici Tehnice
              </h3>
              <ul className="grid md:grid-cols-2 gap-2 text-gray-700 text-sm">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Înălțime totală:</strong> 108 metri</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Diametru maxim:</strong> 28 metri (la bază și vârf)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Diametru minim:</strong> 15 metri (la mijloc)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Material principal:</strong> Oțel structural vopsit în roșu</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Platforme de observație:</strong> 3 niveluri (75m, 90m, 100m)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Capacitate:</strong> 200 persoane simultan</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Historical Context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Contextul Istoric al Portului Kobe
          </h2>

          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Portul Kobe a fost unul dintre primele porturi japoneze deschise comerțului international 
              în 1868, marcând începutul erei moderne a Japoniei. Turnul a fost construit în 1963 
              pentru a sărbători <strong>centenarul deschiderii portului</strong> și a deveni 
              un simbol al progresului economic japonez.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                  <FaBuilding className="mr-3" />
                  Dezvoltarea Portului
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><strong>1868:</strong> Deschiderea portului pentru comerțul internațional</li>
                  <li><strong>1872:</strong> Primul vapor cu aburi străin în port</li>
                  <li><strong>1950s:</strong> Reconstrucția după Al Doilea Război Mondial</li>
                  <li><strong>1963:</strong> Inaugurarea Turnului Portului</li>
                  <li><strong>1995:</strong> Reconstrucția după cutremurul din Hanshin</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
                  <FaBuilding className="mr-3" />
                  Importanța Turistică
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><strong>Vizitatori anual:</strong> Peste 1 milion</li>
                  <li><strong>Panorama de 360°:</strong> Vezi munții și marea</li>
                  <li><strong>Iluminare nocturnă:</strong> 7.040 LED-uri colorate</li>
                  <li><strong>Restaurant rotativ:</strong> La 90 metri înălțime</li>
                  <li><strong>Evenimente speciale:</strong> Spectacole de lumini</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Renovarea și Modernizarea
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                După cutremurul devastator din Hanshin din 1995, care a afectat grav regiunea Kobe, 
                turnul a fost renovat și consolidat structural. Sistemul de iluminare a fost 
                modernizat cu tehnologie LED în 2010, transformând turnul într-un spectacol 
                de lumini nocturn.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Turnul servește astăzi nu doar ca punct de observație, ci și ca simbol 
                al rezilienței și renașterii orașului Kobe după dezastre naturale.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tourist Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Informații pentru Vizitatori
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-4">
                Platformele de Observație
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li><strong>Nivelul 1 (75m):</strong> Vedere panoramică generală</li>
                <li><strong>Nivelul 2 (90m):</strong> Restaurant rotativ</li>
                <li><strong>Nivelul 3 (100m):</strong> Platforma superioară</li>
                <li><strong>Vedere:</strong> Portul Kobe, Marea Inland, Munții Rokko</li>
              </ul>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-4">
                Facilități și Servicii
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li><strong>Lift de viteză mare:</strong> Până la 100m în 40 secunde</li>
                <li><strong>Restaurant:</strong> Bucătărie japoneză și internațională</li>
                <li><strong>Magazin de suveniruri:</strong> Produse locale Kobe</li>
                <li><strong>Acces:</strong> Persoane cu dizabilități</li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-purple-800 mb-4">
                Spectacolul de Lumini
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li><strong>LED-uri:</strong> 7.040 puncte luminoase</li>
                <li><strong>Culori:</strong> Peste 40 combinații</li>
                <li><strong>Teme sezoniere:</strong> Crăciun, Anul Nou, sakura</li>
                <li><strong>Program:</strong> Daily sunset până la 24:00</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl shadow-xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-6">
            Simbolul Modern al Japoniei
          </h2>
          <p className="text-xl leading-relaxed mb-6 opacity-90">
            Turnul Portului Kobe demonstrează perfect cum principiile matematice ale hiperboloidului 
            pot fi aplicate pentru a crea structuri care îmbină funcționalitatea cu frumusețea, 
            respectând în același timp tradițiile culturale locale.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/studii-de-caz/sagrada-familia" 
              className="inline-flex items-center px-6 py-3 bg-white text-red-600 rounded-full font-semibold hover:bg-red-50 transition-colors"
            >
              <FaArrowLeft className="w-4 h-4 mr-2" />
              <span>Studiul Anterior: Sagrada Família</span>
            </Link>
            <Link 
              href="/studii-de-caz/saddledome" 
              className="inline-flex items-center px-6 py-3 bg-white text-red-600 rounded-full font-semibold hover:bg-red-50 transition-colors"
            >
              <span>Următorul Studiu: Saddledome</span>
              <FaArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link 
              href="/matematica" 
              className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-red-600 transition-colors"
            >
              <span>Explorează Matematica</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
} 