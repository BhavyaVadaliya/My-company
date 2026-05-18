'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { PhoneCall, Mail, MapPin, Clock, MessageSquare, CheckCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionTitle } from '@/components/common/SectionTitle'

export default function ContactPage() {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle')
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('loading')
    // Simulate API call
    setTimeout(() => {
      setFormState('success')
    }, 2000)
  }

  const contactInfo = [
    { icon: PhoneCall, title: 'Call Us', details: '+1-800-123-4567', sub: 'Mon-Fri, 9am-6pm' },
    { icon: Mail, title: 'Email Us', details: 'info@yourcompany.com', sub: 'We reply within 2 hours' },
    { icon: MapPin, title: 'Visit Us', details: '123 Tech Avenue', sub: 'Innovation District, CA 90210' },
    { icon: Clock, title: 'Business Hours', details: 'Monday - Friday', sub: '9:00 AM - 6:00 PM (PST)' },
  ]

  return (
    <main className="min-h-screen bg-dark-950 pt-24 pb-32 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-primary-500/10 to-transparent blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-accent-cyan/5 to-transparent blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionTitle
            title="Get In Touch"
            subtitle="Ready to transform your business? Drop us a message and we'll get back to you within 2 hours."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          
          {/* Main Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-dark-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden"
          >
            {/* Form Glow Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[80px] pointer-events-none" />

            {formState === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full min-h-[400px] text-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="w-24 h-24 text-accent-cyan mb-6" />
                </motion.div>
                <h3 className="text-3xl font-bold text-white mb-4">Message Sent Successfully!</h3>
                <p className="text-gray-400 mb-8 max-w-md">
                  Thank you for reaching out. Our team has received your message and will be in contact with you shortly.
                </p>
                <Button onClick={() => setFormState('idle')} variant="outline">
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="relative group">
                    <label className={`absolute left-4 transition-all duration-300 pointer-events-none bg-dark-800/0 px-1 ${focusedField === 'name' ? '-top-2.5 text-xs text-accent-cyan bg-dark-900' : 'top-4 text-sm text-gray-500'}`}>Full Name</label>
                    <input
                      type="text"
                      onFocus={() => setFocusedField('name')}
                      onBlur={(e) => setFocusedField(e.target.value ? 'name' : null)}
                      className="w-full bg-dark-950/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,217,255,0.2)] transition-all"
                      required
                    />
                  </div>
                  {/* Email Input */}
                  <div className="relative group">
                    <label className={`absolute left-4 transition-all duration-300 pointer-events-none px-1 ${focusedField === 'email' ? '-top-2.5 text-xs text-accent-cyan bg-dark-900' : 'top-4 text-sm text-gray-500'}`}>Email Address</label>
                    <input
                      type="email"
                      onFocus={() => setFocusedField('email')}
                      onBlur={(e) => setFocusedField(e.target.value ? 'email' : null)}
                      className="w-full bg-dark-950/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,217,255,0.2)] transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Service Dropdown */}
                  <div className="relative group">
                    <label className="text-sm text-gray-400 mb-2 block">Service Interested In</label>
                    <select className="w-full bg-dark-950/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent-cyan transition-all appearance-none">
                      <option value="">Select a service</option>
                      <option value="web">Web Development</option>
                      <option value="ecommerce">E-commerce Solutions</option>
                      <option value="automation">Business Automation</option>
                      <option value="mobile">Mobile App Development</option>
                    </select>
                  </div>
                  {/* Budget Dropdown */}
                  <div className="relative group">
                    <label className="text-sm text-gray-400 mb-2 block">Budget Range</label>
                    <select className="w-full bg-dark-950/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent-cyan transition-all appearance-none">
                      <option value="">Select budget range</option>
                      <option value="10k">$5k - $10k</option>
                      <option value="25k">$10k - $25k</option>
                      <option value="50k">$25k - $50k</option>
                      <option value="100k">$50k+</option>
                    </select>
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="relative group">
                  <label className={`absolute left-4 transition-all duration-300 pointer-events-none px-1 ${focusedField === 'message' ? '-top-2.5 text-xs text-accent-cyan bg-dark-900' : 'top-4 text-sm text-gray-500'}`}>Project Details & Requirements</label>
                  <textarea
                    rows={5}
                    onFocus={() => setFocusedField('message')}
                    onBlur={(e) => setFocusedField(e.target.value ? 'message' : null)}
                    className="w-full bg-dark-950/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,217,255,0.2)] transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="w-full py-5 text-lg font-bold bg-accent-cyan hover:bg-cyan-400 text-dark-950 border-none group relative overflow-hidden"
                >
                  {formState === 'loading' ? (
                    <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </span>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Right Side Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <div
                  key={idx}
                  className="flex items-start gap-6 p-6 rounded-2xl bg-dark-800/30 border border-white/5 hover:border-accent-cyan/30 hover:bg-dark-800/50 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-cyan/10 group-hover:shadow-[0_0_15px_rgba(0,217,255,0.2)] transition-all duration-300">
                    <Icon className="w-6 h-6 text-gray-400 group-hover:text-accent-cyan transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">{info.title}</h4>
                    <p className="text-accent-cyan font-medium mb-1">{info.details}</p>
                    <p className="text-gray-500 text-sm">{info.sub}</p>
                  </div>
                </div>
              )
            })}

            {/* Quick Contact Cards */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <h4 className="text-white font-bold text-xl mb-6">Other Inquiries</h4>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                  <h5 className="text-white font-medium group-hover:text-primary-500 transition-colors">Sales & Partnerships</h5>
                  <p className="text-sm text-gray-400">sales@yourcompany.com</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                  <h5 className="text-white font-medium group-hover:text-purple-500 transition-colors">Careers</h5>
                  <p className="text-sm text-gray-400">careers@yourcompany.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
