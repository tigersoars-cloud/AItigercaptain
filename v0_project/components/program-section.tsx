"use client"

import { motion } from "framer-motion"

interface ProgramSectionProps {
  id: string
  badge: string
  headline: string
  subheadline: string
  description: string
  features: string[]
  ctaText: string
  ctaLink: string
  secondaryLinkText: string
  secondaryLinkHref: string
  stats?: { value: string; label: string }[]
  isComingSoon?: boolean
}

export function ProgramSection({
  id,
  badge,
  headline,
  subheadline,
  description,
  features,
  ctaText,
  ctaLink,
  secondaryLinkText,
  secondaryLinkHref,
  stats,
  isComingSoon = false,
}: ProgramSectionProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="grid lg:grid-cols-5 gap-8 lg:gap-12 py-16 lg:py-24 border-t border-border"
    >
      {/* Left Content - 60% */}
      <div className="lg:col-span-3 space-y-6">
        <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-secondary text-foreground">
          {badge}
        </span>

        <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-foreground whitespace-pre-line">
          {headline}
        </h3>

        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl">
          {subheadline}
          <br />
          {description}
        </p>

        <ul className="space-y-3 pt-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-foreground">
              <span className="text-primary">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <a
            href={ctaLink}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold transition-all hover:bg-primary/90 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            {ctaText}
            {isComingSoon && (
              <span className="ml-2 px-2 py-0.5 text-xs rounded bg-accent text-accent-foreground">
                모집 예정
              </span>
            )}
          </a>
          <a
            href={secondaryLinkHref}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {secondaryLinkText} →
          </a>
        </div>
      </div>

      {/* Right Stats - 40% */}
      {stats && stats.length > 0 && (
        <div className="lg:col-span-2 flex flex-col gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)]"
            >
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-2xl md:text-3xl font-extrabold text-primary">{stat.value}</div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
