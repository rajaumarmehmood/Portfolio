'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Code, Database, Zap, Brain, Globe } from 'lucide-react'

// Curated showcase projects for the portfolio grid
const projects = [
  {
    name: 'GoRural',
    description:
      'Rural tourism marketplace with AI itinerary planning, provider onboarding, and secure booking flows.',
    tech: ['Next.js', 'Supabase', 'Framer Motion', 'AI'],
    github: 'https://github.com/rajaumarmehmood/GoRural',
    live: 'http://nck04wossookcsk0kw00ggs0.72.60.184.234.sslip.io/',
    status: 'private',
    category: 'Full Stack',
    featured: true,
    note: 'Live product with private repository — reach out for code access.',
  },
  {
    name: 'FitMaker · PALADIN',
    description:
      'Fitness coaching SaaS with subscription plans, progress tracking, and community success stories.',
    tech: ['Next.js', 'Stripe', 'Tailwind CSS', 'Supabase'],
    live: 'http://l80owc8cswk4ks44cg84kcok.72.60.184.234.sslip.io/',
    status: 'private',
    category: 'Full Stack',
    note: 'Client work — repository is private, showcasing product flow instead.',
  },
  {
    name: 'HOPE Interactive Site',
    description:
      'Minimalist landing experience for the HOPE collective with artist highlights and newsletter capture.',
    tech: ['Next.js', 'Radix UI', 'Framer Motion'],
    live: 'https://hope-uzw7.vercel.app/',
    status: 'private',
    category: 'Frontend',
    note: 'Frontend hosted on Vercel; codebase remains private per client request.',
  },
  {
    name: 'DRAVOX ERP/CRM',
    description:
      'Monday.com inspired ERP/CRM clone featuring workspaces, kanban boards, and analytics dashboards.',
    tech: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS'],
    live: 'https://monday-erp.vercel.app/',
    status: 'private',
    category: 'Enterprise',
    note: 'Enterprise clone with private GitHub repo.',
  },
  {
    name: 'Weather App + AI Chatbot',
    description:
      'Weather insights blended with a context-aware AI assistant backed by Firebase.',
    tech: ['React', 'Firebase', 'OpenWeather', 'AI Chatbot'],
    github: 'https://github.com/rajaumarmehmood/weather-app',
    live: 'https://weatherchatbot-438609.web.app/',
    status: 'public',
    category: 'Full Stack',
    featured: true,
  },
  {
    name: 'Customer Support Agent',
    description:
      'Autonomous customer-support workflow agent with status tracking and pluggable endpoints.',
    tech: ['Next.js', 'TypeScript', 'AI Agents'],
    github: 'https://github.com/rajaumarmehmood/CustomerSupportAgent',
    live: 'https://customersupportagent-1.onrender.com/',
    status: 'private',
    category: 'AI/ML',
    note: 'Live agent exposed via Render; repository kept private.',
  },
  {
    name: 'Google Forms GPT Extension',
    description:
      'Chrome extension that injects GPT-powered suggestions directly into Google Forms.',
    tech: ['Chrome Extension', 'JavaScript', 'OpenAI'],
    github: 'https://github.com/rajaumarmehmood/gform-gpt-extension',
    status: 'public',
    category: 'Extension',
  },
]

const categoryIcons: Record<string, any> = {
  'Frontend': Code,
  'Backend': Database,
  'Full Stack': Zap,
  'Data Science': Code,
  'Enterprise': Database,
  'Extension': Code,
  'AI/ML': Brain,
  'Desktop': Globe,
}

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/20 via-white/50 to-white/20 mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of projects showcasing my skills and experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const CategoryIcon = categoryIcons[project.category] || Code
            return (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="glass rounded-2xl p-6 transition-all duration-500 group relative overflow-hidden"
                whileHover={{ 
                  y: -15, 
                  scale: 1.02,
                  rotateY: 5,
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Animated overlay */}
                <motion.div
                  className="absolute inset-0 bg-white/5 rounded-2xl"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />
                
                {/* Subtle glow effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-white/10 rounded-2xl blur-xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Featured badge */}
                {project.featured && (
                  <motion.div
                    className="absolute top-4 right-4 z-20"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={inView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
                  >
                    <span className="text-xs px-3 py-1 bg-white/20 text-white rounded-full font-bold backdrop-blur-sm border border-white/30">
                      ⭐ Featured
                    </span>
                  </motion.div>
                )}

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                      >
                        <CategoryIcon className="w-7 h-7 text-white transition-colors" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold mb-1 text-white group-hover:scale-105 transition-transform">
                          {project.name}
                        </h3>
                        <span className="text-xs px-2 py-1 glass rounded-full text-gray-400 group-hover:bg-white/10 group-hover:text-white transition-all">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    <motion.span
                      className={`text-xs px-2 py-1 rounded-full border ${
                        project.status === 'public'
                          ? 'bg-white/10 text-white border-white/20'
                          : 'bg-white/5 text-rose-100 border-white/10'
                      }`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {project.status === 'public' ? 'Public' : 'Private'}
                    </motion.span>
                  </div>

                  <p className="text-gray-400 mb-4 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        className="text-xs px-3 py-1 glass rounded-full text-gray-400 group-hover:text-white group-hover:bg-white/10 transition-all"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: index * 0.1 + techIndex * 0.05 + 0.2 }}
                        whileHover={{ scale: 1.15, y: -3, rotate: [0, -5, 5, 0] }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs px-3 py-1 glass rounded-full text-gray-500">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 flex-wrap">
                    {project.status === 'public' && project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group/link"
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <motion.div
                          whileHover={{ rotate: [0, -15, 15, -15, 0], scale: 1.2 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Github size={18} />
                        </motion.div>
                        <span>View Code</span>
                      </motion.a>
                    )}
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-white hover:text-white transition-colors group/link"
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <motion.div
                          whileHover={{ rotate: [0, 15, -15, 15, 0], scale: 1.2 }}
                          transition={{ duration: 0.5 }}
                        >
                          <ExternalLink size={18} />
                        </motion.div>
                        <span>Live Demo</span>
                      </motion.a>
                    )}
                    {project.status === 'private' && (
                      <motion.span
                        className="flex items-center gap-2 text-xs px-3 py-1 glass rounded-full text-gray-300 border border-white/10"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <Github size={14} />
                        Private Repo
                      </motion.span>
                    )}
                  </div>
                  {project.note && (
                    <p className="text-xs text-gray-500 mt-3">
                      {project.note}
                    </p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/rajaumarmehmood"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Repositories
            <ExternalLink size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

