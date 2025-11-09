import React from 'react'

export default function Experience({ experience }: any){
  return (
    <section id="experience" className="my-12">
      <h2 className="text-2xl font-semibold">Experience</h2>
      <div className="mt-6 space-y-6">
        {experience.map((data: any)=> (
          <div key={data.title} className="p-4 bg-[#071126] rounded">
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold">{data.title} — {data.company}</h3>
                <p className="text-sm text-slate-400">{data.range}</p>
              </div>
            </div>
            <p className="mt-2 text-slate-300">{data.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}