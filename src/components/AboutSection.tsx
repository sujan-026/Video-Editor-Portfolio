'use client';

import { motion } from 'framer-motion';
import { Award, GraduationCap, Users, Zap, Camera, Edit, Palette, Trophy } from 'lucide-react';

const AboutSection = () => {
  const editors = [
    {
      name: 'Alex Rivera',
      role: 'Creative Director & Senior Editor',
      image: '/api/placeholder/300/300',
      bio: 'With 8+ years of experience in video production, Alex specializes in cinematic storytelling and brand commercials. Known for innovative transitions and color grading mastery.',
      education: [
        { degree: 'Bachelor of Fine Arts', school: 'NYU Tisch School of Arts', year: '2016' },
        { degree: 'Adobe Certified Expert', school: 'Adobe Systems', year: '2020' },
      ],
      specialties: ['Cinematic Editing', 'Color Grading', 'Motion Graphics', 'Brand Films'],
      achievements: ['50M+ Views Generated', 'Award Winner - Best Commercial 2023', '100+ Brand Partnerships'],
    },
    {
      name: 'Jordan Kim',
      role: 'Digital Content Specialist',
      image: '/api/placeholder/300/300',
      bio: 'Jordan brings viral content expertise and social media mastery to every project. Specializing in short-form content, reels, and trending video formats that capture Gen-Z audiences.',
      education: [
        { degree: 'Media Production Degree', school: 'UCLA Film School', year: '2018' },
        { degree: 'Social Media Marketing', school: 'Google Digital Academy', year: '2021' },
      ],
      specialties: ['Viral Content', 'Social Media Reels', 'Trend Analysis', 'Youth Marketing'],
      achievements: ['100M+ Reel Views', 'Top Creator Collaborator 2024', '500+ Viral Videos'],
    },
  ];

  const services = [
    { icon: Camera, title: 'Video Production', description: 'End-to-end video creation' },
    { icon: Edit, title: 'Post-Production', description: 'Professional editing & effects' },
    { icon: Palette, title: 'Color Grading', description: 'Cinematic color correction' },
    { icon: Zap, title: 'Motion Graphics', description: 'Dynamic animations & text' },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background-secondary"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-gradient mb-6">Meet The Team</h2>
          <div className="gradient-divider w-24 mx-auto mb-6"></div>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Two passionate creators united by a vision to push the boundaries of visual storytelling
          </p>
        </motion.div>

        {/* Editor Profiles */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {editors.map((editor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="card-glow p-8"
            >
              {/* Profile Image */}
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-[#FF00FF] rounded-full blur-lg opacity-50"></div>
                  <div className="relative w-full h-full bg-gradient-to-br from-primary/20 to-[#FF00FF]/20 rounded-full flex items-center justify-center border border-primary/30">
                    <Users size={48} className="text-primary" />
                  </div>
                </div>
              </div>

              {/* Basic Info */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold font-orbitron text-gradient mb-2">
                  {editor.name}
                </h3>
                <p className="text-primary mb-4">{editor.role}</p>
                <p className="text-white/80 leading-relaxed">{editor.bio}</p>
              </div>

              {/* Education */}
              <div className="mb-6">
                <h4 className="flex items-center text-lg font-semibold mb-4 text-white">
                  <GraduationCap className="mr-2 text-primary" size={20} />
                  Education
                </h4>
                <div className="space-y-3">
                  {editor.education.map((edu, eduIndex) => (
                    <div key={eduIndex} className="bg-background/50 p-3 rounded-lg border border-primary/20">
                      <div className="font-medium text-white">{edu.degree}</div>
                      <div className="text-sm text-white/60">{edu.school} • {edu.year}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-4 text-white">Specialties</h4>
                <div className="flex flex-wrap gap-2">
                  {editor.specialties.map((specialty, specIndex) => (
                    <span
                      key={specIndex}
                      className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full border border-primary/30"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="flex items-center text-lg font-semibold mb-4 text-white">
                  <Trophy className="mr-2 text-primary" size={20} />
                  Key Achievements
                </h4>
                <ul className="space-y-2">
                  {editor.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-center text-white/80">
                      <Award className="mr-2 text-primary flex-shrink-0" size={16} />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl font-bold font-orbitron text-gradient mb-12">Our Services</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group p-6 rounded-lg border border-primary/20 bg-background/50 backdrop-blur-sm hover:bg-primary/10 transition-all duration-300"
              >
                <div className="mb-4">
                  <service.icon 
                    size={48} 
                    className="mx-auto text-primary group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>
                <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gradient transition-colors">
                  {service.title}
                </h4>
                <p className="text-white/70 group-hover:text-white/90 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
