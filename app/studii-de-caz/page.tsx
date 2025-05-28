'use client';
import Link from 'next/link'
import { motion } from 'framer-motion'

const caseStudies = [
	{
		id: 'predeal',
		title: 'Gara din Predeal',
		subtitle: 'România, 1966-1968',
		description: 'Acoperișul în formă de paraboloid hiperbolic asimetric care definește această stațiune turistică de munte, proiectat de arhitecții Irina Rosetti și Ilie Dumitrescu.',
		surface: 'Paraboloid Hiperbolic',
		architects: 'Irina Rosetti, Ilie Dumitrescu',
		year: '1966-1968',
		image: 'https://romd.socialistmodernism.com/wp-content/uploads/2018/11/DSCF1319.jpg',
		href: '/studii-de-caz/predeal'
	},
	{
		id: 'sagrada-familia',
		title: 'Sagrada Família',
		subtitle: 'Barcelona, Spania',
		description: 'Basilica lui Antoni Gaudí cu structuri hiperboloidale complexe în bolți, feronerie și turnuri.',
		surface: 'Hiperboloid cu o Pânză',
		architects: 'Antoni Gaudí',
		year: '1882-prezent',
		image: 'https://scontent.fotp3-2.fna.fbcdn.net/v/t39.30808-6/464205706_8524323644270837_2799050103947382528_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=0b6b33&_nc_ohc=jzKRn7THJb4Q7kNvwG6VdWw&_nc_oc=Adm4j5vbxw0S-W6MWYMirzHZDNBa0wXv0up1HRtuBCnfclShuTmqpzKXcCFDZpgY4tz8jND8mnAzftbR3w9SdY6q&_nc_zt=23&_nc_ht=scontent.fotp3-2.fna&_nc_gid=DPx6H74OMq3nqrq09i3mww&oh=00_AfK2vOtsiWkppIzsfEbYrMY3R0YzIWlx2bGX2XXHjOEn_Q&oe=683CF126',
		href: '/studii-de-caz/sagrada-familia'
	},
	{
		id: 'kobe-tower',
		title: 'Turnul Portului Kobe',
		subtitle: 'Japonia',
		description: 'Turn de observație de 108 metri cu structură hiperboloidală inspirată de tamburul tradițional japonez tsuzumi.',
		surface: 'Hiperboloid cu o Pânză',
		architects: 'Nikken Sekkei Company',
		year: '1963',
		image: 'https://thumbs.dreamstime.com/b/japan-kobe-april-port-tower-unusual-hyperboloid-tower-m-tall-s-main-tourism-attraction-48027125.jpg',
		href: '/studii-de-caz/kobe-tower'
	},
	{
		id: 'saddledome',
		title: 'Scotiabank Saddledome',
		subtitle: 'Calgary, Canada',
		description: 'Arenă sportivă cu acoperișul iconic în formă de paraboloid hiperbolic, cunoscută pentru designul său distinctiv.',
		surface: 'Paraboloid Hiperbolic',
		architects: 'Graham McCourt Architects',
		year: '1983',
		image: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/2020_Calgary_Saddledome.jpg',
		href: '/studii-de-caz/saddledome'
	}
]

export default function StudiiDeCazPage() {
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
					<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
						Studii de Caz
					</span>
				</h1>
				<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
					Explorați exemple concrete de aplicare a suprafețelor dublu riglate în arhitectura modernă.
					De la gara din Predeal la Sagrada Família, descoperim cum aceste forme matematice devin realitate construită.
				</p>
			</motion.div>

			{/* Introduction */}
			<motion.section
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				viewport={{ once: true }}
				className="mb-16"
			>
				<div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
					<h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
						Aplicații Reale ale Cuadricelor Dublu Riglate
					</h2>
					<div className="grid md:grid-cols-2 gap-8">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.1 }}
							viewport={{ once: true }}
						>
							<h3 className="text-xl font-semibold text-blue-800 mb-4">
								Paraboloide Hiperbolice
							</h3>
							<p className="text-gray-700 leading-relaxed">
								Cunoscute popular ca "șei de cal", aceste suprafețe oferă soluții elegante
								pentru acoperișuri și structuri care necesită forme complexe dar constructibile
								cu grinzi drepte.
							</p>
							<div className="mt-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
								<p className="text-blue-800 text-sm">
									<strong>Avantaj principal:</strong> Construcție cu elemente prefabricate standard și
									distribuție optimă a încărcărilor pentru acoperișuri mari.
								</p>
							</div>
						</motion.div>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.2 }}
							viewport={{ once: true }}
						>
							<h3 className="text-xl font-semibold text-green-800 mb-4">
								Hiperboloide cu o Pânză
							</h3>
							<p className="text-gray-700 leading-relaxed">
								Structuri ideale pentru turnuri și coloane de înălțime mare, oferind
								rezistență structurală superioară și distribuție eficientă a forțelor.
							</p>
							<div className="mt-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
								<p className="text-green-800 text-sm">
									<strong>Avantaj principal:</strong> Stabilitate structurală excelentă pentru
									construcții înalte și rezistență superioară la vânt.
								</p>
							</div>
						</motion.div>
					</div>
				</div>
			</motion.section>

			{/* Case Studies Grid */}
			<motion.section
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				viewport={{ once: true }}
				className="mb-16"
			>
				<h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
					Exemple din Arhitectura Mondială
				</h2>

				<div className="grid md:grid-cols-2 gap-8">
					{caseStudies.map((study, index) => (
						<motion.div
							key={study.id}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
							viewport={{ once: true }}
						>
							<Link href={study.href} className="group block">
								<div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1">
									{/* Image */}
									<div className="w-full h-64 relative overflow-hidden">
										<img
											src={study.image}
											alt={`Imagine: ${study.title}`}
											className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
										/>
										{/* Surface type badge */}
										<div className="absolute top-4 left-4 z-10">
											<span className={`px-3 py-1 rounded-full text-sm font-medium ${
												study.surface.includes('Paraboloid')
													? 'bg-blue-100 text-blue-800 border border-blue-200'
													: 'bg-green-100 text-green-800 border border-green-200'
											}`}>
												{study.surface}
											</span>
										</div>
									</div>

									<div className="p-8">
										<h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
											{study.title}
										</h3>
										<p className="text-purple-600 font-medium mb-4">{study.subtitle}</p>
										<p className="text-gray-700 mb-6 leading-relaxed">
											{study.description}
										</p>

										<div className="space-y-3 text-sm text-gray-600 mb-6">
											<div className="flex justify-between items-center">
												<span className="font-medium text-gray-900">Arhitecți:</span>
												<span className="text-right">{study.architects}</span>
											</div>
											<div className="flex justify-between items-center">
												<span className="font-medium text-gray-900">Perioada:</span>
												<span>{study.year}</span>
											</div>
										</div>

										<div className="flex items-center text-purple-600 font-medium group-hover:text-purple-800 transition-colors">
											<span>Explorează studiul de caz</span>
											<svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
											</svg>
										</div>
									</div>
								</div>
							</Link>
						</motion.div>
					))}
				</div>
			</motion.section>

			{/* Additional Info */}
			<motion.section
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				viewport={{ once: true }}
				className="text-center"
			>
				<div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-lg p-8 md:p-12 text-white">
					<h2 className="text-3xl font-bold mb-6">
						Descoperă Geometria în Arhitectură
					</h2>
					<p className="text-xl mb-8 text-purple-100 max-w-3xl mx-auto leading-relaxed">
						Fiecare dintre aceste clădiri demonstrează puterea și frumusețea matematicii aplicate în designul arhitectural.
						Suprafețele cuadrice dublu riglate transformă conceptele teoretice în realități construite spectaculoase.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<Link
							href="/matematica"
							className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
						>
							<span>Explorează Fundamentele Matematice</span>
							<svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
							</svg>
						</Link>
						<Link
							href="/arhitectura"
							className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-colors duration-200"
						>
							Înțelege Aplicațiile Arhitecturale
						</Link>
					</div>
				</div>
			</motion.section>
		</div>
	)
}