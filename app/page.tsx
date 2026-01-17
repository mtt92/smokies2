'use client'

import { motion } from 'framer-motion'
import { MapPin, Users, Package, Droplets, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/Button'

export default function HomePage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const features = [
    {
      icon: <Users size={40} />,
      title: 'Consulenza Professionale',
      description: 'Il nostro team esperto ti guiderà nella scelta del dispositivo perfetto per le tue esigenze.'
    },
    {
      icon: <Package size={40} />,
      title: 'Hardware Premium',
      description: 'Solo i migliori brand internazionali: pod, mod e accessori di ultima generazione.'
    },
    {
      icon: <Droplets size={40} />,
      title: 'Liquidi di Qualità',
      description: 'Vasta selezione di e-liquid artigianali e industriali, tutti certificati e sicuri.'
    }
  ]

  const reviews = [
    {
      name: 'Marco R.',
      rating: 5,
      text: 'Entrato, spiegato, capito. Professionalità e competenza al top!',
      location: 'Voltri'
    },
    {
      name: 'Giulia T.',
      rating: 5,
      text: 'Finalmente un negozio dove non ti vendono fumo (letteralmente). Consigli onesti e prezzi giusti.',
      location: 'Bolzaneto'
    },
    {
      name: 'Alessandro M.',
      rating: 5,
      text: 'Staff gentilissimo e sempre disponibile. Il mio punto di riferimento a Savona!',
      location: 'Savona'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Il punto di riferimento
              <br />
              <span className="text-gradient">per lo svapo</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl sm:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Tre sedi in Liguria per offrirti consulenza professionale, 
              hardware premium e liquidi di qualità certificata.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link href="/sedi">
                <Button variant="primary" size="lg" icon={<MapPin size={20} />}>
                  Trova il negozio più vicino
                </Button>
              </Link>
              <Link href="/galleria">
                <Button variant="outline" size="lg">
                  Guarda la Galleria
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-green-500 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-green-500 rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Perché scegliere <span className="text-gradient">SMOKIES</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Non siamo solo un negozio, siamo il tuo partner nel mondo dello svapo
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-card rounded-xl p-8 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300 card-hover"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="text-green-500 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-zinc-100">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 lg:py-32 bg-black/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Cosa dicono i nostri <span className="text-gradient">clienti</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              La soddisfazione dei nostri clienti è la nostra priorità
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                className="bg-card-dark rounded-xl p-8 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-green-500 fill-green-500" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 leading-relaxed italic">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-zinc-100 font-semibold">{review.name}</p>
                  <p className="text-zinc-500 text-sm">{review.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Hai dubbi sul <span className="text-gradient">dispositivo</span> giusto?
            </h2>
            <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
              Il nostro team è sempre disponibile per consigliarti e trovare la soluzione perfetta per te
            </p>
            <Link href="/contatti">
              <Button variant="primary" size="lg" icon={<ArrowRight size={20} />}>
                Scrivici ora
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
