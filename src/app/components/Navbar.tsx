'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
    { href: '/reserve', label: 'Reservations' },
    { href: '/order', label: 'Order Online' },
    // { href: '/about', label: 'About' },
    // { href: '/contact', label: 'Contact' }
  ]

  const isActive = (href: string) => pathname === href

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-charcoal-base/95 backdrop-blur-sm shadow-lg py-3'
          : 'bg-charcoal-base/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-saffron-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-charcoal-base font-bold text-xl">BC</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-light-neutral font-bold text-xl leading-tight">Bếp Cuốn</div>
              <div className="text-saffron-gold text-[10px] uppercase tracking-wider">MICHELIN Selected</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                  isActive(link.href)
                    ? 'text-saffron-gold'
                    : 'text-light-neutral hover:text-saffron-gold'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-saffron-gold" />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/reserve"
              className="px-6 py-2.5 bg-saffron-gold text-charcoal-base font-semibold rounded-md hover:bg-saffron-gold/90 transition-all hover:shadow-lg text-sm"
            >
              Reserve
            </Link>
            <Link
              href="/order"
              className="px-6 py-2.5 bg-accent-red text-white font-semibold rounded-md hover:bg-accent-red/90 transition-all hover:shadow-lg text-sm"
            >
              Order Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-light-neutral p-2 hover:text-saffron-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-light-neutral/20 pt-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 text-base font-medium transition-colors rounded-md ${
                    isActive(link.href)
                      ? 'text-saffron-gold bg-saffron-gold/10'
                      : 'text-light-neutral hover:text-saffron-gold hover:bg-light-neutral/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-4 px-4">
                <Link
                  href="/reserve"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 bg-saffron-gold text-charcoal-base font-semibold rounded-md hover:bg-saffron-gold/90 transition-colors text-center"
                >
                  Reserve Table
                </Link>
                <Link
                  href="/order"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 bg-accent-red text-white font-semibold rounded-md hover:bg-accent-red/90 transition-colors text-center"
                >
                  Order Online
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}