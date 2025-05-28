'use client';
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import EquationDisplay from '@/app/components/EquationDisplay'
import { useState } from 'react'

export default function PredealCaseStudyPage() {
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
            <li className="text-gray-900 font-medium">Gara din Predeal</li>
          </ol>
        </nav>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full mb-6">
            <span className="text-sm font-medium">Paraboloid Hiperbolic</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Gara din Predeal
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Un exemplu remarcabil de experimentare cu suprafețele dublu riglate în arhitectura românească 
            din anii 1960, demonstrând integrarea armonioasă a principiilor matematice avansate cu specificul local.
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
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">Locație</h3>
              <p className="text-gray-600">Predeal, Brașov, România</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">Perioada</h3>
              <p className="text-gray-600">1966-1968</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">Arhitecți</h3>
              <p className="text-gray-600">Irina Rosetti, Ilie Dumitrescu</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0h2M7 3h10M9 10h6" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">Altitudine</h3>
              <p className="text-gray-600">1.032 m (cel mai înalt punct CFR)</p>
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
            Galerie Foto - Gara din Predeal
          </h2>
          <p className="text-gray-700 mb-8 leading-relaxed">
            Explorați aspectul spectaculos al gării din Predeal, cu acoperișul său distinctiv în formă de paraboloid hiperbolic.
            Această construcție emblematică demonstrează frumusețea matematicii aplicate în arhitectură.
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
                  src="/images/predeal/exterior-main.jpg"
                  alt="Vedere exterioară principală a gării din Predeal"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Vedere exterioară principală</p>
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
                  src="/images/predeal/roof-detail.jpg"
                  alt="Detaliu al acoperișului paraboloid hiperbolic"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Schița acoperișului</p>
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
                  src="/images/predeal/interior-main.jpg"
                  alt="Interior al gării cu structura vizibilă"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Interiorul gării</p>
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
                  src="/images/predeal/structural-beams.jpg"
                  alt="Grinzile structurale drepte ale paraboloidului"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Grinzile structurale</p>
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
                  src="/images/predeal/mountain-context.jpg"
                  alt="Gara în contextul muntos al Predealului"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Context muntos al Predealului</p>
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
                  src="/images/predeal/winter-view.png"
                  alt="Gara din Predeal iarna"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center">Aspectul de iarnă</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Historical Context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Context Istoric și Geografic
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-blue-800 mb-4">
                Importanța Strategică
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Gara din Predeal se află la <strong>1.032 metri altitudine</strong>, fiind 
                cel mai înalt punct din întreaga rețea CFR. Această poziție strategică 
                face din Predeal un nod feroviar esențial pentru legătura între 
                Transilvania și Muntenia.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Linia ferată Brașov-Predeal a fost construită între 1876-1879, în urma unei 
                convenții între România și Austro-Ungaria, marcând un moment istoric în 
                dezvoltarea infrastructurii feroviare românești.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-green-800 mb-4">
                Provocări Tehnice
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Traseul feroviar Brașov-Predeal prezintă <strong>declivitatea maximă de 2,5%</strong> 
                și <strong>raza minimă de curbură de 275 m</strong>, făcând din această secțiune 
                una dintre cele mai dificile din punct de vedere tehnic din rețeaua CFR.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Între Timișul de Sus și Predeal, linia traversează două tuneluri: 
                Tunelul Mare (937 m) și Tunelul Mic (104 m), construite între 1876-1878.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Architectural Innovation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Inovația Arhitecturală
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4">
                Designul Paraboloidului Hiperbolic
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Proiectul a fost realizat de <strong>arhitecții Irina Rosetti și Ilie Dumitrescu</strong>, 
                cu inginerii <strong>Mircea Mihăilescu și Ildikó Bucur Horváth</strong>. Studiile pentru 
                forma acoperișului au început în toamna anului 1966, iar clădirea a fost inaugurată în 1968.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Elementul compozițional principal este <strong>acoperișul în formă de paraboloid hiperbolic asimetric</strong>, 
                acoperind un plan romboidal. Această alegere nu a fost doar estetică - forma paraboloidului hiperbolic 
                permite construirea unei învelitori subțiri de beton folosind exclusiv grinzi drepte.
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Context Internațional
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Gara din Predeal face parte dintr-o <strong>tendință globală de experimentare cu pânze subțiri de beton</strong> 
                din anii 1960, promovată prin IASS (International Association for Shell and Spatial Structures), 
                înființată în 1959.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span><strong>Proiecte similare:</strong> Gara Ochota din Varșovia, pavilionul izvorului 24 din Olănești</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span><strong>Structură riglată:</strong> Folosirea exclusivă a grinzilor drepte simplifică construcția</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span><strong>Expresie plastică nouă:</strong> Specifică unei stațiuni turistice de munte</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Technical Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Specificații Tehnice
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Infrastructura Feroviară
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li><strong>Lungime totală:</strong> 26,9 km (Brașov-Predeal)</li>
                <li><strong>Tip linie:</strong> Dublă, electrificată</li>
                <li><strong>Declivitate max:</strong> 2,5%</li>
                <li><strong>Rezistență caract.:</strong> 2,8%</li>
                <li><strong>Raza min. curbă:</strong> 275 m</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Structura Gării
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li><strong>Altitudine:</strong> 1.032 m (cel mai înalt punct CFR)</li>
                <li><strong>Tip acoperământ:</strong> Paraboloid hiperbolic asimetric</li>
                <li><strong>Material:</strong> Învelitoare subțire de beton</li>
                <li><strong>Plan:</strong> Romboidal</li>
                <li><strong>Anul construcției:</strong> 1966-1968</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Context Geographic
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li><strong>Munți înconjurători:</strong> Postăvaru, Piatra Mare</li>
                <li><strong>Valea:</strong> Valea Timișului</li>
                <li><strong>Râu:</strong> Izvoarele Prahova</li>
                <li><strong>Status:</strong> Stațiune turistică de munte</li>
                <li><strong>Importanță:</strong> Nod feroviar strategic</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Significance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-6">
            Semnificația în Arhitectura Românească
          </h2>
          <p className="text-xl leading-relaxed mb-6 opacity-90">
            Gara din Predeal reprezintă un moment de referință în arhitectura modernistă românească, 
            demonstrând cum principiile matematice pot fi aplicate pentru a crea structuri 
            funcționale și estetice care se integrează armonios în peisajul natural și se 
            înscriu în tendințele internaționale ale epocii.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/studii-de-caz/sagrada-familia" 
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition-colors"
            >
              <span>Următorul Studiu: Sagrada Família</span>
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link 
              href="/matematica" 
              className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              <span>Explorează Matematica</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
} 