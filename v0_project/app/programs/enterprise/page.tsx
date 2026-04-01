"use client"

import { motion } from "framer-motion"
import { ArrowLeft, CheckCircle, BarChart, Shield, Workflow, BookOpen } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function EnterpriseProgramPage() {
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
            className="inline-block px-4 py-1 rounded-full bg-accent text-accent-foreground text-sm font-bold mb-6"
          >
            기업 AX 전환 · 컨설턴트 지망 과정
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-8"
          >
            단순 도입이 아닙니다.<br />
            <span className="text-primary italic">조직의 미래를 AI로 재정의합니다.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            글로벌 표준 AX 진단 프레임워크부터 60시간의 실전 프로젝트 가이드북까지. 기업의 경쟁력을 결정짓는 AI 전문가를 양성합니다.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-xl shadow-xl shadow-primary/20">
              기업 맞춤 컨설팅 문의
            </Button>
            <span className="text-sm font-semibold text-primary animate-pulse">※ 2025년 상반기 모집 중</span>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/20 border-y border-border/40">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
          {[
            { label: "함께한 기업", value: "20곳+" },
            { label: "커리큘럼 총 분량", value: "60시간" },
            { label: "AX 가이드북", value: "수료 증정" },
            { label: "기업 강의 만족도", value: "98%" }
          ].map((stat, idx) => (
            <div key={idx}>
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Strategy */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 italic tracking-tight">Strategy for Enterprise</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed italic">
                AI 도입의 실패 원인 90%는 '도구 사용법'에만 집중하기 때문입니다.<br />
                바이브코딩은 비즈니스 로직과 워크플로우 전반의 시스템화를 우선합니다.
              </p>
              <div className="space-y-4">
                {[
                  "데이터 보안 및 정책 수립 가이드",
                  "부서별 AI 워크플로우 최적화",
                  "AX 전환 로드맵 및 성과 측정(KPI)",
                  "주니어부터 시니어까지 전사적 AI 역량 강화"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1" />
                    <span className="text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-background border border-primary/10">
                <BarChart className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">분석 및 진단</h3>
                <p className="text-xs text-muted-foreground">현재 조직의 AI 성숙도 진단</p>
              </div>
              <div className="p-6 rounded-2xl bg-background border border-primary/10">
                <Workflow className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">프로세스 설계</h3>
                <p className="text-xs text-muted-foreground">최적의 AI 워크플로우 구축</p>
              </div>
              <div className="p-6 rounded-2xl bg-background border border-primary/10">
                <Shield className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">거버넌스 구축</h3>
                <p className="text-xs text-muted-foreground">보안 및 책임 운영 기준 수립</p>
              </div>
              <div className="p-6 rounded-2xl bg-background border border-primary/10">
                <BookOpen className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-bold mb-2">내재화 교육</h3>
                <p className="text-xs text-muted-foreground">지속 가능한 운영 가이드북</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-primary via-background to-background p-1 border border-primary/20 overflow-hidden shadow-2xl">
          <div className="bg-background rounded-[22px] p-8 md:p-16 text-center">
            <h2 className="text-3xl font-bold mb-6 italic tracking-tight">Transform your organization today.</h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed italic">
              AI 혁명은 도구가 아닌 '사람'과 '전략'에서 시작됩니다.<br />
              격차가 아닌, 압도적 우위를 만드시겠습니까?
            </p>
            <Button size="lg" className="h-14 px-12 text-xl font-bold rounded-xl shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95">
              AX 컨설팅 문의 신청
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-12 text-center text-sm text-muted-foreground">
        © 2025 AI범선장 | VibeCoding
      </footer>
    </main>
  )
}
