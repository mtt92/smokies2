'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Navigation, PhoneCall } from 'lucide-react'
import Button from '@/components/Button'

export default function SediPage() {
  const sedi = [
    {
      name: 'SMOKIES Voltri',
      address: 'Via Roma 123, 16158 Genova Voltri (GE)',
      phone: '+39 010 123 4567',
      hours: 'Lun-Sab: 9:00 - 19:30 | Dom: Chiuso',
      mapsUrl: 'https://maps.google.com/?q=Voltri+Genova',
      coordinates: '44.4297,8.7658'
    },
    {
      name: 'SMOKIES Bolzaneto',
      address: 'Via Milano 45, 16162 Genova Bolzaneto (GE)',
      phone: '+39 010 234 5678',
      hours: 'Lun-Sab: 9:00 - 19:30 | Dom: Chiuso',
      mapsUrl: 'https://maps.google.com/?q=Bolzaneto+Genova',
      coordinates: '44.4669,8.9167'
    },
    {
      name: 'SMOKIES Savona',
      address: 'Corso Italia 78, 17100 Savona (SV)',
      phone: '+39 019 345 6789',
      hours: 'Lun-Sab: 9:00 - 19:30 | Dom: Chiuso',
      mapsUrl: 'https://maps.google.com/?q=Savona+Corso+Italia',
      coordinates: '44.3086,8.4815'
    }
  ]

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
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Le nostre <span className="text-gradient">sedi</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Vieni a trovarci in una delle nostre tre sedi in Liguria: 
            <span className="text-green-500 font-semibold"> Voltri, Bolzaneto o Savona</span>. 
            Ti aspettiamo per offrirti consulenza professionale e prodotti di qualità.
          </p>
        </motion.div>
      </section>

      {/* Sedi Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {sedi.map((sede, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300 card-hover"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Map Placeholder */}
              <div className="h-48 bg-gradient-to-br from-zinc-800 to-zinc-900 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin size={48} className="text-green-500 opacity-30" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {sede.name.split(' ')[1]}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-zinc-100">
                  {sede.name}
                </h3>

                {/* Address */}
                <div className="flex items-start space-x-3 mb-4">
                  <MapPin size={20} className="text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    {sede.address}
                  </p>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-3 mb-4">
                  <Phone size={20} className="text-green-500 flex-shrink-0" />
                  <a 
                    href={`tel:${sede.phone}`}
                    className="text-zinc-300 hover:text-green-500 transition-colors text-sm"
                  >
                    {sede.phone}
                  </a>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-3 mb-6">
                  <Clock size={20} className="text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {sede.hours}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    href={sede.mapsUrl}
                    variant="primary"
                    className="flex-1"
                    icon={<Navigation size={18} />}
                  >
                    Apri Maps
                  </Button>
                  <Button
                    href={`tel:${sede.phone}`}
                    variant="outline"
                    className="flex-1"
                    icon={<PhoneCall size={18} />}
                  >
                    Chiama
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <motion.div
          className="bg-gradient-to-r from-green-950/30 to-zinc-900 border border-green-500/30 rounded-2xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Non riesci a raggiungerci?
          </h2>
          <p className="text-zinc-400 text-lg mb-8 max-w-2xl mx-auto">
            Contattaci su WhatsApp o compila il form online. 
            Il nostro team è sempre disponibile per rispondere a tutte le tue domande!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="https://wa.me/393123456789"
              variant="primary"
              size="lg"
            >
              WhatsApp
            </Button>
            <Button
              href="/contatti"
              variant="outline"
              size="lg"
            >
              Form Contatti
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
