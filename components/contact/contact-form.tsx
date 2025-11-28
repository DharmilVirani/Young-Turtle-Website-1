"use client"

import type React from "react"

import { useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const placeholders = {
    name: "Every climb begins with a name.",
    email: "Precision begins with clarity.",
    organization: "The team you ascend with.",
    message: "Tell us your summit.",
  }

  return (
    <section className="py-24 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Reach Out</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Contact Form</h2>
          </div>
        </ScrollReveal>

        {submitted ? (
          <ScrollReveal>
            <div className="text-center py-16 border border-[#333333]/50 bg-[#222222]/20">
              <div className="w-12 h-12 mx-auto mb-6 border border-[#D9A441] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-[#D9A441]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-light text-[#E0E0E0] mb-4">Message Received</h3>
              <p className="text-[#888888] text-sm font-light">
                Thank you for reaching out. We will respond within 48 hours.
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <ScrollReveal delay={100}>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name */}
              <div className="relative">
                <label className="block text-[#888888] text-xs font-light tracking-[0.15em] uppercase mb-3">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full px-0 py-4 bg-transparent border-b border-[#333333] text-[#E0E0E0] font-light focus:outline-none focus:border-[#D9A441] transition-colors duration-500"
                />
                <span
                  className={`absolute bottom-4 left-0 text-[#666666] text-sm font-light italic transition-opacity duration-300 pointer-events-none ${formData.name || focusedField === "name" ? "opacity-0" : "opacity-100"}`}
                >
                  {placeholders.name}
                </span>
              </div>

              {/* Email */}
              <div className="relative">
                <label className="block text-[#888888] text-xs font-light tracking-[0.15em] uppercase mb-3">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full px-0 py-4 bg-transparent border-b border-[#333333] text-[#E0E0E0] font-light focus:outline-none focus:border-[#D9A441] transition-colors duration-500"
                />
                <span
                  className={`absolute bottom-4 left-0 text-[#666666] text-sm font-light italic transition-opacity duration-300 pointer-events-none ${formData.email || focusedField === "email" ? "opacity-0" : "opacity-100"}`}
                >
                  {placeholders.email}
                </span>
              </div>

              {/* Organization */}
              <div className="relative">
                <label className="block text-[#888888] text-xs font-light tracking-[0.15em] uppercase mb-3">
                  Organization
                </label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("organization")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-0 py-4 bg-transparent border-b border-[#333333] text-[#E0E0E0] font-light focus:outline-none focus:border-[#D9A441] transition-colors duration-500"
                />
                <span
                  className={`absolute bottom-4 left-0 text-[#666666] text-sm font-light italic transition-opacity duration-300 pointer-events-none ${formData.organization || focusedField === "organization" ? "opacity-0" : "opacity-100"}`}
                >
                  {placeholders.organization}
                </span>
              </div>

              {/* Message */}
              <div className="relative">
                <label className="block text-[#888888] text-xs font-light tracking-[0.15em] uppercase mb-3">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  rows={5}
                  required
                  className="w-full px-0 py-4 bg-transparent border-b border-[#333333] text-[#E0E0E0] font-light focus:outline-none focus:border-[#D9A441] transition-colors duration-500 resize-none"
                />
                <span
                  className={`absolute top-12 left-0 text-[#666666] text-sm font-light italic transition-opacity duration-300 pointer-events-none ${formData.message || focusedField === "message" ? "opacity-0" : "opacity-100"}`}
                >
                  {placeholders.message}
                </span>
              </div>

              {/* Submit */}
              <div className="pt-8">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-12 py-4 border border-[#D9A441]/50 text-[#E0E0E0] text-sm font-light tracking-[0.15em] uppercase hover:bg-[#D9A441]/10 hover:border-[#D9A441] transition-all duration-500 group flex items-center justify-center gap-3"
                >
                  Send Message
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </form>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
