'use client';

import { motion } from 'framer-motion';
import { Play, Zap, Camera, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const floatingIcons = [
    { icon: Play, delay: 0, x: 100, y: -50 },
    { icon: Camera, delay: 0.5, x: -80, y: 30 },
    { icon: Zap, delay: 1, x: 150, y: 100 },
    { icon: Sparkles, delay: 1.5, x: -120, y: -80 },
    { icon: Star, delay: 2, x: 80, y: 150 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  };

  const visualVariants = {
    hidden: { opacity: 0, x: 100, scale: 0.8 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 1.2, ease: 'easeOut' },
    },
  };

  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(160,32,240,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(160,32,240,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FF00FF]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text Content - Left Side */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-left"
        >
          <motion.div variants={textVariants} className="mb-6">
            <motion.span
              className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              ✨ Professional Video Editors
            </motion.span>
          </motion.div>

          <motion.h1
            variants={textVariants}
            className="hero-title mb-6 leading-tight"
          >
            WE CREATE
            <br />
            <span className="text-gradient">VISUAL</span>
            <br />
            MAGIC
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl text-white/80 mb-8 leading-relaxed max-w-lg"
          >
            Two elite video editors crafting extraordinary content that captivates audiences and transforms brands. From viral reels to cinematic commercials.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button
              size="lg"
              className="btn-primary text-lg px-8 py-4 group"
            >
              <Play className="mr-2 group-hover:scale-110 transition-transform" size={20} />
              View Our Work
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-white text-lg px-8 py-4 group"
            >
              <Zap className="mr-2 group-hover:rotate-12 transition-transform" size={20} />
              Get Quote
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6"
          >
            {[
              { number: '500+', label: 'Projects' },
              { number: '50M+', label: 'Views' },
              { number: '100%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-2xl font-bold text-gradient font-orbitron">
                  {stat.number}
                </div>
                <div className="text-sm text-white/60 uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual Content - Right Side */}
        <motion.div
          variants={visualVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          {/* Main Visual Container */}
          <div className="relative w-full h-96 lg:h-[500px]">
            {/* Central Glow Effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 via-[#FF00FF]/20 to-transparent blur-xl"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Abstract Shapes */}
            <motion.div
              className="absolute inset-0 rounded-2xl border border-primary/30 backdrop-blur-sm"
              animate={{
                borderColor: ['rgba(160,32,240,0.3)', 'rgba(255,0,255,0.5)', 'rgba(160,32,240,0.3)'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {/* Inner geometric shapes */}
              <div className="absolute inset-4 rounded-xl bg-gradient-to-br from-background/50 to-transparent flex items-center justify-center">
                <motion.div
                  className="w-32 h-32 border-2 border-primary rounded-full flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Play size={40} className="text-primary" />
                </motion.div>
              </div>
            </motion.div>

            {/* Lightning Effects */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 bg-gradient-to-b from-primary via-[#FF00FF] to-transparent opacity-60"
                style={{
                  height: '100px',
                  left: `${20 + i * 30}%`,
                  top: '20%',
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scaleY: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}
          </div>

          {/* Floating Icons */}
          {floatingIcons.map((item, index) => (
            <motion.div
              key={index}
              className="absolute text-primary/60"
              style={{
                left: `${item.x}px`,
                top: `${item.y}px`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3 + index,
                repeat: Infinity,
                delay: item.delay,
                ease: 'easeInOut',
              }}
            >
              <item.icon size={24} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
