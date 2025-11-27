'use client'

import { useEffect, useState } from 'react'

interface Trail {
  x: number
  y: number
  id: number
}

const MAX_TRAILS = 20

export default function CursorTrail() {
  const [trails, setTrails] = useState<Trail[]>([])

  useEffect(() => {
    let trailId = 0

    const handleMouseMove = (e: MouseEvent) => {
      setTrails((prev) => {
        const newTrails = [
          ...prev,
          { x: e.clientX, y: e.clientY, id: trailId++ },
        ]
        return newTrails.slice(-MAX_TRAILS)
      })

      // Remove trail after animation
      setTimeout(() => {
        setTrails((prev) => prev.slice(1))
      }, 500)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="absolute w-2 h-2 bg-white/20 rounded-full blur-sm"
          style={{
            left: trail.x,
            top: trail.y,
            transform: 'translate(-50%, -50%)',
            opacity: (MAX_TRAILS - index) / MAX_TRAILS,
            scale: (MAX_TRAILS - index) / MAX_TRAILS,
          }}
        />
      ))}
    </div>
  )
}

