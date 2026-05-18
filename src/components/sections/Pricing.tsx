'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Check, X, Rocket, Star, Diamond } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: 'Starter',
      subtitle: 'Perfect for small projects',
      monthlyPrice: 2499,
      yearlyPrice: 24990,
      description: 'One-time project based',
      icon: Rocket,
      features: [
        { name: '5-page responsive website', included: true },
        { name: 'Basic SEO optimization', included: true },
        { name: 'Mobile-friendly design', included: true },
        { name: 'Contact form & analytics', included: true },
        { name: '1 month support included', included: true },
        { name: 'E-commerce integration', included: false },
        { name: 'Custom automation', included: false },
      ],
      highlighted: false,
      buttonText: 'Get Started',
    },
    {
      name: 'Professional',
      subtitle: 'Best for growing businesses',
      monthlyPrice: 5999,
      yearlyPrice: 59990,
      description: 'Customizable based on scope',
      icon: Star,
      features: [
        { name: 'Up to 20-page website', included: true },
        { name: 'Advanced SEO & analytics', included: true },
        { name: 'Responsive & mobile-first', included: true },
        { name: 'E-commerce integration', included: true },
        { name: 'Payment gateway setup', included: true },
        { name: 'Basic automation workflows', included: true },
        { name: '3 months support', included: true },
        { name: 'Performance optimization', included: true },
        { name: 'Custom backend development', included: false },
        { name: 'Dedicated account manager', included: false },
      ],
      highlighted: true,
      buttonText: 'Get Started',
    },
    {
      name: 'Enterprise',
      subtitle: 'Full-scale custom solutions',
      monthlyPrice: 'Custom',
      yearlyPrice: 'Custom',
      description: 'Based on specific requirements',
      icon: Diamond,
      features: [
        { name: 'Unlimited pages & features', included: true },
        { name: 'Advanced e-commerce solutions', included: true },
        { name: 'Full automation & integration', included: true },
        { name: 'Custom backend development', included: true },
        { name: 'Mobile app development', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: '24/7 priority support', included: true },
        { name: 'Advanced analytics & reporting', included: true },
        { name: 'Ongoing optimization', included: true },
        { name: 'Infrastructure management', included: true },
      ],
      highlighted: false,
      buttonText: 'Schedule Consultation',
    },
  ]

  return (
    <section id="pricing" className="relative py-32 bg-dark-900 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent-cyan/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Transparent Pricing"
          subtitle="Choose the perfect plan for your project. All prices include 24/7 support and free consultations."
        />

        {/* Toggle Switch */}
        <div className="flex justify-center items-center gap-4 mb-16">
          <span className={`text-lg font-medium transition-colors ${!isYearly ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-16 h-8 bg-dark-800 rounded-full relative p-1 cursor-pointer border border-white/10 hover:border-accent-cyan/50 transition-colors"
          >
            <motion.div
              className="w-6 h-6 bg-accent-cyan rounded-full shadow-[0_0_10px_rgba(0,217,255,0.5)]"
              animate={{ x: isYearly ? 32 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-lg font-medium transition-colors flex items-center gap-2 ${isYearly ? 'text-white' : 'text-gray-400'}`}>
            Yearly
            <span className="px-2 py-0.5 text-xs font-bold bg-accent-cyan/20 text-accent-cyan rounded-full">Save 17%</span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice
            
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: plan.highlighted ? 0 : 0.2 }}
                className={`relative group bg-dark-800/80 backdrop-blur-xl border ${plan.highlighted ? 'border-accent-cyan shadow-[0_0_30px_rgba(0,217,255,0.15)] scale-105 z-20' : 'border-white/10 hover:border-accent-cyan/50 z-10'} rounded-3xl p-8 flex flex-col transition-all duration-500 hover:-translate-y-2`}
              >
                {/* Most Popular Badge */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-cyan text-dark-950 px-4 py-1 rounded-full text-xs font-bold tracking-wider shadow-[0_0_15px_rgba(0,217,255,0.5)] animate-pulse">
                    MOST POPULAR
                  </div>
                )}

                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/0 to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

                {/* Header */}
                <div className="mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${plan.highlighted ? 'bg-gradient-to-br from-accent-cyan to-blue-500 text-white shadow-[0_0_20px_rgba(0,217,255,0.4)]' : 'bg-dark-900 border border-white/5 text-accent-cyan'}`}>
                    <Icon className="w-7 h-7 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm">{plan.subtitle}</p>
                </div>

                {/* Price */}
                <div className="mb-8 pb-8 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    {typeof price === 'number' && <span className="text-2xl font-bold text-gray-400">$</span>}
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={price}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className={`font-bold ${plan.highlighted ? 'text-5xl text-accent-cyan' : 'text-4xl text-white'}`}
                      >
                        {typeof price === 'number' ? price.toLocaleString() : price}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{plan.description}</p>
                </div>

                {/* Features */}
                <ul className="flex-grow space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      {feature.included ? (
                        <div className="mt-1 w-5 h-5 rounded-full bg-accent-cyan/20 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-accent-cyan" strokeWidth={3} />
                        </div>
                      ) : (
                        <div className="mt-1 w-5 h-5 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                          <X className="w-3 h-3 text-gray-500" strokeWidth={3} />
                        </div>
                      )}
                      <span className={`text-sm ${feature.included ? 'text-gray-300' : 'text-gray-500 line-through'}`}>
                        {feature.name}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {/* Button */}
                <Button
                  variant={plan.highlighted ? 'primary' : 'outline'}
                  className={`w-full py-6 text-sm ${!plan.highlighted && 'border-white/20 text-white hover:bg-white/5 hover:border-accent-cyan'}`}
                >
                  {plan.buttonText}
                </Button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
