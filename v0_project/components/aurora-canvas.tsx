"use client"

import { useEffect, useRef } from "react"

interface Orb {
  x: number
  y: number
  radius: number
  color: string
  vx: number
  vy: number
}

export function AuroraCanvas({ intensifyGold = false }: { intensifyGold?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const orbs: Orb[] = [
      {
        x: canvas.width * 0.3,
        y: canvas.height * 0.4,
        radius: 300,
        color: intensifyGold ? "rgba(212, 168, 67, 0.45)" : "rgba(212, 168, 67, 0.35)",
        vx: 0.15,
        vy: 0.1,
      },
      {
        x: canvas.width * 0.7,
        y: canvas.height * 0.6,
        radius: 250,
        color: intensifyGold ? "rgba(201, 106, 10, 0.45)" : "rgba(201, 106, 10, 0.35)",
        vx: -0.12,
        vy: 0.08,
      },
      {
        x: canvas.width * 0.5,
        y: canvas.height * 0.3,
        radius: 280,
        color: "rgba(15, 42, 94, 0.35)",
        vx: 0.08,
        vy: -0.12,
      },
    ]

    let animationId: number

    const animate = () => {
      ctx.fillStyle = "#07080A"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      orbs.forEach((orb) => {
        orb.x += orb.vx
        orb.y += orb.vy

        if (orb.x < -orb.radius) orb.x = canvas.width + orb.radius
        if (orb.x > canvas.width + orb.radius) orb.x = -orb.radius
        if (orb.y < -orb.radius) orb.y = canvas.height + orb.radius
        if (orb.y > canvas.height + orb.radius) orb.y = -orb.radius

        ctx.filter = "blur(140px)"
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2)
        ctx.fillStyle = orb.color
        ctx.fill()
        ctx.filter = "none"
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [intensifyGold])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  )
}
