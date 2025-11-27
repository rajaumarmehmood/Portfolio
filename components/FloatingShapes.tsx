'use client'

import { motion } from 'framer-motion'

const shapes = [
  { size: 60, delay: 0, duration: 15, x: '10%', y: '20%' },
  { size: 80, delay: 2, duration: 18, x: '80%', y: '30%' },
  { size: 40, delay: 4, duration: 12, x: '50%', y: '70%' },
  { size: 100, delay: 1, duration: 20, x: '20%', y: '80%' },
  { size: 50, delay: 3, duration: 14, x: '90%', y: '60%' },
]

export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute border border-white/10 rounded-lg"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  )
}



