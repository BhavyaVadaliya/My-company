'use client'

import { motion } from 'framer-motion'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Star, Quote, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'Nexus Fashion',
    industry: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    text: 'Working with this team completely transformed our online presence. Our conversion rates increased by 150% within the first three months of launching the new headless Shopify platform.',
    rating: 5,
    location: 'USA'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'CTO',
    company: 'HealthSync SaaS',
    industry: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    text: 'The technical expertise and agile approach demonstrated during our SaaS rebuild was phenomenal. They didn\'t just write code; they solved complex architectural challenges proactively.',
    rating: 5,
    location: 'Canada'
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'Operations Director',
    company: 'GlobalLogistics',
    industry: 'Automation',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    text: 'Our manual processes were costing us thousands of hours. The custom ERP automation pipeline they developed has saved us incredible amounts of time and drastically reduced human error.',
    rating: 5,
    location: 'UK'
  }
]

export const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-32 bg-dark-950 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-blue-500/5 to-transparent blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-radial from-purple-500/5 to-transparent blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          title="What Our Clients Say"
          subtitle="Real feedback from real clients who've transformed their business with us"
        />

        {/* Top Trust Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-dark-800/80 border border-white/10 backdrop-blur-sm shadow-[0_0_20px_rgba(0,217,255,0.1)]">
            <ShieldCheck className="w-5 h-5 text-accent-cyan" />
            <span className="text-white font-bold tracking-wide">4.9/5 Average Rating</span>
            <div className="flex gap-1 ml-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-accent-cyan text-accent-cyan" />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative bg-dark-800/40 backdrop-blur-md border border-white/5 p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:bg-dark-800/80 hover:shadow-[0_20px_40px_rgba(0,217,255,0.1)] hover:border-accent-cyan/30 flex flex-col h-full"
            >
              {/* Large Quote Icon */}
              <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                <Quote className="w-16 h-16 text-accent-cyan" strokeWidth={1} />
              </div>

              {/* Text Content */}
              <div className="flex-grow relative z-10">
                {/* Animated Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', delay: index * 0.2 + i * 0.1 }}
                    >
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 group-hover:fill-accent-cyan group-hover:text-accent-cyan transition-colors duration-300" />
                    </motion.div>
                  ))}
                </div>

                <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10 group-hover:text-white transition-colors duration-300">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Client Profile */}
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10 relative z-10">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-transparent group-hover:border-accent-cyan transition-colors duration-300">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role}, <span className="text-accent-cyan font-medium">{testimonial.company}</span>
                  </p>
                </div>
              </div>

              {/* Badges */}
              <div className="absolute -top-3 -left-3 flex gap-2">
                <div className="px-3 py-1 bg-dark-900 border border-white/10 rounded-full text-xs font-semibold text-gray-300 shadow-lg">
                  {testimonial.industry}
                </div>
                <div className="px-3 py-1 bg-dark-900 border border-white/10 rounded-full text-xs font-semibold text-gray-400 shadow-lg">
                  {testimonial.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 hover:border-accent-cyan px-8">
            See More Reviews
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
