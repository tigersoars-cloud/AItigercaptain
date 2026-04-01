"use client"

import { motion } from "framer-motion"

interface PersonaCardProps {
  title: string
  description: string
  targetId: string
  delay?: number
}

export function PersonaCard({ title, description, targetId, delay = 0 }: PersonaCardProps) {
  const handleClick = () => {
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      onClick={handleClick}
      className="group relative flex flex-col items-start p-6 rounded-2xl text-left w-full
        bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)]
        backdrop-blur-sm cursor-pointer transition-all duration-300
        hover:bg-[rgba(255,255,255,0.08)] hover:border-primary hover:shadow-[0_0_30px_rgba(212,168,67,0.2)]
        hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
    >
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>
      <span className="text-primary text-sm font-medium group-hover:underline">
        → 나는 여기야
      </span>
    </motion.button>
  )
}
