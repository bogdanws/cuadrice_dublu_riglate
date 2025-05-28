'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import EquationDisplay from '../components/EquationDisplay'
import dynamic from 'next/dynamic'
import { HiOutlineCheck, HiOutlineUsers, HiOutlineTemplate, HiOutlineChevronRight } from 'react-icons/hi'

// Lazy load 3D components
const HyperboloidViewer = dynamic(
  () => import('../components/HyperboloidViewer'),
  { ssr: false }
)

const ParaboloidViewer = dynamic(
  () => import('../components/ParaboloidViewer'),
  { ssr: false }
)

export default function MathematicsPage() {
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
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Fundamentele Matematice
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Suprafețele cuadrice dublu riglate reprezintă o clasă fascinantă de obiecte geometrice 
          cu proprietăți matematice remarcabile și aplicații practice în arhitectură și inginerie.
        </p>
      </motion.div>

      {/* Introduction to Doubly Ruled Surfaces */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ce sunt Suprafețele Dublu Riglate?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                O suprafață este considerată <strong>dublu riglată</strong> dacă prin fiecare punct 
                al său trec două drepte distincte care sunt în întregime conținute în acea suprafață.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Aceste drepte formează două familii distincte de <em>generatoare rectilinii</em>. 
                O caracteristică importantă este că oricare două generatoare rectilinii aparținând 
                aceleiași familii nu se intersectează și sunt necoplanare.
              </p>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Proprietate Fundamentală</h3>
                <p className="text-blue-800">
                  Oricare două generatoare din familii diferite sunt coplanare și se intersectează 
                  într-un singur punct, determinând planul tangent la suprafață în acel punct.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Exemple Principale</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>Hiperboloidul cu o pânză</strong> - utilizat în turnuri și structuri înalte</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span><strong>Paraboloidul hiperbolic</strong> - ideal pentru acoperișuri și structuri de tip &ldquo;șa&rdquo;</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Mathematical Significance */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold mb-6">Semnificația Matematică</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiOutlineCheck className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Construcție Simplă</h3>
              <p className="text-blue-100">
                Pot fi construite folosind doar drepte, facilitând realizarea în practică
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiOutlineUsers className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Eficiență Structurală</h3>
              <p className="text-blue-100">
                Distribuția optimă a forțelor prin generatoarele rectilinii
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiOutlineTemplate className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Frumusețe Geometrică</h3>
              <p className="text-blue-100">
                Forme elegante care combină rigoarea matematică cu estetica
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Main Topics */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Explorează Suprafețele Cuadrice
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hyperboloid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Hiperboloid cu o Pânză
              </h3>
              
              <EquationDisplay
                equation="\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1"
                displayMode={true}
                label="Ecuația canonică"
              />

              <p className="text-gray-700 mb-6 leading-relaxed">
                Hiperboloidul cu o pânză este o suprafață cuadrică definită prin ecuația de mai sus, 
                unde <em>a</em>, <em>b</em>, și <em>c</em> sunt parametrii care determină forma suprafeței.
              </p>

              <div className="mb-6">
                <HyperboloidViewer showRulings={true} animate={false} />
              </div>

              <div className="space-y-3 mb-6">
                <h4 className="font-semibold text-gray-900">Proprietăți Cheie:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Suprafață dublu riglată cu două familii de generatoare</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Secțiuni transversale sunt hiperbole sau elipse</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Utilizat în turnuri și structuri înalte</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/matematica#hiperboloid"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
              >
                Studiază Detaliat
                <HiOutlineChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Hyperbolic Paraboloid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Paraboloid Hiperbolic
              </h3>
              
              <EquationDisplay
                equation="\frac{x^2}{a^2} - \frac{y^2}{b^2} = z"
                displayMode={true}
                label="Ecuația standard (formă particulară)"
              />

              <p className="text-gray-700 mb-6 leading-relaxed">
                Paraboloidul hiperbolic, cunoscut și ca &ldquo;șa de cal&rdquo;, este o suprafață cuadrică 
                cu o formă caracteristică care îl face ideal pentru acoperișuri și structuri arhitecturale.
                <br />
                <span className="text-sm text-gray-600 italic">
                  Nota: Ecuația prezentată reprezintă o formă particulară a paraboloidului hiperbolic, 
                  unde coeficienții au fost normalizați pentru simplificare.
                </span>
              </p>

              <div className="mb-6">
                <ParaboloidViewer showRulings={true} animate={false} />
              </div>

              <div className="space-y-3 mb-6">
                <h4 className="font-semibold text-gray-900">Proprietăți Cheie:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Formă de &ldquo;șa de cal&rdquo; cu curbură negativă</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Secțiuni sunt parabole sau hiperbole</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Excelent pentru acoperișuri și structuri moderne</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/matematica#paraboloid"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200"
              >
                Studiază Detaliat
                <HiOutlineChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Detailed Sections */}
      <div className="space-y-16">
        {/* Hyperboloid Detailed Section */}
        <motion.section
          id="hiperboloid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="scroll-mt-20"
        >
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Hiperboloid cu o Pânză - Studiu Detaliat
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Definiție și Ecuație</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Hiperboloidul cu o pânză este locul geometric al punctelor din spațiu ale căror 
                    coordonate (x, y, z) satisfac ecuația canonică:
                  </p>
                  
                  <EquationDisplay
                    equation="\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1"
                    displayMode={true}
                    label="unde a, b, c sunt numere reale strict pozitive"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Generatoare Rectilinii</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Generatoarele rectilinii sunt o caracteristică a hiperboloidului cu o pânză. 
                    Pentru hiperboloidul cu ecuația canonică, această ecuație poate fi rescrisă sub forma:
                  </p>
                  
                  <EquationDisplay
                    equation="\frac{x^2}{a^2} - \frac{z^2}{c^2} = 1 - \frac{y^2}{b^2}"
                    displayMode={false}
                  />
                  
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Prin factorizare, obținem:
                  </p>
                  
                  <EquationDisplay
                    equation="\left(\frac{x}{a} - \frac{z}{c}\right)\left(\frac{x}{a} + \frac{z}{c}\right) = \left(1 - \frac{y}{b}\right)\left(1 + \frac{y}{b}\right)"
                    displayMode={false}
                  />
                  
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Din această relație se definesc două familii distincte de generatoare rectilinii. 
                    Fiecare punct de pe hiperboloidul cu o pânză este traversat de exact o dreaptă 
                    din fiecare dintre aceste două familii.
                  </p>

                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg border">
                      <p className="text-sm text-gray-600 mb-2"><strong>Prima familie de generatoare (g₁):</strong></p>
                      <EquationDisplay
                        equation="\begin{cases} \frac{x}{a} - \frac{z}{c} = \lambda \left(1 - \frac{y}{b}\right) \\ \frac{x}{a} + \frac{z}{c} = \frac{1}{\lambda} \left(1 + \frac{y}{b}\right) \end{cases}"
                        displayMode={false}
                        className='text-sm'
                      />
                      <p className="text-xs text-gray-500 mt-2">unde λ este un parametru real</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border">
                      <p className="text-sm text-gray-600 mb-2"><strong>A doua familie de generatoare (g₂):</strong></p>
                      <EquationDisplay
                        equation="\begin{cases} \frac{x}{a} - \frac{z}{c} = \mu \left(1 + \frac{y}{b}\right) \\ \frac{x}{a} + \frac{z}{c} = \frac{1}{\mu} \left(1 - \frac{y}{b}\right) \end{cases}"
                        displayMode={false}
                        className='text-sm'
                      />
                      <p className="text-xs text-gray-500 mt-2">unde μ este un parametru real</p>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mt-4">
                    <p className="text-blue-800 text-sm">
                      <strong>Proprietate importantă:</strong> Două generatoare din aceeași familie nu se intersectează, 
                      în timp ce o generatoare dintr-o familie intersectează întotdeauna o generatoare din 
                      cealaltă familie într-un singur punct.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Proprietăți Geometrice</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Prin fiecare punct trec exact două drepte conținute pe suprafață</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Secțiunile cu plane paralele cu xOy sunt elipse</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Secțiunile cu plane paralele cu xOz sau yOz sunt hiperbole</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Vizualizare Interactivă</h3>
                  <HyperboloidViewer showRulings={true} animate={true} />
                  <p className="text-sm text-gray-600 mt-2 text-center">
                    Modelul 3D interactiv - observă generatoarele rectilinii în roșu
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border">
                  <h4 className="font-semibold text-gray-900 mb-3">Aplicații Practice</h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Turnuri de răcire în centrale electrice</li>
                    <li>• Turnuri de observație și comunicații</li>
                    <li>• Structuri arhitecturale moderne</li>
                    <li>• Elemente decorative în construcții</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Paraboloid Detailed Section */}
        <motion.section
          id="paraboloid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="scroll-mt-20"
        >
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Paraboloid Hiperbolic - Studiu Detaliat
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Definiție și Ecuație</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Paraboloidul hiperbolic este o suprafață cuadrică definită prin ecuația:
                  </p>
                  
                  <EquationDisplay
                    equation="\frac{x^2}{a^2} - \frac{y^2}{b^2} = z"
                    displayMode={true}
                    label="Forma standard a paraboloidului hiperbolic"
                  />

                  <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg mt-4">
                    <p className="text-purple-800 text-sm">
                      <strong>Notă:</strong> Forma generală a paraboloidului hiperbolic este 
                      z = Ax² + By² unde A și B au semne opuse. Ecuația prezentată este o variantă 
                      specifică unde coeficienții au fost normalizați pentru a evidenția proprietățile geometrice.
                    </p>
                  </div>

                  <p className="text-gray-700 text-sm mt-4">
                    Această formă specifică i-a atras denumirea populară de &ldquo;șa de cal&rdquo; 
                    datorită asemănării cu o șă folosită în echitație. Punctul central al suprafeței 
                    este un punct de șa (saddle point), unde curbura este pozitivă într-o direcție 
                    și negativă în direcția perpendiculară.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Secțiuni Caracteristice</h3>
                  <div className="space-y-3">
                    <div className="bg-white p-4 rounded-lg border">
                      <p className="font-medium text-gray-900 mb-2">Secțiuni cu z = constant:</p>
                      <EquationDisplay
                        equation="\frac{x^2}{a^2} - \frac{y^2}{b^2} = k"
                        displayMode={false}
                      />
                      <p className="text-sm text-gray-600 mt-1">Hiperbole (pentru k ≠ 0)</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border">
                      <p className="font-medium text-gray-900 mb-2">Secțiuni cu x = constant:</p>
                      <EquationDisplay
                        equation="z = \frac{c^2}{a^2} - \frac{y^2}{b^2}"
                        displayMode={false}
                      />
                      <p className="text-sm text-gray-600 mt-1">Parabole cu vârful în sus</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Proprietăți Structurale</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Toate generatoarele dintr-o familie sunt paralele cu un plan director</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Facilitează utilizarea grinzilor drepte în construcție</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Distribuție optimă a încărcărilor pentru acoperișuri</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Vizualizare Interactivă</h3>
                  <ParaboloidViewer showRulings={true} animate={true} />
                  <p className="text-sm text-gray-600 text-center">
                    Modelul 3D interactiv - observă forma caracteristică de &ldquo;șa de cal&rdquo;
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border">
                  <h4 className="font-semibold text-gray-900 mb-3">Avantaje în Arhitectură</h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Acoperișuri cu forme estetice și complexe</li>
                    <li>• Construcție relativă ușoară cu grinzi drepte</li>
                    <li>• Rezistență structurală excelentă</li>
                    <li>• Efecte vizuale spectaculoase de lumină și umbră</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg border">
                  <h4 className="font-semibold text-gray-900 mb-3">Exemple Celebre</h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Gara din Predeal, România</li>
                    <li>• Scotiabank Saddledome, Calgary</li>
                    <li>• Palatul Sporturilor din Roma</li>
                    <li>• Diverse pavilioane și centre expoziționale</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
} 