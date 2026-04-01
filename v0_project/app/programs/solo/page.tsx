"use client"

import { motion } from "framer-motion"
import { ArrowLeft, CheckCircle, Rocket, Layers, Scissors, Heart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SoloProgramPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="p-6 border-b border-border/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all">
            <ArrowLeft className="w-5 h-5" />
            <span>메인으로</span>
          </Link>
          <div className="text-xl font-bold italic tracking-tighter text-primary">VibeCoding</div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-bold mb-6"
          >
            1인 창업가 · 코치 · 강사 과정
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-8"
          >
            노가다 없는 비즈니스,<br />
            <span className="text-primary italic">AI가 당신의 팀이 됩니다.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            콘텐츠 생성, 고객 관리, 세일즈 퍼널까지 - 혼자서 모든 것을 해내야 하는 1인 기업가를 위한 최강의 AI 자동화 파이프라인.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-xl shadow-xl shadow-primary/20">
              멘토링 신청 (1:1 선별형)
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/20 border-y border-border/40">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
          {[
            { label: "함께한 창업가", value: "150명+" },
            { label: "콘텐츠 생성 단축", value: "90%" },
            { label: "수익 구조 전환", value: "고단가 중심" },
            { label: "멘토링 만족도", value: "100%" }
          ].map((stat, idx) => (
            <div key={idx}>
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center italic tracking-tight">Vibe-Solo Roadmap</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                step: "01",
                title: "AI 콘텐츠 공장 구축",
                desc: "SNS 숏폼, 블로그, 포스팅 등 - 매일 몇 시간씩 걸리던 작업을 AI가 수 분 만에 최고 퀄리티로 완성합니다.",
                icon: <Scissors className="w-6 h-6" />
              },
              {
                step: "02",
                title: "고효율 수익화 시스템 설계",
                desc: "박리다매 강의에서 벗어나, AI를 활용한 고부가가치 서비스와 자동화 퍼널(Funnel)을 직접 구축합니다.",
                icon: <Rocket className="w-6 h-6" />
              },
              {
                step: "03",
                title: "AI 상담 & 클로징 자동화",
                desc: "챗봇과 자동화 툴을 연동하여, 자는 동안에도 잠재 고객이 유입되고 구매 버튼을 누르게 만듭니다.",
                icon: <Layers className="w-6 h-6" />
              },
              {
                step: "04",
                title: "지속 가능한 비즈니스 본질",
                desc: "AI가 해결해준 시간만큼, 당신은 본질적인 창의성과 '진짜' 가치를 제공하는 일에만 집중할 수 있게 됩니다.",
                icon: <Heart className="w-6 h-6" />
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-muted/30 border border-primary/10 flex gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <div>
                  <span className="text-sm font-bold text-primary mb-2 block">{item.step}</span>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed italic">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 italic tracking-tight">Do you want to be a system owner?</h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed italic">
            실력이 부족한 것이 아닙니다. 노동에 갇혀 있을 뿐입니다.<br />
            AI 시스템으로 당신의 시간과 수익을 동시에 되찾으세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-xl">실시간 문의하기</Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold rounded-xl">무료 체험 가이드 받기</Button>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-border/40 text-center text-sm text-muted-foreground">
        © 2025 AI범선장 | VibeCoding
      </footer>
    </main>
  )
}
