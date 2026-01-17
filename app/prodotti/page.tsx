'use client'

import { motion } from 'framer-motion'
import { Package, Droplets, Cpu, Battery, Zap, Shield } from 'lucide-react'
import { useState } from 'react'

export default function ProdottiPage() {
  const [activeCategory, setActiveCategory] = useState('tutti')

  const categories = [
    { id: 'tutti', name: 'Tutti i Prodotti', icon: <Package size={20} /> },
    { id: 'pod', name: 'Pod System', icon: <Cpu size={20} /> },
    { id: 'mod', name: 'Box Mod', icon: <Battery size={20} /> },
    { id: 'liquidi', name: 'Liquidi', icon: <Droplets size={20} /> },
    { id: 'accessori', name: 'Accessori', icon: <Zap size={20} /> },
  ]

  const products = [
    {
      category: 'pod',
      name: 'VAPORESSO XROS 3',
      description: 'Pod compatto con batteria 1000mAh e cartucce da 2ml',
      features: ['Ricarica USB-C', 'Controllo flusso aria', 'LED indicatore'],
      price: '€29.90',
      badge: 'Bestseller'
    },
    {
      category: 'pod',
      name: 'SMOK RPM 4',
      description: 'Potenza fino a 60W con schermo a colori',
      features: ['Batteria 1650mAh', 'Pod da 5ml', 'Ricarica rapida'],
      price: '€39.90',
      badge: 'Nuovo'
    },
    {
      category: 'mod',
      name: 'GEEKVAPE AEGIS LEGEND 2',
      description: 'Mod resistente con chip AS 2.0',
      features: ['Impermeabile IP67', 'Dual 18650', 'Fino a 200W'],
      price: '€79.90',
      badge: 'Premium'
    },
    {
      category: 'mod',
      name: 'VOOPOO DRAG X PLUS',
      description: 'Design ergonomico con batteria singola 21700',
      features: ['Gene.TT 2.0', '100W max', 'Ricarica Type-C'],
      price: '€54.90',
      badge: null
    },
    {
      category: 'liquidi',
      name: 'DIAMOND MINT 20ml',
      description: 'Aroma concentrato menta balsamica premium',
      features: ['Made in Italy', 'TPD Compliant', 'Flacone 20ml'],
      price: '€9.90',
      badge: 'Top Rated'
    },
    {
      category: 'liquidi',
      name: 'POUND IT 20ml',
      description: 'Mix di cereali cremosi e vaniglia',
      features: ['By Riot Squad', 'Shake & Vape', 'Nicotina opzionale'],
      price: '€8.90',
      badge: null
    },
    {
      category: 'liquidi',
      name: 'CUTTWOOD COLLECTION',
      description: 'Linea premium USA - vari gusti disponibili',
      features: ['50ml/60ml', 'Premium Quality', 'Zero nicotina'],
      price: '€16.90',
      badge: 'Premium'
    },
    {
      category: 'accessori',
      name: 'RESISTENZE MESH',
      description: 'Compatibili con i principali pod system',
      features: ['Confezione da 5', 'Varie resistenze', 'Originali'],
      price: '€12.90',
      badge: null
    },
    {
      category: 'accessori',
      name: 'BATTERIE 18650',
      description: 'Samsung 25R o Sony VTC6 - 3000mAh',
      features: ['Alta scarica', 'Sicure', 'Testate'],
      price: '€8.90',
      badge: 'Consigliato'
    },
  ]

  const filteredProducts = activeCategory === 'tutti' 
    ? products 
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center mb-6">
            <Package size={48} className="text-green-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            I nostri <span className="text-gradient">prodotti</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Selezioniamo solo i migliori brand internazionali per offrirti 
            <span className="text-green-500 font-semibold"> qualità, sicurezza e innovazione</span>.
          </p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat, index) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-green-500 text-white shadow-lg shadow-green-500/50'
                  : 'bg-card text-zinc-300 hover:bg-card-dark hover:text-green-500'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.name}
              className="bg-card hover:bg-card-dark rounded-xl p-6 transition-all duration-300 card-hover relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              layout
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 right-4">
                  <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Product Info */}
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2 text-zinc-100">
                  {product.name}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-4">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-2 text-zinc-300 text-sm">
                      <Shield size={16} className="text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-zinc-700/30">
                <span className="text-2xl font-bold text-green-500">
                  {product.price}
                </span>
                <button className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors text-sm">
                  Richiedi Info
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <motion.div
          className="bg-gradient-to-r from-green-950/30 via-green-900/20 to-green-950/30 border border-green-500/30 rounded-2xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Package size={48} className="text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">
            Non trovi quello che cerchi?
          </h2>
          <p className="text-zinc-400 text-lg mb-8 max-w-2xl mx-auto">
            Il nostro catalogo si aggiorna continuamente. Contattaci per richiedere 
            un prodotto specifico o per una consulenza personalizzata!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contatti"
              className="bg-green-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-600 transition-colors inline-block"
            >
              Contattaci
            </a>
            <a
              href="https://wa.me/393123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card hover:bg-card-dark text-zinc-100 px-8 py-4 rounded-xl font-semibold transition-colors inline-block border border-green-500/30"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
