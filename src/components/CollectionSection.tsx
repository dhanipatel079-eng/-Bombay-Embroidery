import React, { useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  Check,
  Eye,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react"
import {
  EMBROIDERY_MATERIALS,
  EmbroideryMaterial,
  MaterialCategory,
} from "@/src/data/catalog"
import MaterialImage from "./MaterialImage"

const CATEGORIES: MaterialCategory[] = [
  "All",
  "Zari & Threads",
  "Lace & Borders",
  "Beads & Pearls",
  "Motifs & Patches",
]

interface CollectionSectionProps {
  inquiryIds: string[]
  onToggleInquiry: (id: string) => void
  onOpenDrawer: () => void
}

export default function CollectionSection({
  inquiryIds,
  onToggleInquiry,
  onOpenDrawer,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MaterialCategory>("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItem, setSelectedItem] = useState<EmbroideryMaterial | null>(
    null
  )

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return EMBROIDERY_MATERIALS.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.shades.some((s) => s.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [activeCategory, searchQuery])

  return (
    <section
      id="collection"
      className="relative border-t border-[#D4AF37]/15 bg-[#070605] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Curated Material House
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#F5EFE2] sm:text-5xl text-balance">
            Crafted for couture &amp; bridal tailoring
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B4A996] sm:text-base">
            Explore our signature zari threads, zardozi borders, katdana beads,
            and handcrafted motifs. Select any material to inspect shades or add
            it to your store enquiry list before calling.
          </p>
        </motion.div>

        {/* Interactive Filter & Inquiry Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col gap-4 border-y border-[#D4AF37]/15 py-4 lg:flex-row lg:items-center lg:justify-between"
        >
          {/* Category Segmented Controls */}
          <div
            role="tablist"
            aria-label="Material categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#D4AF37] text-[#070605] font-semibold"
                      : "bg-[#120F0C] text-[#B4A996] hover:bg-[#1C1610] hover:text-[#F5EFE2]"
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {/* Search & Inquiry List Trigger */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#B4A996]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search zari, pearls, shades..."
                aria-label="Search embroidery materials"
                className="w-full border border-[#D4AF37]/20 bg-[#120F0C] py-2 pr-8 pl-9 text-xs text-[#F5EFE2] placeholder-[#7B7263] transition-colors focus:border-[#D4AF37] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#B4A996] hover:text-[#F5EFE2] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center gap-2 border border-[#D4AF37]/45 bg-[#120F0C] px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#F0D788] transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070605] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Inquiry List</span>
              <span className="tabular-nums">({inquiryIds.length})</span>
            </button>
          </div>
        </motion.div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 border border-[#D4AF37]/20 bg-[#110E0A] p-12 text-center">
            <p className="font-display text-2xl text-[#F5EFE2]">
              No matching materials found
            </p>
            <p className="mt-2 text-sm text-[#B4A996]">
              Try clearing your search or switching categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All")
                setSearchQuery("")
              }}
              className="mt-5 border border-[#D4AF37] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070605] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const isAdded = inquiryIds.includes(item.id)
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex flex-col overflow-hidden border border-[#D4AF37]/20 bg-[#110E0A] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37]/65 hover:shadow-[0_20px_50px_rgba(212,175,55,0.12)]"
                >
                  {/* Animated Corner Filigree Accents */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 z-10 h-4 w-4 border-t border-l border-[#D4AF37]/0 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[#D4AF37]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 z-10 h-4 w-4 border-r border-b border-[#D4AF37]/0 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-[#D4AF37]"
                  />

                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0907]">
                    <MaterialImage
                      src={item.image}
                      alt={item.alt}
                      title={item.name}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070605]/85 via-transparent to-transparent opacity-75"
                    />
                    {/* Gold Metallic Light Sweep on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F6E3A1]/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                    />
                    {item.tag && (
                      <span className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F0D788]">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-[#B4A996]">
                      <span className="uppercase tracking-[0.12em] text-[#D4AF37]">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.packFormat}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F5EFE2] transition-colors group-hover:text-[#F0D788]">
                      {item.name}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B4A996]">
                      {item.summary}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#F5EFE2] transition-colors hover:text-[#D4AF37] whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#D4AF37]" />
                        <span>Inspect</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleInquiry(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-all duration-200 whitespace-nowrap cursor-pointer ${
                          isAdded
                            ? "border border-[#D4AF37] bg-[#D4AF37] text-[#070605]"
                            : "border border-[#D4AF37]/40 bg-transparent text-[#F0D788] hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>In List</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to Enquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>

      {/* Material Detail Quick-View Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070605]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden border border-[#D4AF37]/35 bg-[#110E0A] shadow-[0_24px_80px_rgba(0,0,0,0.9)] md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close detail view"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center border border-[#D4AF37]/30 bg-[#070605]/90 text-[#F5EFE2] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/3] md:aspect-auto md:h-full">
                <MaterialImage
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  title={selectedItem.name}
                  className="h-full w-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                    <span className="uppercase tracking-[0.14em]">
                      {selectedItem.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B4A996]">{selectedItem.finish}</span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#F5EFE2]">
                    {selectedItem.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#B4A996]">
                    {selectedItem.details}
                  </p>

                  <div className="mt-6 border-t border-[#D4AF37]/15 pt-4">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
                      Commonly Stocked Shades
                    </p>
                    <p className="mt-1.5 text-sm text-[#F5EFE2]">
                      {selectedItem.shades.join(" · ")}
                    </p>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
                      Pack Format
                    </p>
                    <p className="mt-1 text-sm text-[#B4A996]">
                      {selectedItem.packFormat}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleInquiry(selectedItem.id)
                      setSelectedItem(null)
                    }}
                    className="flex-1 bg-[#D4AF37] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#070605] transition-colors hover:bg-[#F0D788] whitespace-nowrap cursor-pointer"
                  >
                    {inquiryIds.includes(selectedItem.id)
                      ? "Remove from Inquiry"
                      : "Add to Inquiry List"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
