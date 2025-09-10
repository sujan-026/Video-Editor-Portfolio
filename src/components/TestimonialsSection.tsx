'use client';

import { motion } from 'framer-motion';
import { Star, Quote, Verified } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Brand Manager',
      company: 'Nike',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Working with this team was incredible! They transformed our brand vision into a viral campaign that exceeded all expectations. The attention to detail and creative flair is unmatched.',
      project: 'Air Max Campaign',
      verified: true,
    },
    {
      id: 2,
      name: 'Marcus Chen',
      role: 'Content Creator',
      company: '@marcustech',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'These editors understand social media like no one else. My engagement skyrocketed after they started editing my content. Pure magic in every frame!',
      project: 'Social Media Content',
      verified: true,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Marketing Director',
      company: 'Tesla',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Professional, creative, and incredibly talented. They delivered a corporate video that was both informative and visually stunning. Our stakeholders were blown away.',
      project: 'Corporate Video',
      verified: true,
    },
    {
      id: 4,
      name: 'DJ Phoenix',
      role: 'Music Artist',
      company: 'Independent',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'The music video they created for my latest track perfectly captured the vibe I was going for. The color grading and effects were next level. Highly recommend!',
      project: 'Music Video',
      verified: true,
    },
    {
      id: 5,
      name: 'Alex Thompson',
      role: 'Startup Founder',
      company: 'TechFlow',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'They took our complex product and made it accessible through brilliant video storytelling. The explainer video they created helped us secure our Series A funding.',
      project: 'Explainer Video',
      verified: true,
    },
    {
      id: 6,
      name: 'Jessica Wu',
      role: 'Fashion Influencer',
      company: '@jessicastyle',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'The aesthetic and quality of their work is incredible. Every video feels like a work of art. My followers always ask who edits my content now!',
      project: 'Fashion Content',
      verified: true,
    },
  ];

  return (
    <section id="testimonials" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background-secondary via-background to-background-secondary"></div>
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/6 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-[#FF00FF]/10 rounded-full blur-3xl"></div>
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
          <h2 className="section-title text-gradient mb-6">What Clients Say</h2>
          <div className="gradient-divider w-24 mx-auto mb-6"></div>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Trusted by brands, creators, and artists worldwide for exceptional video editing
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative group"
            >
              {/* Card Background with Glow */}
              <div className="absolute inset-0 bg-primary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative bg-primary text-white p-8 rounded-lg shadow-lg overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
                </div>

                {/* Quote Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="absolute top-6 right-6 opacity-20"
                >
                  <Quote size={48} />
                </motion.div>

                {/* Rating Stars */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <motion.div
                      key={starIndex}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 + starIndex * 0.1 }}
                    >
                      <Star size={18} className="fill-current text-yellow-300" />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-white/95 mb-6 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </blockquote>

                {/* Project Tag */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm">
                    {testimonial.project}
                  </span>
                </div>

                {/* Client Info */}
                <div className="flex items-center">
                  {/* Avatar */}
                  <div className="relative mr-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-white/30 rounded-full"></div>
                    </div>
                    {testimonial.verified && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <Verified size={12} className="text-white" />
                      </div>
                    )}
                  </div>

                  {/* Name and Role */}
                  <div className="flex-1">
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-white/80">{testimonial.role}</div>
                    <div className="text-xs text-white/60">{testimonial.company}</div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-full"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: '150+', label: 'Happy Clients' },
              { number: '500+', label: 'Projects Completed' },
              { number: '100M+', label: 'Total Views' },
              { number: '5.0★', label: 'Average Rating' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient font-orbitron mb-2">
                  {stat.number}
                </div>
                <div className="text-white/60 uppercase tracking-wide text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
