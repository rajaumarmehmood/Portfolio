'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Coffee, Rocket } from 'lucide-react'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-4xl mx-auto"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text"
          >
            About Me
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-white/20 via-white/50 to-white/20 mx-auto mb-12"
          />

          <motion.div
            variants={itemVariants}
            className="glass rounded-2xl p-8 md:p-12 mb-12"
          >
            <motion.p
              className="text-lg text-gray-300 leading-relaxed mb-6"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              I&apos;m a final-year BS Software Engineering student at FAST NUCES, passionate about building 
              modern web applications using the MERN stack. With expertise in React, Next.js, Node.js, 
              and AI chatbot integration, I specialize in creating seamless user experiences and solving 
              complex problems through code.
            </motion.p>
            <motion.p
              className="text-lg text-gray-300 leading-relaxed mb-6"
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              My journey includes freelancing since 2023, working on diverse projects from ERP systems 
              to AI-powered Chrome extensions. I&apos;ve also gained valuable experience through internships 
              at Chrio and SEAL Lab, where I contributed to production systems and research projects. 
              Currently, I&apos;m building a realtime AI personality voice chatbot using LangChain and FastAPI.
            </motion.p>
            <motion.p
              className="text-lg text-gray-300 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              When I&apos;m not coding, you can find me mentoring students as a Lab Demonstrator, exploring 
              new frameworks, or contributing to open-source projects. I&apos;m always eager to learn and 
              adapt to emerging technologies in the ever-evolving world of software development.
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Code,
                title: 'Clean Code',
                description: 'Writing maintainable and scalable code that stands the test of time',
              },
              {
                icon: Rocket,
                title: 'Performance',
                description: 'Optimizing applications for speed and efficiency',
              },
              {
                icon: Coffee,
                title: 'Passion',
                description: 'Driven by curiosity and love for creating amazing experiences',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="glass rounded-xl p-6 text-center group relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.2 }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.05,
                  rotateY: 5,
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Subtle overlay on hover */}
                <motion.div
                  className="absolute inset-0 bg-white/5 rounded-xl"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ 
                      rotate: [0, 360],
                      scale: [1, 1.3, 1.2],
                    }}
                    transition={{ 
                      duration: 0.8,
                      type: 'spring',
                      stiffness: 200,
                    }}
                  >
                    <item.icon className="w-12 h-12 mx-auto mb-4 text-white group-hover:text-white transition-colors" />
                  </motion.div>
                  <motion.h3
                    className="text-xl font-semibold mb-2 text-white"
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.title}
                  </motion.h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

