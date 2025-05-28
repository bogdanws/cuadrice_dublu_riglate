'use client';
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import EquationDisplay from '@/app/components/EquationDisplay'
import { FaMapMarkerAlt, FaCalendarAlt, FaUser, FaRuler, FaArrowRight, FaArrowLeft, FaHockeyPuck, FaBuilding, FaInfoCircle, FaCheckCircle } from 'react-icons/fa'

export default function SaddledomeCaseStudyPage() {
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
            <li className="text-gray-900 font-medium">Scotiabank Saddledome</li>
          </ol>
        </nav>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full mb-6">
            <span className="text-sm font-medium">Paraboloid Hiperbolic</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Scotiabank Saddledome
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Arena sportivă emblematică din Calgary cu acoperișul iconic în formă de 
            paraboloid hiperbolic, cunoscut pentru designul său distinctiv inspirat de șeaua calului.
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
              <p className="text-gray-600">Calgary, Alberta, Canada</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaCalendarAlt className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Inaugurare</h3>
              <p className="text-gray-600">15 octombrie 1983</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaUser className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Arhitecți</h3>
              <p className="text-gray-600">Graham McCourt Architects</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaBuilding className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Capacitate</h3>
              <p className="text-gray-600">19.289 spectatori</p>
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
            Galerie Foto - Scotiabank Saddledome
          </h2>
          <p className="text-gray-700 mb-8 leading-relaxed">
            Explorați designul iconic al Saddledome-ului, cu acoperișul său distinctiv în formă de paraboloid hiperbolic
            care a devenit simbolul orașului Calgary.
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
                  src="/images/saddledome/exterior-iconic.jpg"
                  alt="Vedere exterioară iconică a Saddledome-ului"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Aspect exterior</p>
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
                  src="/images/saddledome/roof-structure.jpg"
                  alt="Structura acoperișului paraboloid hiperbolic"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Structura acoperișului</p>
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
                  src="/images/saddledome/interior-arena.avif"
                  alt="Interior arenei în timpul unui meci"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Interiorul arenei</p>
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
                  src="/images/saddledome/calgary-skyline.jpg"
                  alt="Saddledome în skyline-ul Calgary"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Skyline-ul Calgary</p>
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
                  src="/images/saddledome/construction-phase.jpg"
                  alt="Faza de construcție a acoperișului"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Faza de construcție</p>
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
                  src="/images/saddledome/night-lights.jpg"
                  alt="Saddledome iluminat noaptea"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Iluminare nocturnă</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Design Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Filosofia Designului
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
                <FaHockeyPuck className="mr-3" />
                Inspirația "Șeii de Cal"
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Numele <strong>"Saddledome"</strong> (Cupola-Șa) derivă din forma distinctivă 
                a acoperișului care seamănă cu o șea de cal. Această formă nu este doar 
                estetică - ea reprezintă soluția matematică optimă pentru acoperirea 
                unei arene de hockey fără coloane de susținere interioare.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Paraboloidul hiperbolic permite ca acoperișul să se înalțe dramatic 
                la capete și să coboare elegant la mijloc, creând o siluetă iconică 
                care a devenit simbolul orașului Calgary.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-4 flex items-center">
                <FaInfoCircle className="mr-3" />
                Adaptarea la Clima Canadiană
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Designul acoperișului nu este doar estetic - el este optimizat pentru 
                <strong>condițiile climatice extreme ale Calgary</strong>. Forma curbată 
                permite evacuarea eficientă a zăpezii și rezistența la vânturile puternice 
                ale Chinook-ului canadian.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Structura hiperboloidală distribuie uniform încărcăturile de zăpadă 
                și vânt, reducând stresul asupra materialelor și asigurând durabilitatea 
                pe termen lung în condiții meteorologice dificile.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Engineering Achievement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Realizarea Inginerească
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4 flex items-center">
                <FaInfoCircle className="mr-3" />
                Inovații Structurale
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-purple-50 rounded-xl p-6">
                  <h4 className="font-semibold text-purple-900 mb-3">Spațiu Liber</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Acoperișul în formă de paraboloid hiperbolic acoperă 
                    o suprafață de peste 20.000 m² fără nici o coloană 
                    de susținere interioară, oferind vizibilitate perfectă.
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-semibold text-blue-900 mb-3">Construcție Riglată</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Structura folosește exclusiv grinzi drepte dispuse 
                    în două familii de rigle, simplificând fabricația 
                    și reducând costurile de construcție.
                  </p>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h4 className="font-semibold text-green-900 mb-3">Eficiența Termică</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Forma curbată optimizează circulația aerului și 
                    reduce consumul energetic pentru încălzire și 
                    răcire, fiind crucial pentru o arenă de hockey.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <FaCheckCircle className="text-red-600 mr-3" />
                Specificații Tehnice
              </h3>
              <ul className="grid md:grid-cols-2 gap-2 text-gray-700 text-sm">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Suprafața acoperită:</strong> 20.236 m²</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Înălțimea maximă:</strong> 41 metri (la extremități)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Înălțimea minimă:</strong> 26 metri (la centru)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Lungimea:</strong> 200 metri</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Lățimea:</strong> 125 metri</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2 mt-1">•</span>
                  <span><strong>Material principal:</strong> Beton precomprimat și oțel</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Olympic Legacy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Moștenirea Olimpică
          </h2>

          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Saddledome a fost construit special pentru <strong>Jocurile Olimpice de Iarnă 
              din 1988 de la Calgary</strong>, devenind o piesă centrală a evenimentului. 
              Arena a găzduit competițiile de hockey pe gheață și patinaj artistic, 
              fiind martora unor momente istorice ale sportului olimpic.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                  <FaInfoCircle className="mr-3" />
                  Realizări Olimpice
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><strong>1988:</strong> Arena principală pentru hockey și patinaj artistic</li>
                  <li><strong>Capacitate olimpică:</strong> 20.016 spectatori</li>
                  <li><strong>Finale memorabile:</strong> URSS vs. Finlanda (hockey bărbați)</li>
                  <li><strong>Recorduri mondiale:</strong> Stabilite în patinaj artistic</li>
                  <li><strong>Transmisiuni TV:</strong> Urmărite de peste 2 miliarde de oameni</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
                  <FaHockeyPuck className="mr-3" />
                  Era Post-Olimpică
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><strong>1988-prezent:</strong> Arena oficială Calgary Flames (NHL)</li>
                  <li><strong>Meciuri Stanley Cup:</strong> 1989, 2004 (finale)</li>
                  <li><strong>Concerte majore:</strong> Peste 100 de artiști internaționali</li>
                  <li><strong>Evenimente speciale:</strong> Wrestling, baschet, spectacole</li>
                  <li><strong>Renovări:</strong> 2015-2016 (modernizare completă)</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Impactul asupra Arhitecturii Sportive
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                Succesul Saddledome a inspirat utilizarea paraboloidelor hiperbolice 
                în numeroase alte arene sportive din întreaga lume. Designul său inovator 
                a demonstrat că matematica avansată poate crea spații funcționale 
                și estetice pentru sport și divertisment.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Arena a devenit un model pentru arhitectura sportivă contemporană, 
                influențând designul stadionurilor și arenelor construite pentru 
                evenimente majore precum Jocurile Olimpice și Campionatele Mondiale.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl shadow-xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-6">
            Un Exemplu de Excelență în Arhitectura Sportivă
          </h2>
          <p className="text-xl leading-relaxed mb-6 opacity-90">
            Scotiabank Saddledome demonstrează cum aplicarea principiilor matematice 
            poate crea structuri iconice care servesc generații de sportivi și fani. 
            Paraboloidul hiperbolic nu este doar o formă frumoasă - este o soluție 
            inginerească elegantă pentru provocările arhitecturale complexe.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/studii-de-caz/kobe-tower" 
              className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 rounded-full font-semibold hover:bg-indigo-50 transition-colors"
            >
              <FaArrowLeft className="w-4 h-4 mr-2" />
              <span>Studiul Anterior: Kobe Tower</span>
            </Link>
            <Link 
              href="/studii-de-caz" 
              className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 rounded-full font-semibold hover:bg-indigo-50 transition-colors"
            >
              <span>Toate Studiile de Caz</span>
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