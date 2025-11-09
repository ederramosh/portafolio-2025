import React from 'react'

export default function Header(){
  return (
    <header className="flex items-center justify-between py-6">
      <div className="text-xl font-semibold">Profile -  Eder Ramos</div>
      <nav className="space-x-6 text-sm">
        <a href="#about" className="hover:text-accent">About</a>
        <a href="#experience" className="hover:text-accent">Experience</a>
        <a href="#projects" className="hover:text-accent">Projects</a>
        <a href="#contact" className="hover:text-accent">Contact</a>
      </nav>
    </header>
  )
}