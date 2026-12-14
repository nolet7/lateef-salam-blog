import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'
import DynamicThemeProvider from '@/components/DynamicThemeProvider'

const title = 'Lateef Salam | Forward Deployed Engineer'
const description = 'Explore enterprise AI deployments, AI platform engineering, and site reliability projects by Lateef Salam.'
const siteUrl = new URL('https://tunji-salam.blog')

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  authors: [{ name: 'Lateef Salam' }],
  openGraph: { type: 'website', siteName: 'Lateef Salam', title, description },
  twitter: { card: 'summary', title, description },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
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
