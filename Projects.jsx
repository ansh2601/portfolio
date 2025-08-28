import React from 'react'

const data = [
  {
    title: "Personal Portfolio Website",
    tech: "React.js, Tailwind CSS",
    desc: "Responsive portfolio showcasing projects and achievements. Includes React Router and smooth animations."
  },
  {
    title: "Full Stack EdTech Platform (LMS)",
    tech: "MERN + Tailwind",
    desc: "Role-based auth, RESTful APIs, Cloudinary media uploads, NodeMailer OTP integration."
  },
  {
    title: "Gym Management System",
    tech: "Node.js, Express, MongoDB, React",
    desc: "CRUD application for memberships, trainers, and schedules with JWT authentication."
  }
]

export default function Projects(){
  return (
    <section id="projects" className="py-10">
      <h2 className="text-2xl font-semibold">Projects</h2>
      <div className="mt-4 grid md:grid-cols-3 gap-6">
        {data.map((p, idx) => (
          <div key={idx} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{p.title}</h3>
            <div className="text-sm text-indigo-600 mt-1">{p.tech}</div>
            <p className="mt-2 text-gray-600 text-sm">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
