import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Eder Ramos — Developer',
  description: 'Fullstack Developer | Data Analyst | Workforce Specialist',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-slate-200 antialiased">
        <div className="min-h-screen max-w-5xl mx-auto px-6">
          {children}
        </div>
      </body>
    </html>
  )
}