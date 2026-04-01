import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI범선장 | AI × 비즈니스 실전 교육',
  description: '막연한 AI 강의 말고 — 내 일에 바로 쓸 수 있는 것만. 보험 설계사, 1인 창업가, 기업 AX 담당자를 위한 맞춤 AI 교육.',
  keywords: ['AI 교육', 'AI 비즈니스', '보험 설계사 AI', '1인 창업가', 'AX 컨설팅', 'AI범선장'],
  authors: [{ name: 'AI범선장' }],
  openGraph: {
    title: 'AI범선장 | AI × 비즈니스 실전 교육',
    description: '막연한 AI 강의 말고 — 내 일에 바로 쓸 수 있는 것만.',
    type: 'website',
    locale: 'ko_KR',
  },
}

export const viewport: Viewport = {
  themeColor: '#07080A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
