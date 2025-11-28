"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "bg-[#1A1A1A]/95 backdrop-blur-sm border-b border-[#333333]/50" : "bg-transparent",
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 border border-[#D9A441]/60 rounded-sm flex items-center justify-center transition-all duration-300 group-hover:border-[#D9A441]">
                <span className="text-[#D9A441] text-sm font-light tracking-widest">YT</span>
              </div>
              <span className="text-[#E0E0E0] text-sm font-light tracking-[0.2em] hidden sm:block">YOUNG TURTLE</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#888888] text-xs font-light tracking-[0.15em] uppercase hover:text-[#E0E0E0] transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D9A441] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            >
              <span
                className={cn(
                  "w-6 h-px bg-[#E0E0E0] transition-all duration-300",
                  mobileOpen && "rotate-45 translate-y-2",
                )}
              />
              <span className={cn("w-6 h-px bg-[#E0E0E0] transition-all duration-300", mobileOpen && "opacity-0")} />
              <span
                className={cn(
                  "w-6 h-px bg-[#E0E0E0] transition-all duration-300",
                  mobileOpen && "-rotate-45 -translate-y-2",
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#1A1A1A] transition-all duration-500 lg:hidden",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-[#E0E0E0] text-2xl font-light tracking-[0.2em] uppercase opacity-0 animate-fade-in"
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
