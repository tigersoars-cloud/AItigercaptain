"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

interface CountUpStatProps {
  value: number
  suffix?: string
  label: string
  delay?: number
}

export function CountUpStat({ value, suffix = "", label, delay = 0 }: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const timeout = setTimeout(() => {
      const duration = 2000
      const steps = 60
      const stepValue = value / steps
      let current = 0
      let step = 0

      const interval = setInterval(() => {
        step++
        current = Math.min(Math.round(stepValue * step), value)
        setCount(current)

        if (step >= steps) {
          clearInterval(interval)
          setCount(value)
        }
      }, duration / steps)

      return () => clearInterval(interval)
    }, delay)

    return () => clearTimeout(timeout)
  }, [isInView, value, delay])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-extrabold text-primary mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </motion.div>
  )
}
