import React from 'react'

export default function Contact({ contacts }: any){
  return (
    <section id="contact" className="my-12">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-4">Email: <a href={`mailto:${contacts.email}`} className="text-accent">{contacts.email}</a></p>
      <p className="mt-2">Location: {contacts.location}</p>
      <div className="mt-4 flex items-center gap-4">
        <a href={contacts.linkedin} className="underline">LinkedIn</a>
        <a href={contacts.github} className="underline">GitHub</a>
      </div>
    </section>
  )
}