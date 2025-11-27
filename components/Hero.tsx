'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import Particles from './Particles'
import MorphingBlob from './MorphingBlob'
import FloatingShapes from './FloatingShapes'
import CursorTrail from './CursorTrail'
import StaggeredText from './StaggeredText'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 })
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 700 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)
  const centerX = windowSize.width / 2
  const centerY = windowSize.height / 2

  const lightX = useTransform(x, (value) => value - 300)
  const lightY = useTransform(y, (value) => value - 300)
  const titleX = useTransform(x, (value) => (value - centerX) * 0.02)
  const titleY = useTransform(y, (value) => (value - centerY) * 0.02)
  const socialX = useTransform(x, (value) => (value - centerX) * 0.03)
  const socialY = useTransform(y, (value) => (value - centerY) * 0.03)
  const ctaX = useTransform(x, (value) => (value - centerX) * 0.05)
  const ctaY = useTransform(y, (value) => (value - centerY) * 0.05)

  useEffect(() => {
    // Set initial window size
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      setMousePosition({
        x: (clientX / innerWidth) * 100,
        y: (clientY / innerHeight) * 100,
      })

      mouseX.set(clientX)
      mouseY.set(clientY)
    }

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('resize', handleResize)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('resize', handleResize)
      }
    }
  }, [mouseX, mouseY])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <CursorTrail />
      <Particles />
      <MorphingBlob />
      <FloatingShapes />
      
      {/* Subtle mouse tracking light */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none"
        style={{ x: lightX, y: lightY }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Magnetic title with 3D effect */}
            <motion.div className="mb-6" style={{ x: titleX, y: titleY }}>
              <StaggeredText
                text="Umar Mehmood"
                className="text-5xl md:text-7xl lg:text-8xl font-bold"
                delay={0.2}
              />
            </motion.div>

            {/* Animated role with typewriter effect */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.span
                className="text-xl md:text-3xl text-white font-medium inline-block"
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                Full Stack Developer
              </motion.span>
            </motion.div>

            <motion.p
              className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Final-year BS Software Engineering Student at FAST NUCES
            </motion.p>

            <motion.p
              className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              Crafting beautiful and functional web experiences with MERN stack, AI integration, and modern technologies
            </motion.p>

            {/* Magnetic social icons */}
            <motion.div
              className="flex items-center justify-center gap-6 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              {[
                { icon: Github, href: 'https://github.com/rajaumarmehmood', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/umar-mehmood-96904a288/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:rajaumarmehmood2617@gmail.com', label: 'Email' },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass p-4 rounded-full relative group overflow-hidden magnetic-hover"
                  whileHover={{ 
                    scale: 1.2,
                    rotate: [0, -15, 15, -15, 0],
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: 1.3 + index * 0.1,
                    type: 'spring',
                    stiffness: 200,
                  }}
                  style={{ x: socialX, y: socialY }}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/10 rounded-full"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.5, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <social.icon 
                    size={24} 
                    className="relative z-10 text-white group-hover:scale-110 transition-transform" 
                  />
                </motion.a>
              ))}
            </motion.div>

            {/* Magnetic CTA buttons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, type: 'spring' }}
              className="flex items-center justify-center gap-4 flex-wrap"
            >
              <motion.a
                href="#about"
                className="group inline-flex items-center gap-3 glass px-10 py-5 rounded-full font-semibold text-lg relative overflow-hidden"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                style={{ x: ctaX, y: ctaY }}
              >
                <motion.span
                  className="absolute inset-0 bg-white/10 rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.2, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />
                <span className="relative z-10">Explore My Work</span>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowDown className="relative z-10" size={20} />
                </motion.div>
              </motion.a>
              <motion.a
                href="/Umar_CV.pdf"
                download="Umar_Mehmood_CV.pdf"
                className="group inline-flex items-center gap-3 glass px-10 py-5 rounded-full font-semibold text-lg relative overflow-hidden"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                style={{ x: ctaX, y: ctaY }}
              >
                <motion.span
                  className="absolute inset-0 bg-white/10 rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.2, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />
                <Download className="relative z-10" size={20} />
                <span className="relative z-10">Download CV</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        whileHover={{ scale: 1.2 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1"
          whileHover={{ borderColor: 'white' }}
        >
          <motion.div
            className="w-1 h-3 bg-white/50 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            whileHover={{ backgroundColor: 'white' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

