"use client"

import { motion } from "framer-motion"
import { ArrowLeft, CheckCircle, Clock, Users, Zap, MessageSquare } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function InsuranceProgramPage() {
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
            className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6"
          >
            보험 설계사 전용 과정
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-8"
          >
            더 이상 고객을 찾아 헤매지 마세요.<br />
            <span className="text-primary italic">AI가 고객을 먼저 찾아옵니다.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            보험 설계사가 잠든 사이에도 가망 고객을 발굴하고, 상담이 예약되는 24시간 자동화 루틴을 구축합니다.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-xl shadow-xl shadow-primary/20">
              상담 예약 및 신청하기
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/20 border-y border-border/40">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "함께한 설계사", value: "300명+" },
            { label: "월 평균 계약 증가", value: "2.3건" },
            { label: "자동화 완성 시간", value: "3시간" },
            { label: "실무 만족도", value: "99%" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center italic tracking-tight">Main Curriculum</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                step: "01",
                title: "AI 기반 퍼스널 브랜딩",
                desc: "단순한 설계사가 아닙니다. AI 전문가로서 고객에게 신뢰를 주는 프로필과 채널을 구축합니다.",
                icon: <Users className="w-6 h-6" />
              },
              {
                step: "02",
                title: "가망 고객 자동 유입 시스템",
                desc: "Instagram, Threads, Blog 등 SNS에서 AI가 잠재 고객을 선별하고 DM/문의로 연결시킵니다.",
                icon: <Zap className="w-6 h-6" />
              },
              {
                step: "03",
                title: "AI 상담 시나리오 최적화",
                desc: "고객의 상황별 최적의 화법과 스크립트를 AI가 실시간으로 보조하여 클로징 확률을 높입니다.",
                icon: <MessageSquare className="w-6 h-6" />
              },
              {
                step: "04",
                title: "사후 관리 및 레퍼럴 자동화",
                desc: "기존 고객 관리부터 소개 요청까지, 잊지 않고 AI가 주기적으로 소통하여 충성 고객을 만듭니다.",
                icon: <CheckCircle className="w-6 h-6" />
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
          <h2 className="text-3xl font-bold mb-6 italic tracking-tight">Are you ready to transcend?</h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed italic">
            노동이 아닌 '시스템'으로 일하는 설계사는 지치지 않습니다.<br />
            바이브코딩이 당신의 24시간 실무팀이 되어드릴게요.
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
