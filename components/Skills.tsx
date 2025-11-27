'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skills = [
  { name: 'Next.js', level: 90, color: 'from-white to-gray-400' },
  { name: 'React', level: 95, color: 'from-white to-gray-300' },
  { name: 'TypeScript', level: 90, color: 'from-white to-gray-400' },
  { name: 'Node.js', level: 85, color: 'from-gray-300 to-gray-500' },
  { name: 'Python', level: 80, color: 'from-gray-300 to-gray-500' },
  { name: 'PostgreSQL', level: 85, color: 'from-white to-gray-400' },
  { name: 'MongoDB', level: 80, color: 'from-gray-300 to-gray-500' },
  { name: 'Tailwind CSS', level: 95, color: 'from-white to-gray-300' },
  { name: 'Docker', level: 75, color: 'from-gray-300 to-gray-500' },
  { name: 'AWS', level: 70, color: 'from-gray-300 to-gray-500' },
  { name: 'Git', level: 90, color: 'from-white to-gray-400' },
  { name: 'Framer Motion', level: 85, color: 'from-white to-gray-400' },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/20 via-white/50 to-white/20 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              animate={inView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="glass rounded-xl p-6 group relative overflow-hidden"
              whileHover={{ 
                scale: 1.05, 
                y: -5,
                rotateY: 5,
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-white/5 rounded-xl"
                initial={{ scale: 0.9, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-3">
                  <motion.span 
                    className="text-lg font-semibold text-white group-hover:scale-110 transition-transform"
                    whileHover={{ scale: 1.15, x: 5 }}
                  >
                    {skill.name}
                  </motion.span>
                  <motion.span 
                    className="text-sm text-gray-400 group-hover:text-white transition-colors font-bold"
                    whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden relative">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 1.2, ease: 'easeOut' }}
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 0.5,
                      }}
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-semibold mb-6">Also Familiar With</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {[
              'Supabase', 'Vite', 'Jest', 'Cypress', 'Redis', 'GraphQL',
              'REST APIs', 'Microservices', 'CI/CD', 'Linux', 'Nginx',
              'WebSockets', 'OAuth', 'JWT', 'Prisma', 'Zustand', 'React Query'
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + index * 0.05 }}
                className="glass px-4 py-2 rounded-full text-sm hover:scale-110 transition-transform cursor-default"
                whileHover={{ scale: 1.1 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

