import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://yourcompany.com'),
  title: 'Your IT Company - Web Development, E-commerce & Digital Solutions',
  description: 'Transform your business with cutting-edge digital solutions. Web development, React, Shopify, automation, and custom software.',
  keywords: 'web development, react, shopify, ecommerce, automation, digital solutions',
  authors: [{ name: 'Your Company' }],
  creator: 'Your Company',
  publisher: 'Your Company',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    title: 'Your IT Company',
    description: 'Digital Solutions & Web Development Services',
    url: 'https://yourcompany.com',
    siteName: 'Your IT Company',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Your Company',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your IT Company',
    description: 'Digital Solutions & Web Development Services',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en' className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* Preconnect to external resources */}
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />

        {/* Canonical URL */}
        <link rel='canonical' href='https://yourcompany.com' />

        {/* Favicon */}
        <link rel='icon' href='/favicon.ico' />
        <link rel='apple-touch-icon' href='/apple-touch-icon.png' />

        {/* Theme color */}
        <meta name='theme-color' content='#0F0F1E' />
      </head>
      <body className='bg-dark-900 text-white antialiased flex flex-col min-h-screen'>
        <Header />
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
