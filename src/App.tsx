/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react"
import { MotionConfig } from "motion/react"
import MetroHero from "@/components/ui/scroll-locked-video-hero"
import Navbar from "@/src/components/Navbar"
import CollectionSection from "@/src/components/CollectionSection"
import StoreGallerySection from "@/src/components/StoreGallerySection"
import AtelierCraftSection from "@/src/components/AtelierCraftSection"
import VisitContactSection from "@/src/components/VisitContactSection"
import InquiryDrawer from "@/src/components/InquiryDrawer"
import { STORE_INFO } from "@/src/data/catalog"

const STORAGE_KEY = "mumbai_embroidery_inquiry_ids"

export default function App() {
  const [inquiryIds, setInquiryIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? (JSON.parse(saved) as string[]) : []
    } catch {
      return []
    }
  })
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiryIds))
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [inquiryIds])

  const handleToggleInquiry = (id: string) => {
    setInquiryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleRemoveInquiry = (id: string) => {
    setInquiryIds((prev) => prev.filter((item) => item !== id))
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070605] text-[#F5EFE2]">
        <Navbar />

        <main>
          <MetroHero
            title="Bombay Embroidery"
            subtitle="बॉम्बे एम्ब्रॉयडरी"
            kicker="Dharavi Atelier · Threads, Zari & Craft"
            scrollHint="SCROLL TO UNVEIL"
            tagline="Threads of Gold. Heritage in Every Stitch."
            nextSectionId="collection"
            scrubDistance={2000}
          />

          <CollectionSection
            inquiryIds={inquiryIds}
            onToggleInquiry={handleToggleInquiry}
            onOpenDrawer={() => setDrawerOpen(true)}
          />

          <StoreGallerySection />

          <AtelierCraftSection />

          <VisitContactSection inquiryIds={inquiryIds} />
        </main>

        <footer className="border-t border-[#D4AF37]/20 bg-[#050403] py-10 text-center">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <p className="font-display text-2xl font-semibold tracking-wide text-[#F0D788]">
              {STORE_INFO.name}
            </p>
            <p className="mt-2 text-xs text-[#B4A996]">
              {STORE_INFO.fullAddress} · {STORE_INFO.phoneDisplay}
            </p>
            <p className="mt-4 text-xs text-[#7B7263]">
              © 2026 {STORE_INFO.name}. All rights reserved. Store shelf
              photographs captured on location in Dharavi, Mumbai.
            </p>
          </div>
        </footer>

        <InquiryDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          inquiryIds={inquiryIds}
          onRemoveItem={handleRemoveInquiry}
          onClearAll={() => setInquiryIds([])}
        />
      </div>
    </MotionConfig>
  )
}
