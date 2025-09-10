'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Youtube, Twitter, Linkedin, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'hello@eliteeditors.com',
      subtitle: 'response within 24 hours',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+1 (555) 123-4567',
      subtitle: 'Mon-Fri 9AM-6PM EST',
    },
    {
      icon: MapPin,
      title: 'Based In',
      details: 'Los Angeles, CA',
      subtitle: 'Working globally',
    },
  ];

  const projectTypes = [
    'Commercial/Advertisement',
    'Social Media Content',
    'Music Video',
    'Corporate Video',
    'Documentary',
    'Event Coverage',
    'Other',
  ];

  const budgetRanges = [
    'Under $1,000',
    '$1,000 - $5,000',
    '$5,000 - $15,000',
    '$15,000 - $50,000',
    '$50,000+',
    'Let\'s Discuss',
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-400' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-red-400' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-600' },
  ];

  return (
    <section id="contact" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(160,32,240,0.15),transparent_50%)]"></div>
        <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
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
          <h2 className="section-title text-gradient mb-6">Let's Create Together</h2>
          <div className="gradient-divider w-24 mx-auto mb-6"></div>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Ready to bring your vision to life? Get in touch and let's discuss your next project
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="card-glow p-8"
          >
            <h3 className="text-2xl font-bold text-gradient font-orbitron mb-6">
              Start Your Project
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-white mb-2 block">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-background-secondary border-primary/30 text-white focus:border-primary"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-white mb-2 block">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-background-secondary border-primary/30 text-white focus:border-primary"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="company" className="text-white mb-2 block">
                  Company/Brand
                </Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="bg-background-secondary border-primary/30 text-white focus:border-primary"
                  placeholder="Your Company Name"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="projectType" className="text-white mb-2 block">
                    Project Type *
                  </Label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 bg-background-secondary border border-primary/30 text-white focus:border-primary rounded-md"
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type, index) => (
                      <option key={index} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="budget" className="text-white mb-2 block">
                    Budget Range
                  </Label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-background-secondary border border-primary/30 text-white focus:border-primary rounded-md"
                  >
                    <option value="">Select budget</option>
                    {budgetRanges.map((range, index) => (
                      <option key={index} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="message" className="text-white mb-2 block">
                  Project Details *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="bg-background-secondary border-primary/30 text-white focus:border-primary resize-none"
                  placeholder="Tell us about your project, vision, timeline, and any specific requirements..."
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full btn-primary text-lg py-4 group"
              >
                <Send className="mr-2 group-hover:translate-x-1 transition-transform" size={20} />
                Send Project Inquiry
              </Button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="card-glow p-8">
              <h3 className="text-2xl font-bold text-gradient font-orbitron mb-6">
                Get In Touch
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-4 rounded-lg border border-primary/20 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <info.icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{info.title}</h4>
                      <p className="text-primary mb-1">{info.details}</p>
                      <p className="text-white/60 text-sm">{info.subtitle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="card-glow p-8">
              <h4 className="text-xl font-bold text-white mb-4">Why Choose Us?</h4>
              <div className="space-y-4">
                <div className="flex items-center text-white/80">
                  <Clock size={18} className="text-primary mr-3 flex-shrink-0" />
                  Fast turnaround (24-72 hours)
                </div>
                <div className="flex items-center text-white/80">
                  <DollarSign size={18} className="text-primary mr-3 flex-shrink-0" />
                  Competitive pricing
                </div>
                <div className="flex items-center text-white/80">
                  <Mail size={18} className="text-primary mr-3 flex-shrink-0" />
                  Free consultation & quote
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="card-glow p-8">
              <h4 className="text-xl font-bold text-white mb-4">Follow Our Work</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-white/60 transition-colors ${social.color}`}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
