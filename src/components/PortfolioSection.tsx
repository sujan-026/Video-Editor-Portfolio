'use client';

import { motion } from 'framer-motion';
import { Play, ExternalLink, Eye, Calendar, Tag } from 'lucide-react';
import { useState } from 'react';

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'commercial', label: 'Commercials' },
    { id: 'reels', label: 'Social Reels' },
    { id: 'music', label: 'Music Videos' },
    { id: 'corporate', label: 'Corporate' },
  ];

  const portfolioItems = [
    {
      id: 1,
      title: 'Nike Air Max Campaign',
      category: 'commercial',
      thumbnail: '/api/placeholder/400/300',
      views: '12M',
      duration: '2:30',
      date: '2024',
      tags: ['Commercial', 'Sports', 'Cinematic'],
      description: 'High-energy commercial featuring dynamic product shots and athlete performances',
    },
    {
      id: 2,
      title: 'Viral TikTok Compilation',
      category: 'reels',
      thumbnail: '/api/placeholder/400/300',
      views: '25M',
      duration: '0:15',
      date: '2024',
      tags: ['Social Media', 'Viral', 'Gen-Z'],
      description: 'Fast-paced editing with trending transitions and effects',
    },
    {
      id: 3,
      title: 'Tech Startup Explainer',
      category: 'corporate',
      thumbnail: '/api/placeholder/400/300',
      views: '3.2M',
      duration: '1:45',
      date: '2024',
      tags: ['Corporate', 'Animation', 'Explainer'],
      description: 'Clean, modern video explaining complex technology in simple terms',
    },
    {
      id: 4,
      title: 'Artist Music Video',
      category: 'music',
      thumbnail: '/api/placeholder/400/300',
      views: '8.7M',
      duration: '3:42',
      date: '2023',
      tags: ['Music Video', 'Creative', 'Color Grading'],
      description: 'Artistic music video with creative visual storytelling and color manipulation',
    },
    {
      id: 5,
      title: 'Fashion Brand Reel',
      category: 'reels',
      thumbnail: '/api/placeholder/400/300',
      views: '15M',
      duration: '0:30',
      date: '2024',
      tags: ['Fashion', 'Lifestyle', 'Instagram'],
      description: 'Stylish fashion showcase with smooth transitions and aesthetic appeal',
    },
    {
      id: 6,
      title: 'Documentary Series',
      category: 'corporate',
      thumbnail: '/api/placeholder/400/300',
      views: '5.1M',
      duration: '12:15',
      date: '2023',
      tags: ['Documentary', 'Storytelling', 'Interview'],
      description: 'Compelling documentary series with expert interview editing and b-roll integration',
    },
  ];

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(160,32,240,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,0,255,0.1),transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-gradient mb-6">Our Creative Work</h2>
          <div className="gradient-divider w-24 mx-auto mb-6"></div>
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-12">
            Explore our diverse portfolio spanning commercials, social content, music videos, and more
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25'
                    : 'border-primary/30 text-white/80 hover:border-primary hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group card-glow overflow-hidden"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-[#FF00FF]/20"></div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/25"
                  >
                    <Play size={24} className="text-white ml-1" />
                  </motion.button>
                </div>

                {/* View Count Badge */}
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-2">
                  <Eye size={14} className="text-white" />
                  <span className="text-sm text-white">{item.views}</span>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-white">
                  {item.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-white group-hover:text-gradient transition-colors">
                    {item.title}
                  </h3>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="text-primary hover:text-white transition-colors"
                  >
                    <ExternalLink size={18} />
                  </motion.button>
                </div>

                <p className="text-white/70 mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full border border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-white/60">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {item.date}
                  </div>
                  <div className="flex items-center">
                    <Tag size={14} className="mr-1" />
                    {categories.find(cat => cat.id === item.category)?.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-12 py-4"
          >
            View Complete Portfolio
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
