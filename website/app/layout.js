import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FutureEdge Academy - Learn. Build. Innovate. Lead.',
  description: 'Empowering students, professionals, and entrepreneurs with AI, technology, business, and leadership skills through real-world projects.',
  keywords: 'AI education, technology skills, business education, entrepreneurship, career development, online learning, coding bootcamp, data science, digital skills',
  authors: [{ name: 'FutureEdge Academy' }],
  openGraph: {
    title: 'FutureEdge Academy - Learn. Build. Innovate. Lead.',
    description: 'Empowering students, professionals, and entrepreneurs with AI, technology, business, and leadership skills.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FutureEdge Academy',
    description: 'Learn AI, technology, business, and leadership skills',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
