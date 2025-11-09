import React from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import profile from '../data/profile'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="py-8">
      <Header />
      <Hero profile={profile} />
      <About profile={profile} />
      <Experience experience={profile.experience} />
      <Projects projects={profile.projects} />
      <Contact contacts={profile.contacts} />
    </main>
  )
}