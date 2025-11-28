import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] border-t border-[#333333]/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        {/* Philosophy Line */}
        <div className="text-center mb-16">
          <p className="text-[#888888] text-sm font-light tracking-[0.2em] italic">
            "Great conversations begin with discipline."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border border-[#D9A441]/60 rounded-sm flex items-center justify-center">
                <span className="text-[#D9A441] text-sm font-light tracking-widest">YT</span>
              </div>
              <span className="text-[#E0E0E0] text-sm font-light tracking-[0.2em]">YOUNG TURTLE</span>
            </div>
            <p className="text-[#888888] text-sm font-light leading-relaxed max-w-sm">
              A quantitative research firm focusing on Indian markets. We operate with discipline, patience, and
              precision.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[#E0E0E0] text-xs font-medium tracking-[0.2em] uppercase mb-6">Navigation</h4>
            <div className="flex flex-col gap-3">
              {["About", "Research", "Philosophy", "Insights", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="text-[#888888] text-sm font-light hover:text-[#E0E0E0] transition-colors duration-300"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#E0E0E0] text-xs font-medium tracking-[0.2em] uppercase mb-6">Contact</h4>
            <div className="flex flex-col gap-3 text-[#888888] text-sm font-light">
              <span>Mumbai, India</span>
              <span>research@youngturtle.in</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="thin-line mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#666666] text-xs font-light">
            © {new Date().getFullYear()} Young Turtle. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-[#666666] text-xs font-light hover:text-[#888888] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#666666] text-xs font-light hover:text-[#888888] transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
