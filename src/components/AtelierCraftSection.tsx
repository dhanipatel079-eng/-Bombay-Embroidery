import React, { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { STORE_INFO } from "@/src/data/catalog"
import MaterialImage from "./MaterialImage"

export default function AtelierCraftSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const hairlineScaleX = useTransform(scrollYProgress, [0.1, 0.55], [0, 1])

  return (
    <section
      id="atelier"
      ref={containerRef}
      className="relative border-t border-[#D4AF37]/15 bg-[#070605] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* 2-Column Balanced Split with items-stretch */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden border border-[#D4AF37]/25 bg-[#120F0C]">
              <MaterialImage
                src="/src/assets/images/gold_zardozi_lace_border_1797266003151.jpg"
                alt="Hand-embroidered gold zardozi craftsmanship on black velvet"
                title="Dharavi Atelier Craft"
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070605]/70 via-transparent to-transparent"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
              Dharavi Embroidery Heritage
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#F5EFE2] sm:text-5xl text-balance">
              A trusted destination for Mumbai’s karigars &amp; designers
            </h2>

            <motion.div
              style={{ scaleX: hairlineScaleX, transformOrigin: "left center" }}
              className="my-6 h-px w-full bg-gradient-to-r from-[#D4AF37] via-[#D4AF37]/50 to-transparent"
            />

            <p className="text-sm leading-relaxed text-[#B4A996] sm:text-base">
              Located at Shop 7A, Hansraj Chunilal Building near Dharavi
              Restaurant, Bombay Embroidery serves master embroiders,
              bridal boutiques, and bespoke tailors with dependable material
              sourcing every day from morning until late evening.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#B4A996] sm:text-base">
              Bring your fabric swatches in person to colour-match zari tones,
              katdana beads, and scalloped laces under natural light, or call
              ahead to verify shade quantities before your studio runner
              arrives.
            </p>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Store Highlights Strip Below Split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#D4AF37]/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Google Rating",
              value: `${STORE_INFO.rating} ★`,
              note: STORE_INFO.reviewCount,
            },
            {
              label: "Daily Hours",
              value: "8:00 AM – 10:30 PM",
              note: "Call ahead to confirm today’s timings",
            },
            {
              label: "Location",
              value: "Dharavi, Mumbai",
              note: "Shop 7A, Hansraj Chunilal Bldg",
            },
            {
              label: "Direct Desk",
              value: STORE_INFO.phoneDisplay,
              note: "Instant shade & stock checks",
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border border-[#D4AF37]/15 bg-[#110E0A] p-6"
            >
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-[#F5EFE2]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-[#B4A996]">{stat.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
