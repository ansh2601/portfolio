import React from 'react'

export default function About(){
  return (
    <section id="about" className="py-10">
      <h2 className="text-2xl font-semibold">About Me</h2>
      <p className="mt-4 text-gray-700">
        I'm a Full Stack MERN Developer experienced in React.js, Node.js, Express, and MongoDB.
        I completed a 5-month internship at Unified Mentor Pvt. Ltd., Gurgaon (Jan 2025 - May 2025)
        working on deploying scalable web applications and implementing secure authentication flows.
      </p>

      <h3 className="mt-6 text-lg font-medium">Education</h3>
      <div className="mt-2 text-gray-700">
        <strong>B.Tech in Computer Science & Engineering</strong><br/>
        Deenbandhu Chhotu Ram University of Science and Technology, Murthal, Sonipat<br/>
        Dec 2021 – June 2025 · CGPA: 7.5/10
      </div>

      <h3 className="mt-6 text-lg font-medium">Technical Skills</h3>
      <ul className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
        <li>React.js</li>
        <li>Tailwind CSS</li>
        <li>JavaScript (ES6+)</li>
        <li>Node.js & Express</li>
        <li>MongoDB</li>
        <li>HTML5 & CSS3</li>
        <li>Git & GitHub</li>
        <li>DSA & OOP</li>
      </ul>
    </section>
  )
}
