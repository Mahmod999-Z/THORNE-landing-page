'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight">
          <span className="text-primary">THORNE</span>
        </div>
        <nav className="hidden md:flex gap-8 items-center">
          <Link href="#method" className="text-sm font-medium hover:text-primary transition">
            Method
          </Link>
          <Link href="#pricing" className="text-sm font-medium hover:text-primary transition">
            Pricing
          </Link>
          <Link href="#faq" className="text-sm font-medium hover:text-primary transition">
            FAQ
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition">
            Contact
          </Link>
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition">
            Get Started
          </button>
        </nav>
      </div>
    </header>
  )
}
