'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormStatus('Email functionality requires a backend service.')
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Let's discuss your data engineering and DevOps needs. I'm always open to new opportunities and collaborations.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Methods */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-blue-400">Contact Information</h2>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">📧 Email</h3>
                  <a href="mailto:jaswanththathireddy@gmail.com" className="text-gray-300 hover:text-blue-400 transition-colors">
                    jaswanththathireddy@gmail.com
                  </a>
                  <p className="text-gray-400 text-sm mt-2">I'll respond within 24 hours</p>
                </div>

                {/* LinkedIn */}
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">💼 LinkedIn</h3>
                  <a 
                    href="https://linkedin.com/in/t-jaswanth-0816b9202" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    Jaswanth Thathireddy
                  </a>
                  <p className="text-gray-400 text-sm mt-2">Connect and follow for updates</p>
                </div>

                {/* GitHub */}
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">🐙 GitHub</h3>
                  <div className="space-y-2">
                    <div>
                      <a 
                        href="https://github.com/Jaswanthredd" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-blue-400 transition-colors"
                      >
                        github.com/Jaswanthredd
                      </a>
                    </div>
                    <div>
                      <a 
                        href="https://github.com/jaswanthx1711" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-blue-400 transition-colors"
                      >
                        github.com/jaswanthx1711
                      </a>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mt-2">View my projects and contributions</p>
                </div>

                {/* Location */}
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">📍 Location</h3>
                  <p className="text-gray-300">Paris, France</p>
                  <p className="text-gray-400 text-sm mt-2">Open to remote opportunities worldwide</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-12">
                <h3 className="text-lg font-semibold mb-4 text-blue-400">Follow Me</h3>
                <div className="flex gap-4">
                  <a 
                    href="https://github.com/Jaswanthredd" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="card p-4 hover:border-blue-500 transition-colors text-center"
                  >
                    <span className="text-2xl">🐙</span>
                    <p className="text-sm text-gray-400 mt-2">GitHub 1</p>
                  </a>
                  <a 
                    href="https://github.com/jaswanthx1711" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="card p-4 hover:border-blue-500 transition-colors text-center"
                  >
                    <span className="text-2xl">💻</span>
                    <p className="text-sm text-gray-400 mt-2">GitHub 2</p>
                  </a>
                  <a 
                    href="https://linkedin.com/in/t-jaswanth-0816b9202" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="card p-4 hover:border-blue-500 transition-colors text-center"
                  >
                    <span className="text-2xl">💼</span>
                    <p className="text-sm text-gray-400 mt-2">LinkedIn</p>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-blue-400">Quick Message</h2>
              
              <div className="card p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-gray-100 focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-gray-100 focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-gray-100 focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="Project Discussion"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      required
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-gray-100 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Send Message
                  </button>

                  {formStatus && (
                    <p className="text-blue-400 text-sm text-center">{formStatus}</p>
                  )}

                  <p className="text-gray-400 text-xs text-center">
                    For faster response, please email me directly at jaswanththathireddy@gmail.com
                  </p>
                </form>
              </div>

              {/* Availability */}
              <div className="card p-6 mt-8 border-green-500/50 bg-green-900/10">
                <p className="text-green-400 font-semibold mb-2">✓ Currently Available</p>
                <p className="text-gray-300 text-sm">
                  Open for freelance projects, consulting, and full-time opportunities in Data Engineering and DevOps.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-20 text-center">
            <div className="card p-12 bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/30">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Let's Build Something Great</h3>
              <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                Whether you have a specific project in mind or just want to chat about data engineering and DevOps, 
                feel free to reach out. I'd love to hear from you!
              </p>
              <a href="mailto:jaswanththathireddy@gmail.com" className="btn-primary inline-block">
                Send Email Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
