import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Neffsville Plumbing, Heating & Cooling Services | Lancaster County, PA',
  description: 'Trusted HVAC and plumbing solutions in Lancaster and York Counties since 1940. 24/7 emergency services, same-day repairs, upfront pricing. Call (223) 261-9084 today!',
  keywords: 'plumbing, heating, cooling, HVAC, Lancaster PA, York County, emergency plumbing, water heater repair',
  openGraph: {
    title: 'Neffsville Plumbing, Heating & Cooling Services',
    description: 'Professional HVAC and plumbing services in Lancaster County, PA since 1940',
    type: 'website'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}