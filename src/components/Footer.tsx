'use client';

import { motion } from 'framer-motion';
import { Instagram, Youtube, Twitter, Linkedin, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigationLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const services = [
    'Commercial Videos',
    'Social Media Content',
    'Music Videos',
    'Corporate Films',
    'Documentary Editing',
    'Color Grading',
  ];

  const socialLinks = [
    { 
      icon: Instagram, 
      href: '#', 
      label: 'Instagram',
      handle: '@eliteeditors',
      color: 'hover:text-pink-400' 
    },
    { 
      icon: Youtube, 
      href: '#', 
      label: 'YouTube',
      handle: 'Elite Editors',
      color: 'hover:text-red-400' 
    },
    { 
      icon: Twitter, 
      href: '#', 
      label: 'Twitter',
      handle: '@eliteeditors',
      color: 'hover:text-blue-400' 
    },
    { 
      icon: Linkedin, 
      href: '#', 
      label: 'LinkedIn',
      handle: 'Elite Editors',
      color: 'hover:text-blue-600' 
    },
  ];

  return (
    <footer className="bg-background-secondary border-t border-primary/20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#FF00FF]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold">
                <span className="font-orbitron text-gradient">ELITE</span>
                <span className="text-white ml-2">EDITORS</span>
              </h3>
              <p className="text-white/70 mt-2">
                Creating visual magic that captivates audiences and transforms brands
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-white/70">
                <Mail size={16} className="text-primary mr-3" />
                hello@eliteeditors.com
              </div>
              <div className="flex items-center text-white/70">
                <Phone size={16} className="text-primary mr-3" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center text-white/70">
                <MapPin size={16} className="text-primary mr-3" />
                Los Angeles, CA
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <h4 className="text-lg font-semibold text-white mb-6 font-orbitron uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.id}>
                  <motion.button
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/70 hover:text-primary transition-colors text-left"
                    whileHover={{ x: 5 }}
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <h4 className="text-lg font-semibold text-white mb-6 font-orbitron uppercase tracking-wide">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="text-white/70 hover:text-white/90 transition-colors">
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <h4 className="text-lg font-semibold text-white mb-6 font-orbitron uppercase tracking-wide">
              Follow Our Work
            </h4>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`group flex items-center space-x-3 p-3 bg-background/50 rounded-lg border border-primary/20 hover:border-primary/40 transition-all ${social.color}`}
                >
                  <social.icon size={18} className="flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white group-hover:text-current">
                      {social.label}
                    </div>
                    <div className="text-xs text-white/60 truncate">
                      {social.handle}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm text-white/80 mb-2">Ready to start your project?</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="text-primary hover:text-white font-medium text-sm transition-colors"
              >
                Get Free Quote →
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-primary/20 flex flex-col md:flex-row justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white/60 text-sm mb-4 md:mb-0"
          >
            © 2024 Elite Editors. All rights reserved. Crafted with ❤️ for creators worldwide.
          </motion.div>

          <div className="flex items-center space-x-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-white/60 hover:text-primary text-sm transition-colors"
            >
              Privacy Policy
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-white/60 hover:text-primary text-sm transition-colors"
            >
              Terms of Service
            </motion.button>
            
            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center text-white hover:text-white transition-all border border-primary/30"
            >
              <ArrowUp size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
