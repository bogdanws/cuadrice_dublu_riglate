'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import EquationDisplay from '../components/EquationDisplay'
import { 
  HiOutlineCog, 
  HiOutlineEye, 
  HiOutlineRefresh, 
  HiOutlinePlay, 
  HiOutlinePause,
  HiOutlineAdjustments,
  HiOutlineChartBar
} from 'react-icons/hi'

// Lazy load 3D components
const HyperboloidViewer = dynamic(
  () => import('../components/HyperboloidViewer'),
  { ssr: false }
)

const ParaboloidViewer = dynamic(
  () => import('../components/ParaboloidViewer'),
  { ssr: false }
)

const CrossSectionAnalyzer = dynamic(
  () => import('../components/CrossSectionAnalyzer'),
  { ssr: false }
)

export default function InteractivePage() {
  // Hyperboloid parameters
  const [hyperboloidParams, setHyperboloidParams] = useState({
    a: 2,
    b: 2,
    c: 3,
    showRulings: true,
    animate: false
  })

  // Paraboloid parameters  
  const [paraboloidParams, setParaboloidParams] = useState({
    a: 2,
    b: 2,
    showRulings: true,
    animate: false
  })

  // Cross-section analyzer parameters
  const [crossSectionParams, setCrossSectionParams] = useState({
    sliceZ: 0,
    showSurface: true,
    animate: false
  })

  const [activeModel, setActiveModel] = useState<'hyperboloid' | 'paraboloid'>('hyperboloid')

  const resetHyperboloidParams = () => {
    setHyperboloidParams({
      a: 2,
      b: 2,
      c: 3,
      showRulings: true,
      animate: false
    })
  }

  const resetParaboloidParams = () => {
    setParaboloidParams({
      a: 2,
      b: 2,
      showRulings: true,
      animate: false
    })
  }

  const resetCrossSectionParams = () => {
    setCrossSectionParams({
      sliceZ: 0,
      showSurface: true,
      animate: false
    })
  }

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
            Explorarea Interactivă
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Explorează proprietățile geometrice ale suprafețelor cuadrice dublu riglate prin 
          modificarea parametrilor în timp real și observarea efectelor asupra formei și ecuațiilor.
        </p>
      </motion.div>

      {/* Model Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center mb-8"
      >
        <div className="bg-white rounded-xl shadow-lg p-2 flex">
          <button
            onClick={() => setActiveModel('hyperboloid')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeModel === 'hyperboloid'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            Hiperboloid cu o Pânză
          </button>
          <button
            onClick={() => setActiveModel('paraboloid')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeModel === 'paraboloid'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
            }`}
          >
            Paraboloid Hiperbolic
          </button>
        </div>
      </motion.div>

      {/* Hyperboloid Explorer */}
      {activeModel === 'hyperboloid' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Equation Display */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <HiOutlineCog className="w-6 h-6 mr-2 text-blue-600" />
              Ecuația Hiperboloidului
            </h2>
            <EquationDisplay
              equation={`\\frac{x^2}{${hyperboloidParams.a}^2} + \\frac{y^2}{${hyperboloidParams.b}^2} - \\frac{z^2}{${hyperboloidParams.c}^2} = 1`}
              displayMode={true}
              label="Ecuația parametrizată"
            />
            <p className="text-gray-600 mt-4">
              Modifică parametrii a = {hyperboloidParams.a}, b = {hyperboloidParams.b}, c = {hyperboloidParams.c} pentru a vedea cum se schimbă forma hiperboloidului.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* 3D Viewer */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <HiOutlineEye className="w-5 h-5 mr-2 text-blue-600" />
                    Vizualizare 3D
                  </h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setHyperboloidParams(prev => ({ ...prev, animate: !prev.animate }))}
                      className={`p-2 rounded-lg transition-colors duration-200 ${
                        hyperboloidParams.animate
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={hyperboloidParams.animate ? 'Oprește rotația' : 'Pornește rotația'}
                    >
                      {hyperboloidParams.animate ? (
                        <HiOutlinePause className="w-4 h-4" />
                      ) : (
                        <HiOutlinePlay className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={resetHyperboloidParams}
                      className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-200"
                      title="Resetează parametrii"
                    >
                      <HiOutlineRefresh className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="h-96">
                  <HyperboloidViewer
                    a={hyperboloidParams.a}
                    b={hyperboloidParams.b}
                    c={hyperboloidParams.c}
                    showRulings={hyperboloidParams.showRulings}
                    animate={hyperboloidParams.animate}
                  />
                </div>
              </div>
            </div>

            {/* Controls Panel */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <HiOutlineAdjustments className="w-5 h-5 mr-2 text-blue-600" />
                  Controale
                </h3>

                {/* Parameter A */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parametrul a: {hyperboloidParams.a}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.1"
                    value={hyperboloidParams.a}
                    onChange={(e) => setHyperboloidParams(prev => ({ ...prev, a: parseFloat(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-blue"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0.5</span>
                    <span>5.0</span>
                  </div>
                </div>

                {/* Parameter B */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parametrul b: {hyperboloidParams.b}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.1"
                    value={hyperboloidParams.b}
                    onChange={(e) => setHyperboloidParams(prev => ({ ...prev, b: parseFloat(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-blue"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0.5</span>
                    <span>5.0</span>
                  </div>
                </div>

                {/* Parameter C */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parametrul c: {hyperboloidParams.c}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.1"
                    value={hyperboloidParams.c}
                    onChange={(e) => setHyperboloidParams(prev => ({ ...prev, c: parseFloat(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-blue"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0.5</span>
                    <span>5.0</span>
                  </div>
                </div>

                {/* Show Rulings Toggle */}
                <div className="mb-6">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hyperboloidParams.showRulings}
                      onChange={(e) => setHyperboloidParams(prev => ({ ...prev, showRulings: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                      hyperboloidParams.showRulings ? 'bg-blue-600' : 'bg-gray-300'
                    }`}>
                      <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                        hyperboloidParams.showRulings ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </div>
                    <span className="ml-3 text-sm font-medium text-gray-700">
                      Afișează generatoarele
                    </span>
                  </label>
                </div>

                {/* Properties Display */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">Proprietăți Curente</h4>
                  <div className="space-y-1 text-sm text-blue-800">
                    <p>Tip: {hyperboloidParams.a === hyperboloidParams.b ? 'Circular' : 'Eliptic'}</p>
                    <p>Gura minimă: {Math.min(hyperboloidParams.a, hyperboloidParams.b).toFixed(1)}</p>
                    <p>Înălțime parametru: {hyperboloidParams.c}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Paraboloid Explorer */}
      {activeModel === 'paraboloid' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Equation Display */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <HiOutlineCog className="w-6 h-6 mr-2 text-purple-600" />
              Ecuația Paraboloidului Hiperbolic
            </h2>
            <EquationDisplay
              equation={`z = \\frac{x^2}{${paraboloidParams.a}^2} - \\frac{y^2}{${paraboloidParams.b}^2}`}
              displayMode={true}
              label="Ecuația parametrizată"
            />
            <p className="text-gray-600 mt-4">
              Modifică parametrii a = {paraboloidParams.a}, b = {paraboloidParams.b} pentru a vedea cum se schimbă forma paraboloidului hiperbolic ("șa").
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* 3D Viewer */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <HiOutlineEye className="w-5 h-5 mr-2 text-purple-600" />
                    Vizualizare 3D
                  </h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setParaboloidParams(prev => ({ ...prev, animate: !prev.animate }))}
                      className={`p-2 rounded-lg transition-colors duration-200 ${
                        paraboloidParams.animate
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={paraboloidParams.animate ? 'Oprește rotația' : 'Pornește rotația'}
                    >
                      {paraboloidParams.animate ? (
                        <HiOutlinePause className="w-4 h-4" />
                      ) : (
                        <HiOutlinePlay className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={resetParaboloidParams}
                      className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-200"
                      title="Resetează parametrii"
                    >
                      <HiOutlineRefresh className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="h-96">
                  <ParaboloidViewer
                    a={paraboloidParams.a}
                    b={paraboloidParams.b}
                    showRulings={paraboloidParams.showRulings}
                    animate={paraboloidParams.animate}
                  />
                </div>
              </div>
            </div>

            {/* Controls Panel */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <HiOutlineAdjustments className="w-5 h-5 mr-2 text-purple-600" />
                  Controale
                </h3>

                {/* Parameter A */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parametrul a: {paraboloidParams.a}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.1"
                    value={paraboloidParams.a}
                    onChange={(e) => setParaboloidParams(prev => ({ ...prev, a: parseFloat(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-purple"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0.5</span>
                    <span>5.0</span>
                  </div>
                </div>

                {/* Parameter B */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parametrul b: {paraboloidParams.b}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.1"
                    value={paraboloidParams.b}
                    onChange={(e) => setParaboloidParams(prev => ({ ...prev, b: parseFloat(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-purple"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0.5</span>
                    <span>5.0</span>
                  </div>
                </div>

                {/* Show Rulings Toggle */}
                <div className="mb-6">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={paraboloidParams.showRulings}
                      onChange={(e) => setParaboloidParams(prev => ({ ...prev, showRulings: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                      paraboloidParams.showRulings ? 'bg-purple-600' : 'bg-gray-300'
                    }`}>
                      <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                        paraboloidParams.showRulings ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </div>
                    <span className="ml-3 text-sm font-medium text-gray-700">
                      Afișează generatoarele
                    </span>
                  </label>
                </div>

                {/* Properties Display */}
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-2">Proprietăți Curente</h4>
                  <div className="space-y-1 text-sm text-purple-800">
                    <p>Tip: {paraboloidParams.a === paraboloidParams.b ? 'Simetric' : 'Asimetric'}</p>
                    <p>Curbura X: {(1 / (paraboloidParams.a * paraboloidParams.a)).toFixed(2)}</p>
                    <p>Curbura Y: {(-1 / (paraboloidParams.b * paraboloidParams.b)).toFixed(2)}</p>
                    <p>Curbura Gaussiană: {(-1 / (paraboloidParams.a * paraboloidParams.a * paraboloidParams.b * paraboloidParams.b)).toFixed(3)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Cross-Section Analyzer - Always Active */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-8 mt-16"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <HiOutlineChartBar className="w-6 h-6 mr-2 text-amber-600" />
            Analiză Secțiuni Transversale
          </h2>
          <p className="text-gray-600 mb-6">
            Observă cum arată secțiunile transversale ale {activeModel === 'hyperboloid' ? 'hiperboloidului' : 'paraboloidului hiperbolic'} când este tăiat cu planuri paralele cu planul XY.
          </p>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* 3D Cross-Section Viewer */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <HiOutlineEye className="w-5 h-5 mr-2 text-amber-600" />
                    Secțiune la z = {crossSectionParams.sliceZ.toFixed(1)}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setCrossSectionParams(prev => ({ ...prev, animate: !prev.animate }))}
                      className={`p-2 rounded-lg transition-colors duration-200 ${
                        crossSectionParams.animate
                          ? 'bg-amber-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={crossSectionParams.animate ? 'Oprește rotația' : 'Pornește rotația'}
                    >
                      {crossSectionParams.animate ? (
                        <HiOutlinePause className="w-4 h-4" />
                      ) : (
                        <HiOutlinePlay className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={resetCrossSectionParams}
                      className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-200"
                      title="Resetează parametrii"
                    >
                      <HiOutlineRefresh className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="h-96">
                  <CrossSectionAnalyzer
                    type={activeModel}
                    a={activeModel === 'hyperboloid' ? hyperboloidParams.a : paraboloidParams.a}
                    b={activeModel === 'hyperboloid' ? hyperboloidParams.b : paraboloidParams.b}
                    c={hyperboloidParams.c}
                    sliceZ={crossSectionParams.sliceZ}
                    showSurface={crossSectionParams.showSurface}
                    animate={crossSectionParams.animate}
                  />
                </div>
              </div>
            </div>

            {/* Cross-Section Controls */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <HiOutlineAdjustments className="w-5 h-5 mr-2 text-amber-600" />
                  Controale Secțiune
                </h3>

                {/* Surface Type Display */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Suprafața analizată
                  </label>
                  <div className={`w-full py-2 px-3 rounded-lg text-sm font-medium text-center ${
                    activeModel === 'hyperboloid' 
                      ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                      : 'bg-purple-100 text-purple-800 border border-purple-200'
                  }`}>
                    {activeModel === 'hyperboloid' ? 'Hiperboloid cu o Pânză' : 'Paraboloid Hiperbolic'}
                  </div>
                </div>

                {/* Slice Z Parameter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Poziția secțiunii (z): {crossSectionParams.sliceZ.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min="-2"
                    max="2"
                    step="0.1"
                    value={crossSectionParams.sliceZ}
                    onChange={(e) => setCrossSectionParams(prev => ({ ...prev, sliceZ: parseFloat(e.target.value) }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-blue"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>-2.0</span>
                    <span>2.0</span>
                  </div>
                </div>

                {/* Show Surface Toggle */}
                <div className="mb-6">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={crossSectionParams.showSurface}
                      onChange={(e) => setCrossSectionParams(prev => ({ ...prev, showSurface: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                      crossSectionParams.showSurface ? 'bg-amber-600' : 'bg-gray-300'
                    }`}>
                      <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                        crossSectionParams.showSurface ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </div>
                    <span className="ml-3 text-sm font-medium text-gray-700">
                      Afișează suprafața
                    </span>
                  </label>
                </div>

                {/* Cross-Section Properties */}
                <div className="bg-amber-50 rounded-lg p-4">
                  <h4 className="font-semibold text-amber-900 mb-2">Proprietăți Secțiune</h4>
                  <div className="space-y-1 text-sm text-amber-800">
                    {activeModel === 'hyperboloid' ? (
                      <>
                        <p>Tip: {hyperboloidParams.a === hyperboloidParams.b ? 'Cerc' : 'Elipsă'}</p>
                        <p>Raza efectivă: {Math.sqrt(1 + (crossSectionParams.sliceZ * crossSectionParams.sliceZ) / (hyperboloidParams.c * hyperboloidParams.c)).toFixed(2)}</p>
                      </>
                    ) : (
                      <>
                        <p>Tip: Hiperbolă sau pereche de drepte</p>
                        <p>Parametru z: {crossSectionParams.sliceZ.toFixed(1)}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Educational Information */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Înțelege Parametrii
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-600 mb-4">Hiperboloid cu o Pânză</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span><strong>a, b:</strong> Controlează forma secțiunii transversale (elipsă)</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span><strong>c:</strong> Determină rata de deschidere pe direcția z</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span><strong>Generatoarele:</strong> Două familii de drepte care se intersectează</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6">
              <h3 className="text-xl font-semibold text-purple-600 mb-4">Paraboloid Hiperbolic</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span><strong>a:</strong> Controlează curbura pe direcția x (parabolă în sus)</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span><strong>b:</strong> Controlează curbura pe direcția y (parabolă în jos)</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span><strong>Forma "șa":</strong> Curbură Gaussiană negativă în toate punctele</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
} 