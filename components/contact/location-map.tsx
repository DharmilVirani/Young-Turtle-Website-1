"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export function LocationMap() {
  return (
    <section className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Map */}
          <ScrollReveal>
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* Stylized grayscale map */}
              <div
                className="absolute inset-0 bg-cover bg-center grayscale opacity-60"
                style={{
                  backgroundImage:
                    "url(/placeholder.svg?height=600&width=800&query=minimal%20grayscale%20map%20of%20mumbai%20india%20stylized%20cartography)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-[#1A1A1A]/30" />

              {/* Location marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-4 h-4 rounded-full bg-[#D9A441] animate-pulse" />
                  <div className="absolute inset-0 w-4 h-4 rounded-full bg-[#D9A441] animate-ping opacity-30" />
                </div>
              </div>

              {/* Decorative grid overlay */}
              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
                {[...Array(10)].map((_, i) => (
                  <line key={`v-${i}`} x1={i * 10} y1="0" x2={i * 10} y2="100" stroke="#333" strokeWidth="0.2" />
                ))}
                {[...Array(10)].map((_, i) => (
                  <line key={`h-${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} stroke="#333" strokeWidth="0.2" />
                ))}
              </svg>
            </div>
          </ScrollReveal>

          {/* Location Info */}
          <ScrollReveal delay={200}>
            <div>
              <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-6">Location</p>
              <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide mb-8">Mumbai, India</h2>

              <div className="space-y-6 text-[#888888] font-light">
                <div>
                  <h4 className="text-[#E0E0E0] text-sm font-light tracking-[0.15em] uppercase mb-2">Office</h4>
                  <p>Lower Parel, Mumbai</p>
                  <p>Maharashtra 400013</p>
                </div>

                <div>
                  <h4 className="text-[#E0E0E0] text-sm font-light tracking-[0.15em] uppercase mb-2">Contact</h4>
                  <p>research@youngturtle.in</p>
                </div>

                <div>
                  <h4 className="text-[#E0E0E0] text-sm font-light tracking-[0.15em] uppercase mb-2">Hours</h4>
                  <p>Monday – Friday</p>
                  <p>9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
