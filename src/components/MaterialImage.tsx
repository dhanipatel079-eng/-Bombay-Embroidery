import React, { useState } from "react"
import { Sparkles } from "lucide-react"

interface MaterialImageProps {
  src: string
  alt: string
  title?: string
  className?: string
}

export default function MaterialImage({
  src,
  alt,
  title,
  className = "",
}: MaterialImageProps) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#19140E] via-[#0E0B08] to-[#070605] p-6 text-center ${className}`}
      >
        <Sparkles className="mb-3 h-6 w-6 text-[#D4AF37]/80" />
        <span className="font-display text-lg text-[#F5EFE2]">
          {title || alt}
        </span>
        <span className="mt-1 text-xs text-[#B4A996]">
          Bombay Embroidery
        </span>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-[#110E0A] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#1B150E] to-[#0A0806]"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-all duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  )
}
