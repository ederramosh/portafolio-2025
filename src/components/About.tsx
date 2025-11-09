import React from 'react'

export default function About({ profile }: any){
  return (
    <section id="about" className="my-12">
      <h2 className="text-2xl font-semibold">About</h2>
      <p className="mt-4 text-slate-300 max-w-3xl">{profile.about}</p>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {profile.skills.map((data: string)=> (
          <div key={data} className="p-3 bg-panel rounded">{data}</div>
        ))}
      </div>
    </section>
  )
}