// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import Navbar from '@/components/Navbar'
import { Toaster } from "@/components/ui/sonner"
import Footer from '@/components/Footer'
import CustomCursor from '@/components/CustomCursor';
import { CursorProvider } from '@/context/CursorContext'; // <-- IMPORT CURSOR PROVIDER
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Karthik Rao | Portfolio',
  description: 'Full-Stack Developer & AI Enthusiast specializing in web applications, mobile development, and machine learning. View my projects, skills, and experience.',
  keywords: ['Karthik Rao', 'Full Stack Developer', 'AI Enthusiast', 'Web Developer', 'Mobile Developer', 'Machine Learning', 'Portfolio'],
  authors: [{ name: 'Karthik U Rao' }],
  creator: 'Karthik U Rao',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://karthikrao.live',
    title: 'Karthik Rao | Full-Stack Developer & AI Enthusiast',
    description: 'Explore my portfolio showcasing full-stack development projects, AI implementations, and technical expertise.',
    siteName: 'Karthik Rao Portfolio',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Karthik Rao Portfolio',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karthik Rao | Full-Stack Developer & AI Enthusiast',
    description: 'Explore my portfolio showcasing full-stack development projects, AI implementations, and technical expertise.',
    creator: '@igotkarthik',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  metadataBase: new URL('https://karthikrao.live'),
  alternates: {
    canonical: 'https://karthikrao.live',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, 'bg-slate-900 text-white')}>
        <CursorProvider> {/* <-- WRAP WITH CURSOR PROVIDER */}
          <CustomCursor /> 
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Toaster richColors position="top-right" />
            <Footer />
          </div>
        </CursorProvider>
        <Analytics />
      </body>
    </html>
  )
}
