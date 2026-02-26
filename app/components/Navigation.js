'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
      <div className="container-custom py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold gradient-text">
            Jaswanth
          </Link>
          
          <div className="hidden md:flex gap-8">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-blue-400 transition-colors">About</Link>
            <Link href="/projects" className="hover:text-blue-400 transition-colors">Projects</Link>
            <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 space-y-2 pb-4">
            <Link href="/" className="block py-2 px-4 hover:bg-slate-700 rounded">Home</Link>
            <Link href="/about" className="block py-2 px-4 hover:bg-slate-700 rounded">About</Link>
            <Link href="/projects" className="block py-2 px-4 hover:bg-slate-700 rounded">Projects</Link>
            <Link href="/contact" className="block py-2 px-4 hover:bg-slate-700 rounded">Contact</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
