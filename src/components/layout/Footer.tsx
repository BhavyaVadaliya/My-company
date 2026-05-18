'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Globe, MessageSquare, Share2, Video, MessageCircle, Mail, Phone, MapPin, Heart } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'

export const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => setSubscribed(false), 3000)
      setEmail('')
    }
  }

  return (
    <footer className="bg-dark-950 border-t border-white/5 relative overflow-hidden pt-20 pb-10">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-cyan/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Newsletter Row */}
        <div className="bg-dark-900 border border-white/10 rounded-3xl p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/5 to-transparent pointer-events-none" />
          <div className="relative z-10 md:w-1/2">
            <h3 className="text-3xl font-bold text-white mb-2">Subscribe to Our Updates</h3>
            <p className="text-gray-400">Get the latest news, articles, and resources delivered to your inbox.</p>
          </div>
          <form onSubmit={handleSubscribe} className="relative z-10 w-full md:w-1/2 flex gap-4">
            <div className="relative flex-grow">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark-950 border border-white/20 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,217,255,0.3)] transition-all duration-300"
                required
              />
            </div>
            <Button type="submit" className="px-8 whitespace-nowrap bg-accent-cyan hover:bg-cyan-400 text-dark-950 font-bold border-none">
              {subscribed ? 'Subscribed! ✓' : 'Subscribe'}
            </Button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-accent-cyan rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(0,217,255,0.4)]">
                <span className="text-dark-950 font-bold text-xl leading-none">Y</span>
              </div>
              <span className="text-xl font-bold text-white tracking-wide">Your IT Company</span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Leading provider of cutting-edge digital solutions, web development, and automation tailored to empower your business.
            </p>
            <div className="flex gap-4">
              {[Globe, MessageSquare, Share2, Video, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-accent-cyan hover:bg-accent-cyan/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(0,217,255,0.3)]">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Services', 'Portfolio', 'About Us', 'Blog', 'Contact', 'Privacy Policy'].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-accent-cyan transition-colors duration-300 group flex items-center">
                    <span className="w-2 h-2 rounded-full bg-accent-cyan mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative overflow-hidden">
                      {link}
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent-cyan transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              {['Web Development', 'E-commerce', 'React Development', 'Automation', 'Shopify Solutions', 'App Development'].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-gray-400 hover:text-accent-cyan transition-colors duration-300 group flex items-center">
                    <span className="w-2 h-2 rounded-full bg-accent-cyan mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative overflow-hidden">
                      {service}
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent-cyan transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-6">
              <li>
                <a href="mailto:info@company.com" className="flex items-start gap-4 text-gray-400 hover:text-accent-cyan transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-cyan/10">
                    <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="pt-2">info@company.com</div>
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="flex items-start gap-4 text-gray-400 hover:text-accent-cyan transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-cyan/10">
                    <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  </div>
                  <div className="pt-2">+1-800-123-4567</div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-4 text-gray-400 hover:text-accent-cyan transition-colors group cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-cyan/10">
                    <MapPin className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                  </div>
                  <div className="pt-2">123 Tech Avenue, Innovation District, CA 90210</div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2024 Your IT Company. All rights reserved.</p>
          <div className="flex items-center gap-1">
            Made with passion by Your Company <Heart className="w-4 h-4 text-red-500 mx-1 animate-pulse" fill="currentColor" />
          </div>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-accent-cyan transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-accent-cyan transition-colors">Privacy Policy</Link>
            <Link href="/cookies" className="hover:text-accent-cyan transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
