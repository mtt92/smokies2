'use client'

import { motion } from 'framer-motion'
import { Heart, Users, Award, Target, TrendingUp, Shield } from 'lucide-react'
import Link from 'next/link'

export default function ChiSiamoPage() {
  const values = [
    {
      icon: <Heart size={32} />,
      title: 'Passione',
      description: 'Lo svapo è la nostra passione. Ogni giorno lavoriamo per condividere questa esperienza con te.'
    },
    {
      icon: <Users size={32} />,
      title: 'Competenza',
      description: 'Il nostro team è formato da esperti del settore, sempre aggiornati sulle ultime novità.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Sicurezza',
      description: 'Vendiamo solo prodotti certificati e testati. La tua sicurezza è la nostra priorità.'
    },
    {
      icon: <Award size={32} />,
      title: 'Qualità',
      description: 'Selezioniamo i migliori brand internazionali per garantirti prodotti di alta qualità.'
    },
  ]

  const timeline = [
    {
      year: '2018',
      title: 'La nascita',
      description: 'Apre il primo negozio SMOKIES a Genova Voltri, con l\'obiettivo di offrire un\'alternativa sicura al fumo tradizionale.'
    },
    {
      year: '2020',
      title: 'Espansione',
      description: 'Apertura della seconda sede a Bolzaneto, rafforzando la nostra presenza sul territorio genovese.'
    },
    {
      year: '2022',
      title: 'Crescita',
      description: 'SMOKIES arriva a Savona, diventando un punto di riferimento per tutta la Liguria.'
    },
    {
      year: '2024',
      title: 'Innovazione',
      description: 'Ampliamento del catalogo con i dispositivi di ultima generazione e una selezione premium di e-liquid artigianali.'
    },
  ]

  const team = [
    {
      name: 'Marco',
      role: 'Fondatore & CEO',
      description: 'Pioniere dello svapo in Liguria, con oltre 10 anni di esperienza nel settore.'
    },
    {
      name: 'Giulia',
      role: 'Responsabile Prodotti',
      description: 'Esperta di liquidi e aromi, cura personalmente la selezione del nostro catalogo.'
    },
    {
      name: 'Alessandro',
      role: 'Specialist Hardware',
      description: 'Tecnico specializzato in mod e pod system, sempre pronto a consigliarti il dispositivo ideale.'
    },
  ]

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center mb-6">
            <Heart size={48} className="text-green-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Chi <span className="text-gradient">siamo</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-4xl mx-auto leading-relaxed">
            SMOKIES è molto più di una catena di vape shop. Siamo una 
            <span className="text-green-500 font-semibold"> community di appassionati </span> 
            che crede nel potere dello svapo come alternativa al fumo tradizionale. 
            Dal 2018 offriamo consulenza professionale, prodotti di qualità e un'esperienza 
            d'acquisto unica in tre sedi in Liguria.
          </p>
        </motion.div>
      </section>

      {/* Mission Statement */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          className="bg-gradient-to-r from-green-950/30 via-green-900/20 to-green-950/30 border border-green-500/30 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center mb-6">
            <Target size={40} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-center mb-6">La nostra missione</h2>
          <p className="text-zinc-300 text-lg text-center max-w-3xl mx-auto leading-relaxed">
            Aiutare le persone a scoprire un'alternativa più sicura e consapevole al fumo tradizionale, 
            offrendo prodotti di qualità certificata, consulenza esperta e un ambiente accogliente dove 
            ogni cliente si sente a casa. Crediamo nell'informazione, nella trasparenza e nel supporto 
            continuo ai nostri clienti.
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            I nostri <span className="text-gradient">valori</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Quello in cui crediamo ogni giorno
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="bg-card hover:bg-card-dark rounded-xl p-6 transition-all duration-300 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-green-500 flex justify-center mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-zinc-100">
                {value.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center mb-6">
            <TrendingUp size={40} className="text-green-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            La nostra <span className="text-gradient">storia</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Un percorso di crescita e innovazione
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-green-500/30 transform md:-translate-x-1/2" />

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-[50%] md:pl-0' : 'md:pl-[50%] md:pr-0'
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className={`flex items-center mb-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-green-500 rounded-full transform md:-translate-x-1/2 border-4 border-[#0f1912]" />
                <span className="bg-green-500 text-white font-bold px-4 py-1 rounded-full ml-16 md:ml-0">
                  {item.year}
                </span>
              </div>
              <div className={`ml-16 md:ml-0 bg-card p-6 rounded-xl ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                <h3 className="text-xl font-bold mb-2 text-green-500">
                  {item.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Il nostro <span className="text-gradient">team</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Esperti appassionati al tuo servizio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="bg-card hover:bg-card-dark rounded-xl p-8 text-center transition-all duration-300 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users size={40} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-1 text-zinc-100">
                {member.name}
              </h3>
              <p className="text-green-500 font-semibold mb-3 text-sm">
                {member.role}
              </p>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Vieni a trovarci!
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Scopri di persona l'esperienza SMOKIES nelle nostre sedi di Voltri, Bolzaneto e Savona.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/sedi"
              className="bg-green-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-600 transition-colors inline-block"
            >
              Le Nostre Sedi
            </Link>
            <Link
              href="/contatti"
              className="bg-card hover:bg-card-dark text-zinc-100 px-8 py-4 rounded-xl font-semibold transition-colors inline-block border border-green-500/30"
            >
              Contattaci
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
