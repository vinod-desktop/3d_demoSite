const NAV_COLS = [
  {
    heading: 'Collection',
    links: ['All Footwear', 'Running', 'Training', 'Lifestyle', 'SS26 New Arrivals'],
  },
  {
    heading: 'Company',
    links: ['Our Story', 'Technology', 'Sustainability', 'Careers', 'Press'],
  },
  {
    heading: 'Support',
    links: ['Size Guide', 'Shipping & Returns', 'Care Instructions', 'Contact Us', 'FAQ'],
  },
]

export function Footer() {
  return (
    <footer className="bg-[#06060A] border-t border-[#0E0E18]">

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          {/* Brand column */}
          <div className="md:col-span-4">
            <span className="font-display text-3xl tracking-[0.2em] text-[#F2EDE4] block mb-4">
              JOURNEY
            </span>
            <p className="text-[#3A3A46] text-[12px] leading-relaxed tracking-[0.02em] max-w-xs">
              Every step redefined. Precision-engineered footwear built for those who move with purpose.
            </p>
            {/* Social row */}
            <div className="flex items-center gap-5 mt-8">
              {['IG', 'TW', 'YT', 'TK'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[#252530] text-[9px] tracking-[0.4em] hover:text-[#C9A96E] transition-colors duration-300"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {NAV_COLS.map((col) => (
              <div key={col.heading}>
                <p className="text-[#C9A96E] text-[9px] tracking-[0.45em] uppercase mb-5">
                  {col.heading}
                </p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[#3A3A46] text-[11px] tracking-[0.05em] hover:text-[#F2EDE4] transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#0A0A12]">
        <div className="max-w-7xl mx-auto px-8 md:px-16 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="text-[#1E1E28] text-[9px] tracking-[0.35em] uppercase">
            © 2026 Journey Footwear. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookie Settings'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#1E1E28] text-[9px] tracking-[0.25em] uppercase hover:text-[#3A3A46] transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}
