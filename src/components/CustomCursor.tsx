import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Cross-origin iframes (e.g. the Google Drive video embed in AssetModal) never
// dispatch `mousemove` to the parent window, so the cursor's position would
// otherwise freeze while hovering one and then spring-jump to the real
// position the instant the pointer re-enters the document. Components that
// embed such an iframe dispatch these two window events around it so the
// cursor can hide itself over the iframe and snap (not animate) back to the
// real position on re-entry, instead of visibly jumping.
const HIDE_EVENT = 'app:cursor-hide'
const SHOW_EVENT = 'app:cursor-show'

export default function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const dotX = useSpring(mouseX, { damping: 45, stiffness: 1200 })
  const dotY = useSpring(mouseY, { damping: 45, stiffness: 1200 })
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 320 })
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 320 })
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mouseX.set(e.clientX); mouseY.set(e.clientY) }
    const onHide = () => setHidden(true)
    const onShow = (e: Event) => {
      setHidden(false)
      const { x, y } = (e as CustomEvent<{ x: number; y: number }>).detail ?? {}
      if (typeof x === 'number' && typeof y === 'number') {
        // Jump every value instantly to the real position — no spring
        // animation from the stale pre-iframe point, which is what caused
        // the visible "jump" when re-entering the document.
        mouseX.jump(x)
        mouseY.jump(y)
        dotX.jump(x)
        dotY.jump(y)
        ringX.jump(x)
        ringY.jump(y)
      }
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener(HIDE_EVENT, onHide)
    window.addEventListener(SHOW_EVENT, onShow)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener(HIDE_EVENT, onHide)
      window.removeEventListener(SHOW_EVENT, onShow)
    }
  }, [mouseX, mouseY, dotX, dotY, ringX, ringY])

  return (
    <>
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%', opacity: hidden ? 0 : 1 }} />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%', opacity: hidden ? 0 : 1 }} />
    </>
  )
}
