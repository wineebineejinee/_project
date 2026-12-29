import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Black_Han_Sans, IBM_Plex_Sans_KR, Nanum_Gothic_Coding } from 'next/font/google'
import './globals.css'

const title = Black_Han_Sans({ weight: '400', subsets: ['latin'], preload: false, variable: '--font-title' })
const body = IBM_Plex_Sans_KR({ weight: ['400', '700'], subsets: ['latin'], preload: false, variable: '--font-body' })
const coding = Nanum_Gothic_Coding({ weight: '700', subsets: ['latin'], preload: false, variable: '--font-coding' })

export const metadata: Metadata = {
  title: '거지에서 재벌까지',
  description: '공부, 식단, 운동 목표를 지키면 코인이 쌓이고 캐릭터가 거지에서 재벌로 성장하는 습관 게임',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#4A4B50',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${title.variable} ${body.variable} ${coding.variable} bg-outside`}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
