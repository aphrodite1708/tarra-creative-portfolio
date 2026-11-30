import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const dotX = useSpring(mouseX, { damping: 45, stiffness: 1200 })
  const dotY = useSpring(mouseY, { damping: 45, stiffness: 1200 })
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 320 })
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 320 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mouseX.set(e.clientX); mouseY.set(e.clientY) }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  return (
    <>
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }} />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }} />
    </>
  )
}
