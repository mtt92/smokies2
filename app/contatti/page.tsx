'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'
import Button from '@/components/Button'
import { useState } from 'react'

export default function ContattiPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('sending')

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      // Sostituisci con il tuo endpoint Formspree
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setFormStatus('success')
        form.reset()
        setTimeout(() => setFormStatus('idle'), 5000)
      } else {
        setFormStatus('error')
      }
    } catch (error) {
      setFormStatus('error')
    }
  }

  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: 'Telefono',
      value: '+39 312 345 6789',
      link: 'tel:+393123456789'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'info@smokies.it',
      link: 'mailto:info@smokies.it'
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'WhatsApp',
      value: 'Chatta con noi',
      link: 'https://wa.me/393123456789'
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
            Contatta <span className="text-gradient">SMOKIES</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Hai domande sui nostri prodotti o vuoi una consulenza personalizzata? 
            Siamo qui per aiutarti!
          </p>
        </motion.div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactInfo.map((info, index) => (
            <motion.a
              key={index}
              href={info.link}
              target={info.link.startsWith('http') ? '_blank' : undefined}
              rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="bg-card rounded-xl p-6 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300 card-hover group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-green-500 mb-4 group-hover:scale-110 transition-transform">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-100">
                {info.title}
              </h3>
              <p className="text-zinc-400 group-hover:text-green-500 transition-colors">
                {info.value}
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">
              Inviaci un messaggio
            </h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Compila il form qui accanto e ti risponderemo il prima possibile. 
              Indica la sede che preferisci e saremo lieti di assisterti.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="text-green-500 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-semibold mb-2 text-zinc-100">Le nostre sedi</h3>
                  <ul className="text-zinc-400 text-sm space-y-1">
                    <li>• Genova Voltri - Via Roma 123</li>
                    <li>• Genova Bolzaneto - Via Milano 45</li>
                    <li>• Savona - Corso Italia 78</li>
                  </ul>
                </div>
              </div>

              <div className="bg-card-dark rounded-xl p-6">
                <h3 className="font-semibold mb-3 text-zinc-100">Orari di apertura</h3>
                <div className="text-zinc-400 text-sm space-y-2">
                  <p className="flex justify-between">
                    <span>Lunedì - Sabato:</span>
                    <span className="text-green-500 font-semibold">9:00 - 19:30</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Domenica:</span>
                    <span className="text-zinc-500">Chiuso</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form 
              onSubmit={handleSubmit}
              className="bg-card rounded-xl p-8"
            >
              {/* Nome */}
              <div className="mb-6">
                <label htmlFor="nome" className="block text-sm font-medium mb-2 text-zinc-300">
                  Nome completo *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-green-500 text-zinc-100 transition-colors"
                  placeholder="Mario Rossi"
                />
              </div>

              {/* Email */}
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-zinc-300">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-green-500 text-zinc-100 transition-colors"
                  placeholder="mario.rossi@email.com"
                />
              </div>

              {/* Telefono */}
              <div className="mb-6">
                <label htmlFor="telefono" className="block text-sm font-medium mb-2 text-zinc-300">
                  Telefono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-green-500 text-zinc-100 transition-colors"
                  placeholder="+39 123 456 7890"
                />
              </div>

              {/* Sede preferita */}
              <div className="mb-6">
                <label htmlFor="sede" className="block text-sm font-medium mb-2 text-zinc-300">
                  Sede preferita
                </label>
                <select
                  id="sede"
                  name="sede"
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-green-500 text-zinc-100 transition-colors"
                >
                  <option value="">Seleziona una sede</option>
                  <option value="voltri">Genova Voltri</option>
                  <option value="bolzaneto">Genova Bolzaneto</option>
                  <option value="savona">Savona</option>
                </select>
              </div>

              {/* Messaggio */}
              <div className="mb-6">
                <label htmlFor="messaggio" className="block text-sm font-medium mb-2 text-zinc-300">
                  Messaggio *
                </label>
                <textarea
                  id="messaggio"
                  name="messaggio"
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-green-500 text-zinc-100 transition-colors resize-none"
                  placeholder="Come possiamo aiutarti?"
                />
              </div>

              {/* Status Messages */}
              {formStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-950 border border-green-500 rounded-lg text-green-400 text-sm">
                  ✓ Messaggio inviato con successo! Ti risponderemo presto.
                </div>
              )}

              {formStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-950 border border-red-500 rounded-lg text-red-400 text-sm">
                  ✗ Errore nell'invio. Riprova o contattaci direttamente.
                </div>
              )}

              {/* Submit Button */}
              <Button
                variant="primary"
                className="w-full"
                icon={<Send size={20} />}
              >
                {formStatus === 'sending' ? 'Invio in corso...' : 'Invia messaggio'}
              </Button>

              <p className="text-zinc-500 text-xs mt-4 text-center">
                * Campi obbligatori
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
