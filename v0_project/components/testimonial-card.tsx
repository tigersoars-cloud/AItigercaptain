"use client"

import { motion } from "framer-motion"

interface TestimonialCardProps {
  badge: string
  quote: string
  author: string
  delay?: number
}

export function TestimonialCard({ badge, quote, author, delay = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex-shrink-0 w-[300px] md:w-[350px] p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)]"
    >
      <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-secondary text-foreground mb-4">
        {badge}
      </span>
      <p className="text-foreground text-base leading-relaxed mb-4">{`"${quote}"`}</p>
      <p className="text-sm text-muted-foreground">— {author}</p>
    </motion.div>
  )
}
