import React, { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { STORE_INFO } from "@/src/data/catalog"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault()
    window.dispatchEvent(new Event("metro-hero-unlock"))
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
      }
    })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D4AF37]/20 bg-[#070605]/90 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
          : "border-b border-transparent bg-gradient-to-b from-[#070605]/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="font-display text-xl font-semibold tracking-wide text-[#F5EFE2] transition-colors hover:text-[#F0D788] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {STORE_INFO.name}
        </a>

        {/* Zone 2: 4 Concise Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-[0.06em] text-[#B4A996]"
        >
          <a
            href="#collection"
            onClick={(e) => handleNavClick(e, "collection")}
            className="relative py-1 transition-colors hover:text-[#F0D788] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full"
          >
            Collection
          </a>
          <a
            href="#gallery"
            onClick={(e) => handleNavClick(e, "gallery")}
            className="relative py-1 transition-colors hover:text-[#F0D788] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full"
          >
            Store Gallery
          </a>
          <a
            href="#atelier"
            onClick={(e) => handleNavClick(e, "atelier")}
            className="relative py-1 transition-colors hover:text-[#F0D788] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full"
          >
            Atelier
          </a>
          <a
            href="#visit"
            onClick={(e) => handleNavClick(e, "visit")}
            className="relative py-1 transition-colors hover:text-[#F0D788] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full"
          >
            Visit
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action Button */}
        <a
          href={STORE_INFO.phoneHref}
          className="inline-flex items-center gap-2 border border-[#D4AF37] bg-[#D4AF37] px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#070605] transition-all duration-200 hover:bg-[#F0D788] hover:border-[#F0D788] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D788] whitespace-nowrap shrink-0"
        >
          <Phone className="h-3.5 w-3.5" />
          <span className="tabular-nums">Call Store</span>
        </a>
      </div>
    </header>
  )
}
