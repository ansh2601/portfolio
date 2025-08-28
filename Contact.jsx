import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="py-10">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-2 text-gray-700">Feel free to reach out — I typically reply within a day.</p>
      <div className="mt-4">
        <a href="mailto:anshupadhyay38@gmail.com" className="underline">anshupadhyay38@gmail.com</a>
        <div className="mt-2 text-sm text-gray-600">LinkedIn: <a href="https://www.linkedin.com/in/ansh-upadhyay-2b52ab329/" className="underline">Ansh Upadhyay</a></div>
      </div>
    </section>
  )
}
