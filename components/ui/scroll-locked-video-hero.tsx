"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowDown, RotateCcw } from "lucide-react"

// ─────────────────────────────────────────────────────────────
// CEREMONIAL BLACK & GOLD ATELIER DOOR HERO
// Grand slow-opening double boutique doors (~3.2s choreography):
// 1. Gold filigree crest seal rotates & unlocks at center seam
// 2. Vertical champagne light beam expands between the doors
// 3. Obsidian & 24k gold double doors swing gracefully open
// 4. Floating zari embers & staggered couture typography reveal
// ─────────────────────────────────────────────────────────────

export interface MetroHeroProps {
  videoSrc?: string
  title?: string
  subtitle?: string
  kicker?: string
  scrollHint?: string
  tagline?: string
  signature?: { name: string; url: string } | false
  scrubDistance?: number
  nextSectionId?: string
  lockScroll?: boolean
  className?: string
  style?: React.CSSProperties
}

const COL_BG = "#070605"
const COL_TEXT = "#F5EFE2"
const COL_GOLD = "#D4AF37"

const ZARI_PARTICLES = [
  { id: 1, left: "14%", top: "74%", size: 3, duration: 7.5, delay: 0.2 },
  { id: 2, left: "26%", top: "62%", size: 2, duration: 9.0, delay: 1.1 },
  { id: 3, left: "38%", top: "80%", size: 4, duration: 8.2, delay: 0.6 },
  { id: 4, left: "51%", top: "68%", size: 2.5, duration: 7.0, delay: 1.8 },
  { id: 5, left: "63%", top: "76%", size: 3.5, duration: 8.8, delay: 0.4 },
  { id: 6, left: "74%", top: "64%", size: 2, duration: 9.4, delay: 1.4 },
  { id: 7, left: "86%", top: "78%", size: 3, duration: 7.8, delay: 0.9 },
  { id: 8, left: "45%", top: "32%", size: 2.5, duration: 8.5, delay: 2.1 },
  { id: 9, left: "58%", top: "28%", size: 3, duration: 9.2, delay: 1.5 },
]

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

export default function MetroHero({
  title = "Bombay Embroidery",
  subtitle = "बॉम्बे एम्ब्रॉयडरी",
  kicker = "Dharavi Atelier · Threads, Zari & Craft",
  scrollHint = "SCROLL TO EXPLORE",
  tagline = "Threads of Gold. Heritage in Every Stitch.",
  nextSectionId = "collection",
  className,
  style,
}: MetroHeroProps) {
  const [phase, setPhase] = useState<"closed" | "unlocking" | "opening" | "open">("closed")
  const [scrollProgress, setScrollProgress] = useState(0)
  const timersRef = useRef<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  const startCeremony = () => {
    clearAllTimers()
    setPhase("closed")

    const t1 = window.setTimeout(() => setPhase("unlocking"), 380)
    const t2 = window.setTimeout(() => setPhase("opening"), 1150)
    const t3 = window.setTimeout(() => setPhase("open"), 2850)
    timersRef.current = [t1, t2, t3]
  }

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    if (reduceMotion) {
      setPhase("open")
      return
    }

    startCeremony()
    return () => clearAllTimers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Parallax & early-scroll safety
  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 800
      setScrollProgress(clamp(window.scrollY / h, 0, 1))
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isUnlockingOrBeyond = phase !== "closed"
  const isDoorsParting = phase === "opening" || phase === "open"
  const isInteriorRevealed = phase === "open"

  const handleEnterStore = () => {
    clearAllTimers()
    setPhase("open")
    const target = document.getElementById(nextSectionId)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleReplayDoors = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    window.setTimeout(() => {
      startCeremony()
    }, 220)
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={className}
      style={{
        position: "relative",
        height: "100dvh",
        minHeight: "640px",
        width: "100%",
        overflow: "hidden",
        background: COL_BG,
        perspective: "1800px",
        ...style,
      }}
    >
      {/* Revealed Interior Embroidery Atelier Backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${
            (isDoorsParting ? 1.03 : 1.16) + scrollProgress * 0.06
          })`,
          transition: "transform 3.4s cubic-bezier(0.16, 1, 0.3, 1)",
          willChange: "transform",
        }}
      >
        <img
          src="/src/assets/images/gold_zardozi_lace_border_1797266003151.jpg"
          alt="Hand-embroidered 24k gold zardozi craftsmanship inside Bombay Embroidery"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          style={{
            opacity: isDoorsParting ? 0.58 : 0.2,
            filter: "contrast(1.08) brightness(0.74) saturate(1.15)",
            transition: "opacity 2.6s ease",
          }}
        />
      </div>

      {/* Warm Obsidian & Gold Radial Vignette */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(212, 175, 55, 0.2) 0%, rgba(12, 9, 6, 0.72) 55%, rgba(7, 6, 5, 0.96) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Ambient Floating 24K Zari Embers Inside the Atelier */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {ZARI_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            animate={
              isDoorsParting
                ? {
                    opacity: [0, 0.75, 0.25, 0.8, 0],
                    y: [20, -60, -130],
                    x: [0, p.id % 2 === 0 ? 14 : -14, 0],
                  }
                : { opacity: 0 }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: "9999px",
              background: "radial-gradient(circle, #F6E3A1 0%, #D4AF37 70%, transparent 100%)",
              boxShadow: "0 0 10px rgba(246, 227, 161, 0.7)",
            }}
          />
        ))}
      </div>

      {/* Expanding Vertical Gold Seam Light as Doors Unlock & Part */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          width: isDoorsParting ? "85vw" : isUnlockingOrBeyond ? "10px" : "2px",
          transform: "translateX(-50%)",
          background:
            "radial-gradient(ellipse at center, rgba(246, 227, 161, 0.48) 0%, rgba(212, 175, 55, 0.14) 40%, transparent 72%)",
          opacity: isInteriorRevealed ? 0 : isUnlockingOrBeyond ? 1 : 0.35,
          transition:
            "width 2.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.8s ease",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Interior Couture Frame Hairlines Drawing Outward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-10"
        style={{ zIndex: 1 }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background:
              "linear-gradient(90deg, transparent, rgba(212,175,55,0.55), transparent)",
            transform: `scaleX(${isInteriorRevealed ? 1 : 0})`,
            transition: "transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 1,
            background:
              "linear-gradient(90deg, transparent, rgba(212,175,55,0.55), transparent)",
            transform: `scaleX(${isInteriorRevealed ? 1 : 0})`,
            transition: "transform 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
          }}
        />
      </div>

      {/* Staggered Interior Typography Revealed Behind the Doors */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 8%",
          textAlign: "center",
          transform: `translateY(${scrollProgress * -42}px)`,
          opacity: 1 - scrollProgress * 0.95,
          willChange: "transform, opacity",
        }}
      >
        <motion.p
          initial={false}
          animate={
            isInteriorRevealed
              ? { opacity: 1, y: 0, letterSpacing: "0.3em" }
              : { opacity: 0, y: 14, letterSpacing: "0.18em" }
          }
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            color: COL_GOLD,
            fontSize: "clamp(11px, 1.2vw, 13px)",
            textTransform: "uppercase",
            marginBottom: "1rem",
            fontWeight: 600,
          }}
        >
          {kicker}
        </motion.p>

        <motion.h1
          initial={false}
          animate={
            isInteriorRevealed
              ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
              : { opacity: 0, y: 24, scale: 0.94, filter: "blur(10px)" }
          }
          transition={{ duration: 1.15, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="font-display gold-shimmer-text"
          style={{
            fontWeight: 600,
            fontSize: "clamp(36px, 6vw, 84px)",
            lineHeight: 1.02,
            letterSpacing: "0.015em",
            textShadow: "0 10px 45px rgba(0,0,0,0.78)",
            textWrap: "balance",
          }}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={false}
            animate={
              isInteriorRevealed
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              marginTop: "0.5rem",
              color: "#D4AF37",
              fontSize: "clamp(15px, 1.6vw, 20px)",
              letterSpacing: "0.08em",
              fontWeight: 500,
            }}
          >
            {subtitle}
          </motion.p>
        )}

        <motion.p
          initial={false}
          animate={
            isInteriorRevealed
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 18 }
          }
          transition={{ duration: 0.95, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="font-display italic"
          style={{
            marginTop: "0.85rem",
            color: COL_TEXT,
            fontSize: "clamp(20px, 2.4vw, 32px)",
            fontWeight: 400,
            letterSpacing: "0.02em",
          }}
        >
          {tagline}
        </motion.p>

        <motion.p
          initial={false}
          animate={
            isInteriorRevealed
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.95, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: "1rem",
            maxWidth: "34rem",
            color: "rgba(245, 239, 226, 0.84)",
            fontSize: "clamp(14px, 1.3vw, 16px)",
            lineHeight: 1.65,
          }}
        >
          Curated 24k zari threads, zardozi borders, couture beads &amp; bridal
          embellishments in the heart of Dharavi, Mumbai.
        </motion.p>

        <motion.div
          initial={false}
          animate={
            isInteriorRevealed
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.9, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={handleEnterStore}
            className="inline-flex items-center gap-2.5 border border-[#D4AF37] bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#070605] transition-all duration-200 hover:bg-[#F0D788] hover:border-[#F0D788] hover:shadow-[0_0_28px_rgba(212,175,55,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D788] whitespace-nowrap cursor-pointer"
          >
            <span>Explore Collection</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleReplayDoors}
            className="inline-flex items-center gap-2 border border-[#D4AF37]/45 bg-[#0B0907]/75 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F0D788] backdrop-blur-md transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Doors</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "clamp(18px, 4vh, 36px)",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "rgba(240, 215, 136, 0.85)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.26em",
          opacity: isInteriorRevealed && scrollProgress < 0.12 ? 1 : 0,
          transition: "opacity 0.6s ease 0.6s",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <span>{scrollHint}</span>
        <ArrowDown
          size={14}
          style={{ animation: "metro-hero-bounce 1.6s ease-in-out infinite" }}
        />
      </div>

      {/* CENTER ROTATING GOLD CREST SEAL (Unlocking Animation Before Doors Open) */}
      <AnimatePresence>
        {!isDoorsParting && (
          <motion.div
            key="gold-crest-seal"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: isUnlockingOrBeyond ? 1.1 : 1,
            }}
            exit={{ opacity: 0, scale: 1.35, filter: "blur(6px)" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ zIndex: 5 }}
          >
            <div className="relative flex h-28 w-28 items-center justify-center sm:h-36 sm:w-36">
              {/* Outer Rotating Filigree Ring */}
              <motion.div
                animate={{
                  rotate: isUnlockingOrBeyond ? 180 : 0,
                }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 rounded-full border border-[#D4AF37]/70 bg-[#070605]/90 shadow-[0_0_40px_rgba(212,175,55,0.3)]"
              />
              {/* Inner Counter-Rotating Dashed Gold Ring */}
              <motion.div
                animate={{
                  rotate: isUnlockingOrBeyond ? -135 : 0,
                }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-2.5 rounded-full border border-dashed border-[#F0D788]/60"
              />
              <div className="relative text-center">
                <span className="block font-display text-2xl font-semibold tracking-widest text-[#F0D788] sm:text-3xl">
                  BE
                </span>
                <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.26em] uppercase text-[#D4AF37]">
                  {isUnlockingOrBeyond ? "Opening" : "Dharavi"}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT LUXURY ATELIER DOOR (Slow 2.9s Ceremonial Swing) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "50.2%",
          zIndex: 4,
          background:
            "linear-gradient(135deg, #130F0B 0%, #070605 58%, #18120B 100%)",
          borderRight: "1px solid rgba(212, 175, 55, 0.55)",
          transformOrigin: "left center",
          transform: isDoorsParting
            ? "translateX(-103%) rotateY(46deg)"
            : "translateX(0%) rotateY(0deg)",
          transition:
            "transform 2.9s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
          pointerEvents: "none",
          boxShadow:
            "inset -28px 0 70px rgba(0, 0, 0, 0.9), 14px 0 45px rgba(0, 0, 0, 0.75)",
        }}
      >
        {/* Ornate Double Gold Molding */}
        <div className="absolute inset-4 sm:inset-8 border border-[#D4AF37]/35">
          <div className="absolute inset-2.5 border border-[#D4AF37]/15" />
          <div className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-[#D4AF37]" />
          <div className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-[#D4AF37]" />
        </div>

        {/* Left Brass Door Handle */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: "clamp(18px, 3vw, 38px)",
            transform: "translateY(-50%)",
          }}
        >
          <div className="h-28 w-1.5 rounded-full bg-gradient-to-b from-[#9F7922] via-[#F6E3A1] to-[#9F7922] shadow-[0_0_20px_rgba(212,175,55,0.55)]" />
        </div>

        {/* Left Door Title */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: "clamp(78px, 11vw, 130px)",
            transform: "translateY(-50%)",
            textAlign: "right",
            opacity: isUnlockingOrBeyond ? 0.35 : 1,
            transition: "opacity 0.9s ease",
          }}
        >
          <span className="block text-[10px] font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Dharavi
          </span>
          <span className="mt-1 block font-display text-xl sm:text-3xl tracking-[0.14em] uppercase text-[#F5EFE2]">
            Bombay
          </span>
        </div>
      </div>

      {/* RIGHT LUXURY ATELIER DOOR (Slow 2.9s Ceremonial Swing) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: "50.2%",
          zIndex: 4,
          background:
            "linear-gradient(225deg, #130F0B 0%, #070605 58%, #18120B 100%)",
          borderLeft: "1px solid rgba(212, 175, 55, 0.55)",
          transformOrigin: "right center",
          transform: isDoorsParting
            ? "translateX(103%) rotateY(-46deg)"
            : "translateX(0%) rotateY(0deg)",
          transition:
            "transform 2.9s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
          pointerEvents: "none",
          boxShadow:
            "inset 28px 0 70px rgba(0, 0, 0, 0.9), -14px 0 45px rgba(0, 0, 0, 0.75)",
        }}
      >
        {/* Ornate Double Gold Molding */}
        <div className="absolute inset-4 sm:inset-8 border border-[#D4AF37]/35">
          <div className="absolute inset-2.5 border border-[#D4AF37]/15" />
          <div className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-[#D4AF37]" />
          <div className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-[#D4AF37]" />
        </div>

        {/* Right Brass Door Handle */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "clamp(18px, 3vw, 38px)",
            transform: "translateY(-50%)",
          }}
        >
          <div className="h-28 w-1.5 rounded-full bg-gradient-to-b from-[#9F7922] via-[#F6E3A1] to-[#9F7922] shadow-[0_0_20px_rgba(212,175,55,0.55)]" />
        </div>

        {/* Right Door Title */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "clamp(78px, 11vw, 130px)",
            transform: "translateY(-50%)",
            textAlign: "left",
            opacity: isUnlockingOrBeyond ? 0.35 : 1,
            transition: "opacity 0.9s ease",
          }}
        >
          <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#D4AF37]">
            बॉम्बे एम्ब्रॉयडरी
          </span>
          <span className="mt-1 block font-display text-xl sm:text-3xl tracking-[0.12em] uppercase text-[#F5EFE2]">
            Embroidery
          </span>
        </div>
      </div>

      {/* Bottom Gold Ceremony Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 2,
          background: "rgba(212, 175, 55, 0.16)",
          zIndex: 5,
        }}
      >
        <div
          style={{
            height: "100%",
            width: "100%",
            background: "linear-gradient(90deg, #9F7922, #D4AF37, #F6E3A1)",
            transform: `scaleX(${
              phase === "closed"
                ? 0.12
                : phase === "unlocking"
                ? 0.38
                : phase === "opening"
                ? 0.78
                : 1
            })`,
            transformOrigin: "left center",
            transition: "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </div>
    </section>
  )
}
