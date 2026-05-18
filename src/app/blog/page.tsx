'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Search, ArrowRight, Clock, User, Calendar } from 'lucide-react'

const categories = ['All', 'Web Development', 'Automation', 'E-commerce', 'React Tips', 'Business']

const posts = [
  {
    id: 1,
    title: 'The Future of Headless E-commerce with Shopify and Next.js',
    excerpt: 'Discover why leading brands are migrating to headless commerce and how it drastically improves conversion rates and site performance.',
    category: 'E-commerce',
    author: 'Sarah Chen',
    authorImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop',
    date: 'Oct 24, 2024',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop',
    featured: true
  },
  {
    id: 2,
    title: 'Mastering React Server Components in App Router',
    excerpt: 'A comprehensive guide to understanding and implementing React Server Components for optimal web performance.',
    category: 'React Tips',
    author: 'David Reynolds',
    authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop',
    date: 'Oct 18, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    featured: false
  },
  {
    id: 3,
    title: 'Automating Your Business Processes with Python',
    excerpt: 'Learn how to identify bottlenecks in your workflow and automate them using Python scripts and cloud functions.',
    category: 'Automation',
    author: 'Elena Rodriguez',
    authorImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop',
    date: 'Oct 12, 2024',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    featured: false
  },
  {
    id: 4,
    title: '5 Web Design Trends Dominating 2024',
    excerpt: 'From glassmorphism to dynamic meshes, explore the visual trends that are shaping modern digital experiences.',
    category: 'Web Development',
    author: 'Michael Ross',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',
    date: 'Oct 05, 2024',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
    featured: false
  },
  {
    id: 5,
    title: 'Scaling Your Startup: Tech Debt vs Feature Delivery',
    excerpt: 'Balancing the need to ship quickly with the necessity of maintaining a clean, scalable codebase.',
    category: 'Business',
    author: 'Sarah Chen',
    authorImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop',
    date: 'Sep 28, 2024',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800&auto=format&fit=crop',
    featured: false
  },
  {
    id: 6,
    title: 'Maximizing ROI with Custom Software Solutions',
    excerpt: 'Why off-the-shelf software might be holding your business back and how custom solutions provide long-term value.',
    category: 'Business',
    author: 'David Reynolds',
    authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop',
    date: 'Sep 20, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    featured: false
  }
]

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const featuredPost = posts.find(p => p.featured)
  
  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch && !post.featured
  })

  return (
    <main className="min-h-screen bg-dark-950 pt-24 pb-32">
      
      {/* Header */}
      <section className="relative py-20 overflow-hidden text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 to-transparent pointer-events-none" />
        <SectionTitle title="Blog & Resources" subtitle="Insights, tutorials, and thought leadership from our experts" />
        
        {/* Search */}
        <div className="max-w-xl mx-auto mt-10 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-dark-900 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,217,255,0.2)] transition-all"
          />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Featured Post */}
        {featuredPost && activeCategory === 'All' && !searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20 rounded-3xl overflow-hidden bg-dark-800/50 border border-white/10 group cursor-pointer hover:border-accent-cyan/50 transition-colors duration-500 flex flex-col lg:flex-row"
          >
            <div className="lg:w-3/5 relative h-[300px] lg:h-auto overflow-hidden">
              <Image 
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 bg-accent-cyan text-dark-950 text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                FEATURED
              </div>
            </div>
            <div className="lg:w-2/5 p-10 flex flex-col justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/0 to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-accent-cyan font-semibold text-sm mb-4">{featuredPost.category}</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 group-hover:text-accent-cyan transition-colors">{featuredPost.title}</h2>
              <p className="text-gray-400 text-lg mb-8">{featuredPost.excerpt}</p>
              
              <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 relative rounded-full overflow-hidden">
                    <Image src={featuredPost.authorImage} alt={featuredPost.author} fill className="object-cover" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{featuredPost.author}</div>
                    <div className="text-gray-500 text-xs flex items-center gap-2">
                      <Calendar className="w-3 h-3" /> {featuredPost.date}
                    </div>
                  </div>
                </div>
                <div className="text-accent-cyan font-semibold flex items-center gap-2">
                  Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className="relative px-6 py-2 text-sm font-medium rounded-full transition-colors duration-300 z-10"
            >
              <span className={`relative z-10 ${activeCategory === category ? 'text-dark-950' : 'text-gray-400 hover:text-white'}`}>
                {category}
              </span>
              {activeCategory === category && (
                <motion.div
                  layoutId="blogTab"
                  className="absolute inset-0 bg-accent-cyan rounded-full shadow-[0_0_15px_rgba(0,217,255,0.4)]"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, i) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group bg-dark-800 rounded-2xl overflow-hidden border border-white/5 hover:border-accent-cyan/30 transition-all duration-500 hover:-translate-y-2 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image 
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-dark-950/80 backdrop-blur-md border border-white/10 text-accent-cyan text-xs font-bold px-3 py-1 rounded-full group-hover:bg-accent-cyan group-hover:text-dark-950 transition-colors">
                    {post.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-cyan transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 mb-6 line-clamp-3 text-sm flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 relative rounded-full overflow-hidden">
                        <Image src={post.authorImage} alt={post.author} fill className="object-cover" />
                      </div>
                      <div className="text-gray-400 text-xs">
                        <span className="text-white font-medium block">{post.author}</span>
                        {post.date}
                      </div>
                    </div>
                    <div className="flex items-center text-accent-cyan text-sm font-semibold group-hover:text-cyan-400">
                      Read <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredPosts.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500">
              No posts found matching your criteria.
            </div>
          )}
        </motion.div>

      </div>
    </main>
  )
}
