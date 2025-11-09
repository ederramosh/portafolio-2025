import React from 'react'
import Link from 'next/link'

export default function Hero({ profile }: any) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center my-8">
      <div className="md:col-span-2">
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="text-accent mt-2">{profile.title}</p>
        <p className="mt-4 text-slate-300 max-w-xl">{profile.summary}</p>
        <div className="mt-6">
          <a href={`mailto:${profile.contacts.email}`} className="inline-block border border-slate-600 px-4 py-2 rounded hover:bg-slate-800">Contact me</a>
        </div>
      </div>
      <div className="flex justify-center md:justify-end">
        {/* Photo placeholder - replace with your photo at public/me.jpg */}
        <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-slate-800 to-panel flex items-center justify-center">
          <img src="/me.jpg" alt="Eder Ramos" className="w-full h-full object-cover rounded-lg" />
        </div>
      </div>
    </section>
  )
}