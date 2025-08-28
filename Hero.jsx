import React from 'react'

export default function Hero(){
  return (
    <section className="text-center py-12">
      <h1 className="text-4xl md:text-5xl font-bold">Hi — I’m Ansh Upadhyay</h1>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        Full Stack MERN Developer skilled in building scalable, responsive web applications.
        Passionate about building products that solve real problems.
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <a href="#projects" className="px-5 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">View Projects</a>
        <a href="#contact" className="px-5 py-2 border rounded hover:bg-gray-100">Contact</a>
      </div>

      <div className="mt-8 text-sm text-gray-500">
        Faridabad, Haryana · <a href="mailto:anshupadhyay38@gmail.com" className="underline">anshupadhyay38@gmail.com</a> · +91-8851172601
      </div>
    </section>
  )
}
