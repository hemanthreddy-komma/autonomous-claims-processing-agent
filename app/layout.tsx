import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Insurance Claims Processor - AI-Powered FNOL Automation',
  description: 'Autonomous insurance claims processing system. Upload FNOL documents, extract data, validate fields, classify claims, and route them intelligently using AI.',
  generator: 'v0.app',
  keywords: 'insurance, claims processing, FNOL, automation, AI',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
