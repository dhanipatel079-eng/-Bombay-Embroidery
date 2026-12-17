import React, { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, Copy, MessageSquare, Phone, Trash2, X } from "lucide-react"
import { EMBROIDERY_MATERIALS, STORE_INFO } from "@/src/data/catalog"
import MaterialImage from "./MaterialImage"

interface InquiryDrawerProps {
  open: boolean
  onClose: () => void
  inquiryIds: string[]
  onRemoveItem: (id: string) => void
  onClearAll: () => void
}

export default function InquiryDrawer({
  open,
  onClose,
  inquiryIds,
  onRemoveItem,
  onClearAll,
}: InquiryDrawerProps) {
  const [copied, setCopied] = useState(false)

  const items = EMBROIDERY_MATERIALS.filter((m) => inquiryIds.includes(m.id))

  const enquiryMessage =
    items.length > 0
      ? `Hello Bombay Embroidery, I would like to check availability for:\n${items
          .map((item) => `- ${item.name} (${item.packFormat})`)
          .join("\n")}`
      : "Hello Bombay Embroidery, I would like to enquire about your embroidery materials."

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(enquiryMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070605]/80 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Material Inquiry List"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/30 bg-[#0D0A08] shadow-[-20px_0_60px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#F5EFE2]">
                  Store Inquiry List
                </h2>
                <p className="text-xs tabular-nums text-[#B4A996]">
                  {items.length} selected material{items.length === 1 ? "" : "s"}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry drawer"
                className="flex h-9 w-9 items-center justify-center border border-[#D4AF37]/25 text-[#F5EFE2] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-2xl text-[#F5EFE2]">
                    Your inquiry list is empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#B4A996]">
                    Browse the collection and tap “Add to Enquiry” on any
                    threads, borders, beads, or motifs you wish to check.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 border border-[#D4AF37]/20 bg-[#14100C] p-3.5"
                    >
                      <div className="h-16 w-20 shrink-0 overflow-hidden bg-[#070605]">
                        <MaterialImage
                          src={item.image}
                          alt={item.alt}
                          title={item.name}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] uppercase tracking-wider text-[#D4AF37]">
                          {item.category}
                        </p>
                        <h3 className="truncate font-display text-lg text-[#F5EFE2]">
                          {item.name}
                        </h3>
                        <p className="truncate text-xs text-[#B4A996]">
                          {item.packFormat}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-[#B4A996] hover:text-[#F0D788] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#D4AF37]/20 bg-[#090705] p-6">
              <div className="flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/91${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                    enquiryMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#D4AF37] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#070605] transition-colors hover:bg-[#F0D788]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Enquire via WhatsApp</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 border border-[#D4AF37]/40 px-3 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F0D788] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy List</span>
                      </>
                    )}
                  </button>

                  <a
                    href={STORE_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 border border-[#D4AF37]/40 px-3 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F0D788] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Store</span>
                  </a>
                </div>

                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="mt-1 text-center text-xs text-[#B4A996] hover:text-[#F5EFE2] underline-offset-4 hover:underline cursor-pointer"
                  >
                    Clear inquiry list
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
