'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    title: 'Freelance Developer',
    company: 'Remote',
    location: 'Remote',
    period: 'Sep 2023 - Present',
    description: [
      'Delivered MERN and Python projects including QA testing, ERP systems, e-commerce platforms, and browser extensions',
      'Currently building a NUST school website with modern web technologies',
      'Worked with various clients to deliver high-quality, scalable solutions',
      'Implemented responsive designs and optimized applications for performance',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Python', 'Firebase'],
  },
  {
    title: 'Software Development Intern',
    company: 'Chrio',
    location: 'Remote',
    period: 'Jul 2024 - Sep 2024',
    description: [
      'Contributed to the Chrio Management System focusing on recruitment and workflow features',
      'Maintained and improved the deployed portfolio site',
      'Collaborated with the team to implement new features and fix bugs',
      'Gained experience working in a professional development environment',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Git', 'Agile'],
  },
  {
    title: 'Intern',
    company: 'SEAL Lab, FAST NUCES',
    location: 'Islamabad, Pakistan',
    period: 'Jul 2024 - Aug 2024',
    description: [
      'Built web modules and automation testing solutions',
      'Provided research support in networking and software tasks',
      'Worked on various research projects and contributed to lab initiatives',
      'Gained hands-on experience in software development and testing',
    ],
    technologies: ['Python', 'Web Development', 'Automation', 'Testing'],
  },
  {
    title: 'Lab Demonstrator',
    company: 'FAST NUCES',
    location: 'Islamabad, Pakistan',
    period: 'Feb 2024 - Aug 2024',
    description: [
      'Assisted in labs for Python, C++, and Databases courses',
      'Mentored FYP (Final Year Project) students and provided guidance',
      'Taught practical programming concepts and helped students understand complex topics',
      'Contributed to creating a supportive learning environment',
    ],
    technologies: ['Python', 'C++', 'SQL', 'Teaching', 'Mentoring'],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/20 via-white/50 to-white/20 mx-auto" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, scale: 0.9 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6, type: 'spring', stiffness: 100 }}
                className="glass rounded-xl p-8 relative group overflow-hidden"
                whileHover={{ 
                  scale: 1.02, 
                  y: -5,
                  boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)',
                }}
              >
                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 bg-white/5 rounded-xl"
                  initial={{ scale: 0.95, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-24 bottom-0 w-0.5 bg-gradient-to-b from-white/20 via-white/50 to-white/20" />
              )}

              <div className="flex items-start gap-6 relative z-10">
                <motion.div
                  className="glass p-4 rounded-full group-hover:bg-white/10 transition-colors"
                  whileHover={{ 
                    rotate: [0, 360],
                    scale: [1, 1.2, 1.1],
                  }}
                  transition={{ 
                    duration: 0.8,
                    type: 'spring',
                    stiffness: 200,
                  }}
                >
                  <Briefcase className="w-6 h-6 text-white transition-colors" />
                </motion.div>

                <div className="flex-1">
                  <motion.h3 
                    className="text-2xl font-semibold mb-2 text-white"
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    {exp.title}
                  </motion.h3>
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-gray-400">
                    <div className="flex items-center gap-2">
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-gray-300 flex items-start gap-2">
                        <span className="text-blue-400 mt-2">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 glass rounded-full text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

