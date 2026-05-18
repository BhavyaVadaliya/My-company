'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Button } from '@/components/ui/Button'
import { Target, Eye, Zap, Shield, Users, Award, Briefcase, Globe, Heart, CheckCircle } from 'lucide-react'

export default function AboutPage() {
  const values = [
    { icon: Zap, title: 'Innovation', desc: 'Constantly pushing boundaries to deliver cutting-edge solutions.' },
    { icon: Shield, title: 'Integrity', desc: 'Transparent communication and honest business practices.' },
    { icon: Users, title: 'Collaboration', desc: 'Working closely with our clients as true partners.' },
    { icon: Award, title: 'Excellence', desc: 'Uncompromising quality in every line of code we write.' },
  ]

  const timeline = [
    { year: '2019', title: 'Company Founded', desc: 'Started with a vision to revolutionize digital transformation.' },
    { year: '2020', title: '50+ Clients Served', desc: 'Expanded our operations and client base rapidly.' },
    { year: '2021', title: 'Expanded Services', desc: 'Added AI and Automation to our core offerings.' },
    { year: '2022', title: '100+ Team Members', desc: 'Grew our team of experts globally.' },
    { year: '2023', title: 'International Presence', desc: 'Opened offices in Europe and Asia.' },
    { year: '2024', title: 'Industry Awards', desc: 'Recognized as a top digital agency.' },
  ]

  const stats = [
    { value: '10+', label: 'Years in Business' },
    { value: '500+', label: 'Projects Completed' },
    { value: '200+', label: 'Happy Clients' },
    { value: '50+', label: 'Team Members' },
    { value: '15+', label: 'Countries Served' },
    { value: '99%', label: 'Success Rate' },
  ]

  const team = [
    { name: 'David Reynolds', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop' },
    { name: 'Sarah Chen', role: 'Chief Technology Officer', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop' },
    { name: 'Michael Ross', role: 'Head of Design', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop' },
    { name: 'Elena Rodriguez', role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop' },
  ]

  return (
    <main className="min-h-screen bg-dark-950 pt-24 pb-16">
      
      {/* Header Section */}
      <section className="relative py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-dark-950 to-accent-cyan/10" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            About Our Company
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400"
          >
            We combine innovation, expertise, and dedication to deliver exceptional results for forward-thinking businesses.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision & Values */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark-800/50 p-10 rounded-3xl border border-white/5"
          >
            <Target className="w-12 h-12 text-accent-cyan mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Our mission is to empower businesses through innovative digital solutions. We strive to bridge the gap between complex technology and business growth, creating tools that make our clients more efficient and profitable.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark-800/50 p-10 rounded-3xl border border-white/5"
          >
            <Eye className="w-12 h-12 text-purple-500 mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              To be the world's leading digital transformation partner, known for our uncompromising quality, innovative approach, and the profound impact we create for businesses navigating the digital age.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <h2 className="text-3xl font-bold text-center text-white mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => {
            const Icon = value.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-dark-900 border border-white/5 p-6 rounded-2xl hover:border-accent-cyan/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent-cyan/10 transition-colors">
                  <Icon className="w-6 h-6 text-gray-400 group-hover:text-accent-cyan transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-gray-400">{value.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Story & Timeline */}
      <section className="py-24 bg-dark-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle title="Our Story" subtitle="A journey of continuous growth and innovation" />
            <div className="space-y-6 text-gray-400 text-lg mt-8">
              <p>
                Founded in 2019, Your IT Company started with a simple belief: technology should enable businesses to grow effortlessly, not complicate their operations. What began as a small team of passionate developers has now grown into a global digital agency.
              </p>
              <p>
                Over the years, we've successfully navigated the rapidly changing tech landscape, mastering new frameworks, adopting AI methodologies, and refining our processes to deliver unparalleled value to our clients.
              </p>
              <p>
                Today, we are proud to be the trusted technology partner for hundreds of businesses worldwide, from ambitious startups to Fortune 500 enterprises.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative border-l-2 border-white/10 pl-8 space-y-12 py-4">
            {timeline.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-dark-950 border-2 border-accent-cyan shadow-[0_0_10px_rgba(0,217,255,0.5)]" />
                <span className="text-accent-cyan font-mono font-bold">{item.year}</span>
                <h4 className="text-xl font-bold text-white mt-1 mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-800/30 border border-white/5 rounded-2xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-accent-cyan mb-2">{stat.value}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-dark-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Meet Our Expert Team" subtitle="The brilliant minds behind our successful projects" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-3xl overflow-hidden bg-dark-800 border border-white/5"
              >
                <div className="relative h-80 w-full overflow-hidden">
                  <Image 
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent opacity-80" />
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 text-center transform transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-accent-cyan text-sm mb-4">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-4xl font-bold text-white mb-6">Ready to Build Something Amazing?</h2>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Join hundreds of other businesses that have trusted us with their digital transformation.
        </p>
        <Button className="px-8 py-4 text-lg bg-accent-cyan text-dark-950 hover:bg-cyan-400">
          Let's Work Together
        </Button>
      </section>

    </main>
  )
}
