"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Compass, Instagram, Youtube, MessageCircle, ArrowRight, FileText, CheckCircle } from "lucide-react"
import { AuroraCanvas } from "@/components/aurora-canvas"
import { PersonaCard } from "@/components/persona-card"
import { CountUpStat } from "@/components/count-up-stat"
import { ProgramSection } from "@/components/program-section"
import { TestimonialCard } from "@/components/testimonial-card"
import { SelfDiagnosisModal } from "@/components/self-diagnosis-modal"

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* ===== SECTION 1: Hero + Persona Selection ===== */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <AuroraCanvas />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] mb-8"
          >
            <span className="text-lg">🧭</span>
            <span className="text-sm text-muted-foreground">AI × 비즈니스 실전 교육</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-foreground text-balance"
          >
            디자인만 예쁜 홈페이지가
            <br />
            매출을 깎아먹고 있습니다.
          </motion.h1>

          {/* Sub Headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-muted-foreground mb-16 max-w-2xl mx-auto"
          >
            바이브코딩은 단순히 '예쁜' 사이트를 만들지 않습니다.<br />
            코딩을 넘어, 24시간 당신의 비즈니스를 자동화하는 <span className="text-primary font-bold">'돈 벌어다 주는 시스템'</span>을 설계합니다.
          </motion.p>

          {/* Persona Cards */}
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            <PersonaCard
              title="보험 설계사"
              description="잠든 사이에도 AI가 고객을 발굴하고, 계약 확률을 5배 내외로 높입니다."
              targetId="insurance"
              delay={0.3}
            />
            <PersonaCard
              title="1인 창업가"
              description="콘텐츠 노가다는 끝났습니다. AI 실무팀을 구축하여 코칭 사업을 선점하세요."
              targetId="solo"
              delay={0.4}
            />
            <PersonaCard
              title="기업/AX 담당자"
              description="막막한 AI 도입, 명확한 AX 로드맵과 60시간의 가이드북으로 해결합니다."
              targetId="enterprise"
              delay={0.5}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== SECTION 2: Trust Signals ===== */}
      <section className="relative py-16 px-4 border-t border-primary/20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <CountUpStat value={500} suffix="명+" label="함께한 수강생" delay={0} />
            <CountUpStat value={12} suffix="곳+" label="강의 파트너" delay={100} />
            <CountUpStat value={98} suffix="%" label="수강 만족도" delay={200} />
            <CountUpStat value={60} suffix="시간+" label="최대 과정 볼륨" delay={300} />
          </div>
        </div>
      </section>

      {/* ===== SECTION: Insight & Authority (Expert Columns) ===== */}
      <section className="relative py-24 px-4 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-extrabold mb-4 italic text-primary tracking-tight"
              >
                Must-Read Insights
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
                className="text-muted-foreground text-lg"
              >
                비즈니스 자동화, '이것' 모르면 무조건 손해봅니다.
              </motion.p>
            </div>
            <motion.button 
              whileHover={{ x: 5 }}
              className="group flex items-center gap-2 text-primary hover:underline font-semibold"
            >
              모든 칼럼 보기 <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                tag: "수익화", 
                title: "디자인만 예쁜 홈페이지가 매출을 깎아먹는 3가지 이유", 
                desc: "단순 방문자를 구매자로 바꾸는 '심리적 트리거' 설계법." 
              },
              { 
                tag: "자동화", 
                title: "보험 설계사 월 매출 2배 올린 AI 루틴 시스템", 
                desc: "상담 준비부터 사후 관리까지, AI가 대신 일하게 만드는 법." 
              },
              { 
                tag: "퍼스널 브랜딩", 
                title: "강의만 파는 1인 기업이 1년 안에 망하는 결정적 원인", 
                desc: "콘텐츠 노가다에서 벗어나 고단가 시스템을 구축하는 전략." 
              }
            ].map((post, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-2xl bg-background/50 border border-primary/10 hover:border-primary/40 transition-all cursor-pointer hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <span className="text-[10px] font-bold text-primary px-2 py-1 rounded-full bg-primary/10 mb-4 inline-block uppercase tracking-widest">{post.tag}</span>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-snug">{post.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{post.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION: Lead Magnet (CTA Banner) ===== */}
      <section className="relative py-20 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 via-background to-secondary/10 border border-primary/20 p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10"
        >
          <div className="max-w-lg">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              내 비즈니스에 AI를<br />어떻게 도입해야 할지 막막하신가요?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              간단한 자가진단으로 적합한 자동화 프로세스와 예상 효율 리포트를 <span className="text-foreground font-semibold underline decoration-primary/50">1분 만에</span> 받아보세요.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-6 items-center">
              <span className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle className="w-4 h-4 text-primary" /> 소요 시간 1분 미만</span>
              <span className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle className="w-4 h-4 text-primary" /> 맞춤형 PDF 리포트</span>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all shrink-0"
          >
            AI 도입 자가진단 시작하기 <ArrowRight className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </section>

      {/* ===== SECTION 3: Programs ===== */}
      <section className="relative py-16 lg:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground mb-8"
          >
            프로그램
          </motion.p>

          {/* 3-A: Insurance */}
          <ProgramSection
            id="insurance"
            badge="보험 설계사"
            headline={`AI가 고객을\n먼저 찾아옵니다.`}
            subheadline="발굴부터 계약까지 — AI가 대신하는 5단계."
            description="현장에서 검증한 커리큘럼 4회로 바꿉니다."
            features={[
              "AI 고객 발굴 자동화",
              "5단계 세일즈 프레임워크",
              "레퍼럴 CRM 세팅",
              "AI 업무 루틴 시스템화",
            ]}
            ctaText="강의 신청하기"
            ctaLink="#contact"
            secondaryLinkText="커리큘럼 상세 보기"
            secondaryLinkHref="/programs/insurance"
            stats={[
              { value: "+2.3건/월", label: "수강 후 평균 신규 계약 증가" },
              { value: "3시간", label: "첫 자동화 완성 설정 시간" },
            ]}
          />

          {/* 3-B: Solo Entrepreneur */}
          <ProgramSection
            id="solo"
            badge="1인 창업가 · 코치 · 강사"
            headline={`AI가 당신의\n두 번째 팀입니다.`}
            subheadline="콘텐츠, 고객관리, 상품 설계 — 1인이 AI로 돌리는 구조."
            description="1개월 멘토링으로 직접 만듭니다."
            features={[
              "AI 콘텐츠 자동화 파이프라인",
              "고객 유입 → 전환 시스템",
              "수익 구조 재설계",
              "나만의 AI 업무 루틴",
            ]}
            ctaText="멘토링 신청하기"
            ctaLink="#contact"
            secondaryLinkText="멘토링 구성 보기"
            secondaryLinkHref="/programs/solo"
            stats={[
              { value: "4주", label: "멘토링 기간" },
              { value: "1:1", label: "맞춤 코칭" },
            ]}
          />

          {/* 3-C: Enterprise */}
          <ProgramSection
            id="enterprise"
            badge="기업 · AX 전환 · 컨설턴트 지망"
            headline={`조직의 AI 전환,\n로드맵부터 실행까지.`}
            subheadline="진단 → 설계 → 실행 → 가이드북."
            description="60시간으로 AX 컨설턴트가 됩니다."
            features={[
              "비즈니스 AI 진단 프레임워크",
              "자동화 로드맵 설계",
              "AI 마케팅 툴 실전 적용",
              "AX 가이드북 완성",
            ]}
            ctaText="사전 신청하기"
            ctaLink="#contact"
            secondaryLinkText="기업 출강 문의"
            secondaryLinkHref="/programs/enterprise"
            isComingSoon={true}
            stats={[
              { value: "60시간", label: "전체 과정 볼륨" },
              { value: "AX 가이드북", label: "수료 후 결과물" },
            ]}
          />
        </div>
      </section>

      {/* ===== SECTION 4: Instructor + Testimonials ===== */}
      <section className="relative py-16 lg:py-24 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          {/* Instructor */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16 lg:mb-24">
            {/* Left: Image placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] rounded-2xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <Compass className="w-24 h-24 text-primary/30" />
            </motion.div>

            {/* Right: Text */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <span className="text-sm text-muted-foreground">강사 소개</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary">AI범선장</h2>
              <h3 className="text-2xl md:text-3xl font-extrabold text-foreground leading-tight">
                이미 현장에서
                <br />
                검증했습니다.
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p>프라임애셋 파트너 강사.</p>
                <p>한국 보험업계 최초 AI 실전 커리큘럼 개발.</p>
                <p>500명이 현업에 적용하고 결과를 냈습니다.</p>
              </div>
            </motion.div>
          </div>

          {/* Testimonials */}
          <div className="overflow-x-auto pb-4 -mx-4 px-4">
            <div className="flex gap-4 md:gap-6 min-w-max">
              <TestimonialCard
                badge="보험 설계사"
                quote="다음 주에 고객 발굴 자동화를 직접 세팅했어요."
                author="GA 소속 설계사, 김○○"
                delay={0}
              />
              <TestimonialCard
                badge="1인 코치"
                quote="AI 어렵다 생각했는데, 따라가면 바로 결과가 나와요."
                author="1인 코치, 이○○"
                delay={0.1}
              />
              <TestimonialCard
                badge="AX 담당자"
                quote="60시간 끝나고 사내 AX 프로젝트를 제가 리드하게 됐습니다."
                author="기업 AI 담당자, 박○○"
                delay={0.2}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: Final CTA ===== */}
      <section className="relative py-24 lg:py-32 px-4">
        <AuroraCanvas intensifyGold />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-foreground mb-12"
          >
            어디서 시작해야 할지 모르겠다면
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-12"
          >
            <button
              onClick={() => scrollToSection("insurance")}
              className="px-6 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-foreground font-medium transition-all hover:bg-[rgba(255,255,255,0.1)] hover:border-primary"
            >
              보험 설계사입니다
            </button>
            <button
              onClick={() => scrollToSection("solo")}
              className="px-6 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-foreground font-medium transition-all hover:bg-[rgba(255,255,255,0.1)] hover:border-primary"
            >
              1인 창업가입니다
            </button>
            <button
              onClick={() => scrollToSection("enterprise")}
              className="px-6 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] text-foreground font-medium transition-all hover:bg-[rgba(255,255,255,0.1)] hover:border-primary"
            >
              기업/AX 담당자입니다
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-muted-foreground"
          >
            아직 고민 중이라면 →{" "}
            <a
              href="https://pf.kakao.com/_example"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              무료 상담 신청
            </a>
          </motion.p>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="relative py-12 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">AI범선장</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://pf.kakao.com/_example"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="카카오채널"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">© 2025 AI범선장</p>
        </div>
      </footer>

      <SelfDiagnosisModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </main>
  )
}
