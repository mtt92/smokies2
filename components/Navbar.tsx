'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MessageCircle, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Button from './Button'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/prodotti', label: 'Prodotti' },
    { href: '/sedi', label: 'Le Nostre Sedi' },
    { href: '/galleria', label: 'Galleria' },
    { href: '/chi-siamo', label: 'Chi Siamo' },
    { href: '/contatti', label: 'Contatti' },
  ]

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-green-500/20 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="text-2xl lg:text-3xl font-bold tracking-tight">
              <span className="text-zinc-100">smokie</span>
              <span className="text-green-500">'</span>
              <span className="text-zinc-100">s</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-xs lg:text-sm text-green-500 uppercase tracking-[0.3em] font-light">
                Digital Smoke
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                className="text-zinc-400 hover:text-green-500 transition-colors duration-300 text-sm lg:text-base font-medium"
              >
                {link.label}
              </Link>
            ))}
            
            <Button 
              href="https://wa.me/393123456789"
              variant="primary"
              size="sm"
              icon={<MessageCircle size={18} />}
            >
              WhatsApp
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-zinc-100 hover:text-green-500 transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-6 space-y-4 border-t border-zinc-800"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-zinc-400 hover:text-green-500 transition-colors duration-300 py-2 text-lg"
              >
                {link.label}
              </Link>
            ))}
            <Button 
              href="https://wa.me/393123456789"
              variant="primary"
              className="w-full"
              icon={<MessageCircle size={20} />}
            >
              Contattaci su WhatsApp
            </Button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
