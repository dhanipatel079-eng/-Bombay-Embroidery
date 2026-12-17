import React, { useState } from "react"
import { motion } from "motion/react"
import { Check, Copy, MapPin, MessageSquare, Phone } from "lucide-react"
import { EMBROIDERY_MATERIALS, STORE_INFO } from "@/src/data/catalog"

interface VisitContactSectionProps {
  inquiryIds: string[]
}

export default function VisitContactSection({
  inquiryIds,
}: VisitContactSectionProps) {
  const [customerName, setCustomerName] = useState("")
  const [shadeNotes, setShadeNotes] = useState("")
  const [copied, setCopied] = useState(false)

  const selectedMaterials = EMBROIDERY_MATERIALS.filter((m) =>
    inquiryIds.includes(m.id)
  )

  const buildEnquiryText = () => {
    const lines = [
      `Hello Bombay Embroidery,`,
      customerName.trim() ? `Name: ${customerName.trim()}` : null,
      selectedMaterials.length > 0
        ? `Materials to check:\n${selectedMaterials
            .map((m) => `- ${m.name} (${m.packFormat})`)
            .join("\n")}`
        : `I would like to enquire about embroidery material availability.`,
      shadeNotes.trim() ? `Colour / Quantity Notes: ${shadeNotes.trim()}` : null,
    ].filter(Boolean)
    return lines.join("\n\n")
  }

  const handleCopyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildEnquiryText())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const whatsappUrl = `https://wa.me/91${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildEnquiryText()
  )}`

  return (
    <section
      id="visit"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B0907] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Visit or Enquire
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#F5EFE2] sm:text-5xl text-balance">
            Find our Dharavi storefront
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B4A996] sm:text-base">
            Call ahead to check shade availability, or prepare a quick enquiry
            list before visiting our counter in person.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Store Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border border-[#D4AF37]/25 bg-[#120F0C] p-7 sm:p-9"
          >
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#F0D788]">
                Store Details
              </h3>

              <div className="mt-6 space-y-6 text-sm">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
                    Address
                  </p>
                  <p className="mt-1.5 leading-relaxed text-[#F5EFE2]">
                    {STORE_INFO.fullAddress}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-[#D4AF37]/15 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
                      Phone
                    </p>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="mt-1.5 inline-block text-base font-semibold tabular-nums text-[#F5EFE2] hover:text-[#D4AF37] transition-colors"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
                      Store Hours
                    </p>
                    <p className="mt-1.5 tabular-nums text-[#F5EFE2]">
                      {STORE_INFO.hours}
                    </p>
                    <p className="mt-0.5 text-xs text-[#B4A996]">
                      Please call to confirm today’s hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#D4AF37]/15 pt-6">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 bg-[#D4AF37] px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#070605] transition-colors hover:bg-[#F0D788] whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#D4AF37]/45 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#F0D788] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 whitespace-nowrap"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive Stock & Shade Enquiry Builder */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col justify-between border border-[#D4AF37]/25 bg-[#120F0C] p-7 sm:p-9"
          >
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#F0D788]">
                Prepare a Stock Enquiry
              </h3>
              <p className="mt-2 text-sm text-[#B4A996]">
                {selectedMaterials.length > 0
                  ? `${selectedMaterials.length} material${
                      selectedMaterials.length > 1 ? "s" : ""
                    } added from the collection.`
                  : "Add materials from the collection above, or describe your required shades below."}
              </p>

              {selectedMaterials.length > 0 && (
                <div className="mt-4 border border-[#D4AF37]/20 bg-[#0B0907] p-3.5">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D4AF37]">
                    Selected Items
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5EFE2]">
                    {selectedMaterials.map((m) => m.name).join(" · ")}
                  </p>
                </div>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#B4A996]"
                  >
                    Your Name or Studio (Optional)
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Aarav Couture Studio"
                    className="mt-1.5 w-full border border-[#D4AF37]/25 bg-[#070605] px-3.5 py-2.5 text-sm text-[#F5EFE2] placeholder-[#6F6659] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#B4A996]"
                  >
                    Shade, Width or Quantity Notes
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={shadeNotes}
                    onChange={(e) => setShadeNotes(e.target.value)}
                    placeholder="e.g., Looking for 20 metres of antique gold zardozi border and 500g ivory cut-beads."
                    className="mt-1.5 w-full border border-[#D4AF37]/25 bg-[#070605] px-3.5 py-2.5 text-sm text-[#F5EFE2] placeholder-[#6F6659] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-[#D4AF37]/15 pt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D4AF37] px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#070605] transition-colors hover:bg-[#F0D788] whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Send via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEnquiry}
                className="inline-flex items-center gap-2 border border-[#D4AF37]/45 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#F0D788] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Copied Summary</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy List</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
