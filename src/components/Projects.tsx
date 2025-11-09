import React from 'react'

export default function Projects({ projects }: any){
  return (
    <section id="projects" className="my-12">
      <h2 className="text-2xl font-semibold">Projects</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project: any)=> (
          <a key={project.name} href={project.url} className="block p-4 bg-panel rounded hover:shadow-md">
            <h3 className="font-semibold">{project.name}</h3>
            <p className="text-sm text-slate-400">{project.description}</p>
            <div className="mt-3 text-xs">{project.tech.join(' · ')}</div>
          </a>
        ))}
      </div>
    </section>
  )
}