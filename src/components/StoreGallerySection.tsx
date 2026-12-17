import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"
import { STORE_GALLERY } from "@/src/data/catalog"
import MaterialImage from "./MaterialImage"

export default function StoreGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null)
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % STORE_GALLERY.length
        )
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + STORE_GALLERY.length) % STORE_GALLERY.length
        )
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [activeIndex])

  const activePhoto = activeIndex !== null ? STORE_GALLERY[activeIndex] : null

  return (
    <section
      id="gallery"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B0907] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
              Inside Our Dharavi Shop
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#F5EFE2] sm:text-5xl text-balance">
              Straight from our store shelves
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B4A996]">
            Authentic photographs of our Dharavi stock—stacked kora and zari
            bundles, iridescent pearl packs, and handcrafted appliqué display
            boards. Click any photograph to inspect closely.
          </p>
        </motion.div>

        {/* 4-Card Asymmetric / Editorial Shelf Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STORE_GALLERY.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col overflow-hidden border border-[#D4AF37]/20 bg-[#120F0C] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070605]">
                <MaterialImage
                  src={photo.src}
                  alt={photo.alt}
                  title={photo.title}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070605]/85 via-transparent to-transparent"
                />
                <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center border border-[#D4AF37]/35 bg-[#070605]/75 text-[#F0D788] opacity-85 transition-all duration-200 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#070605]">
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs text-[#D4AF37]">
                  0{index + 1} · Dharavi Counter
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F5EFE2] group-hover:text-[#F0D788] transition-colors">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#B4A996]">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070605]/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-[#D4AF37]/35 bg-[#110E0A] p-3 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-[#F5EFE2]">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs text-[#B4A996]">
                    {activePhoto.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center border border-[#D4AF37]/30 text-[#F5EFE2] hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070605]">
                <MaterialImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  title={activePhoto.title}
                  className="h-full w-full"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + STORE_GALLERY.length) %
                        STORE_GALLERY.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 border border-[#D4AF37]/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F0D788] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070605] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                <span className="text-xs tabular-nums text-[#B4A996]">
                  {activeIndex + 1} / {STORE_GALLERY.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % STORE_GALLERY.length)
                  }
                  className="inline-flex items-center gap-1.5 border border-[#D4AF37]/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F0D788] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070605] transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
