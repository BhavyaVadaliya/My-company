'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Button } from '@/components/ui/Button'
import { Code2, MonitorPlay, ShoppingCart, CheckCircle, ArrowRight, Atom, Database, Server, Smartphone } from 'lucide-react'

const servicesData = [
  {
    id: 'web-development',
    icon: Code2,
    title: 'Custom Website Development',
    subtitle: 'Build a powerful online presence',
    desc: 'We create stunning, fast, and highly-optimized websites tailored to your unique brand identity and business objectives. Our development process focuses on performance, accessibility, and converting visitors into loyal customers.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    includes: [
      'Custom UI/UX Design', 'Responsive Layouts', 'SEO Optimization', 'CMS Integration', 
      'Performance Tuning', 'Cross-browser Compatibility', 'Analytics Setup', 'Security Audits'
    ],
    tech: [
      { name: 'React', icon: Atom }, { name: 'Next.js', icon: MonitorPlay }, { name: 'Node.js', icon: Server }
    ]
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    subtitle: 'Scale your online retail business',
    desc: 'From headless commerce architecture to custom Shopify themes, we build robust e-commerce platforms that handle high traffic, integrate seamlessly with your ERP, and provide an exceptional shopping experience.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop',
    includes: [
      'Headless Commerce', 'Custom Checkout Flows', 'Payment Gateway Integration', 'Inventory Sync', 
      'Subscription Management', 'Abandoned Cart Recovery', 'CRM Integration', 'Conversion Optimization'
    ],
    tech: [
      { name: 'Shopify', icon: ShoppingCart }, { name: 'PostgreSQL', icon: Database }, { name: 'React', icon: Atom }
    ]
  },
  {
    id: 'mobile-app',
    icon: Smartphone,
    title: 'Mobile App Development',
    subtitle: 'Engage users on every device',
    desc: 'We design and develop native and cross-platform mobile applications that offer intuitive user interfaces, fast performance, and powerful capabilities, keeping your audience engaged on the go.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
    includes: [
      'iOS Development', 'Android Development', 'Cross-Platform React Native', 'App Store Submission', 
      'Push Notifications', 'Offline Functionality', 'API Integrations', 'Ongoing Maintenance'
    ],
    tech: [
      { name: 'React Native', icon: Smartphone }, { name: 'Node.js', icon: Server }, { name: 'MongoDB', icon: Database }
    ]
  }
]

export default function ServicesPage() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <main className="min-h-screen bg-dark-950 pt-24 pb-32 relative">
      {/* Background */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/images/mesh-gradient.svg')] bg-cover bg-center mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <SectionTitle title="Our Services" subtitle="Comprehensive digital solutions engineered for growth" />
        </div>

        {/* Sticky Nav */}
        <div className="sticky top-20 z-50 mb-20 bg-dark-950/80 backdrop-blur-xl border-y border-white/10 py-4 flex flex-wrap justify-center gap-4">
          {servicesData.map(service => (
            <button
              key={service.id}
              onClick={() => scrollTo(service.id)}
              className="px-6 py-2 rounded-full border border-white/10 text-gray-400 hover:text-accent-cyan hover:border-accent-cyan transition-colors text-sm font-semibold"
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* Service Sections */}
        <div className="space-y-32">
          {servicesData.map((service, index) => {
            const Icon = service.icon
            const isEven = index % 2 === 0

            return (
              <section key={service.id} id={service.id} className="scroll-mt-40">
                <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
                  
                  {/* Content Left */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-1/2"
                  >
                    <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,217,255,0.1)]">
                      <Icon className="w-8 h-8 text-accent-cyan" />
                    </div>
                    <h2 className="text-4xl font-bold text-white mb-2">{service.title}</h2>
                    <h3 className="text-xl text-accent-cyan font-medium mb-6">{service.subtitle}</h3>
                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                      {service.desc}
                    </p>
                    
                    <h4 className="text-white font-bold mb-4">What's Included:</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                      {service.includes.map((item, i) => (
                        <motion.li 
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-3 text-gray-300"
                        >
                          <CheckCircle className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="flex gap-4">
                      <Button className="bg-accent-cyan text-dark-950 font-bold px-8 hover:bg-cyan-400 group">
                        Get Quote <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </motion.div>

                  {/* Image Right */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full lg:w-1/2"
                  >
                    <div className="relative rounded-3xl overflow-hidden group">
                      <div className="absolute inset-0 bg-accent-cyan/20 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
                      <div className="relative h-[500px] w-full border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                        <Image 
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      
                      {/* Floating Tech Badges */}
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-20">
                        {service.tech.map((t, i) => {
                          const TechIcon = t.icon
                          return (
                            <motion.div 
                              key={i}
                              initial={{ y: 20, opacity: 0 }}
                              whileInView={{ y: 0, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.4 + i * 0.1 }}
                              className="bg-dark-900 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl hover:border-accent-cyan hover:shadow-[0_0_15px_rgba(0,217,255,0.4)] transition-all"
                            >
                              <TechIcon className="w-4 h-4 text-accent-cyan" />
                              <span className="text-white text-xs font-bold">{t.name}</span>
                            </motion.div>
                          )
                        })}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-32 text-center bg-dark-800/50 border border-white/10 rounded-3xl p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/10 to-purple-500/10" />
          <h2 className="relative z-10 text-4xl font-bold text-white mb-6">Need a custom solution?</h2>
          <p className="relative z-10 text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Our team of experts is ready to analyze your requirements and propose the best technical architecture.
          </p>
          <Button className="relative z-10 px-8 py-4 text-lg bg-white text-dark-950 hover:bg-gray-200">
            Schedule a Free Consultation
          </Button>
        </div>

      </div>
    </main>
  )
}
