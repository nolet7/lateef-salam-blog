import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'
import DynamicThemeProvider from '@/components/DynamicThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://lateefsalam.dev'),
  title: 'Lateef Salam | Senior SRE & Platform Engineer',
  description: 'Building resilient infrastructure at scale. Platform Engineering, SRE, GitOps, observability, and multi-cloud architecture.',
  authors: [{ name: 'Lateef Salam' }],
  keywords: ['SRE', 'Platform Engineering', 'Kubernetes', 'Terraform', 'Azure', 'GitOps', 'Observability'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lateefsalam.dev',
    siteName: 'Lateef Salam',
    title: 'Lateef Salam | Senior SRE & Platform Engineer',
    description: 'Building resilient infrastructure at scale. Platform Engineering, SRE, GitOps, observability, and multi-cloud architecture.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Lateef Salam - Senior SRE & Platform Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lateef Salam | Senior SRE & Platform Engineer',
    description: 'Building resilient infrastructure at scale',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        <DynamicThemeProvider>
          <ThemeProvider>
            <div className="flex flex-col min-h-screen">
              <Navigation />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
            </div>
          </ThemeProvider>
        </DynamicThemeProvider>
      </body>
    </html>
  )
}
