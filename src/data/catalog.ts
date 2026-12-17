export type MaterialCategory =
  | "All"
  | "Zari & Threads"
  | "Lace & Borders"
  | "Beads & Pearls"
  | "Motifs & Patches"

export interface EmbroideryMaterial {
  id: string
  name: string
  category: Exclude<MaterialCategory, "All">
  packFormat: string
  finish: string
  summary: string
  details: string
  shades: string[]
  image: string
  alt: string
  tag?: string
}

export interface StoreGalleryPhoto {
  id: string
  title: string
  caption: string
  src: string
  alt: string
}

export const STORE_INFO = {
  name: "Bombay Embroidery",
  shortAddress: "Shop 7A, Hansraj Chunilal Building, Dharavi, Mumbai",
  fullAddress:
    "Shop 7A, Hansraj Chunilal Building, near Dharavi Restaurant, Dharavi, Mumbai, Maharashtra 400017",
  phoneDisplay: "098702 89603",
  phoneHref: "tel:+919870289603",
  whatsappNumber: "919870289603",
  hours: "8:00 AM – 10:30 PM",
  rating: "5.0",
  reviewCount: "7 Google Reviews",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shop+7A%2C+Hansraj+Chunilal+Building%2C+Dharavi%2C+Mumbai+400017",
}

export const EMBROIDERY_MATERIALS: EmbroideryMaterial[] = [
  {
    id: "gold-zari-skeins",
    name: "24K Metallic Zari & Silk Skeins",
    category: "Zari & Threads",
    packFormat: "Skeins & Spools · In-Store Rate",
    finish: "High-lustre antique & bright gold",
    summary:
      "Fine metallic kasab, lurex spools, and lustrous resham skeins stocked for bridal zardozi and machine embroidery.",
    details:
      "Available across classic gold, champagne kora, ivory, and deep bronze undertones. Ideal for hand-ari work, couture saree pallus, and boutique tailoring.",
    shades: ["Champagne Gold", "Antique Brass", "Ivory Kora", "Copper Rose"],
    image: "/src/assets/images/gold_zari_thread_spools_1797266001860.jpg",
    alt: "24k gold metallic zari embroidery thread spools and champagne silk skeins on black slate",
    tag: "House Signature",
  },
  {
    id: "zardozi-velvet-borders",
    name: "Hand-Embroidered Zardozi Borders",
    category: "Lace & Borders",
    packFormat: "Cut-by-Metre & Full Roll",
    finish: "Dabka, bullion & sequin trim",
    summary:
      "Rich metallic bullion, zari cord, and scalloped lace borders curated for bridal lehengas, sherwanis, and festive dupattas.",
    details:
      "Crafted with dense metallic threadwork and micro-sequin highlights. Visit the Dharavi counter to match border widths against your fabric swatch.",
    shades: ["Obsidian Gold", "Antique Mehendi", "Warm Champagne", "Burnished Brass"],
    image: "/src/assets/images/gold_zardozi_lace_border_1797266003151.jpg",
    alt: "Intricate hand-embroidered gold zardozi lace border on black velvet fabric",
    tag: "Bridal Atelier",
  },
  {
    id: "pearls-katdana-beads",
    name: "Ivory Pearls, Katdana & Sequins",
    category: "Beads & Pearls",
    packFormat: "100g – 1kg Weight Packs",
    finish: "Iridescent glass, pearl & brass",
    summary:
      "Uniform cut-beads, glass katdana tubes, lustrous moti pearls, and flat metallic sequins for fine hand-beading.",
    details:
      "Sourced for consistent hole sizing and colourfast sheen across multiple dye lots. Ideal for blouse sleeves, neckline tassels, and couture gowns.",
    shades: ["Ivory Pearl", "24K Brass Sequin", "Crystal Champagne", "Smoky Quartz"],
    image: "/src/assets/images/luxury_beads_sequins_gold_1797266004644.jpg",
    alt: "Iridescent pearls, glass katdana tubes, and brass sequins in black obsidian bowls",
  },
  {
    id: "floral-3d-appliques",
    name: "3D Couture Floral Motifs & Patches",
    category: "Motifs & Patches",
    packFormat: "Single Piece & Pair Sets",
    finish: "Hand-layered thread & pearl centres",
    summary:
      "Sculpted botanical appliqués, zardozi leaves, and pearl-accented medallions ready for placement on bridal silhouettes.",
    details:
      "Each motif features layered petal work reinforced for crisp appliqué stitching onto silk, organza, velvet, or net fabrics.",
    shades: ["Ivory & Gold", "Crimson & Brass", "Midnight & Zari", "Blush Champagne"],
    image: "/src/assets/images/atelier_floral_appliques_dark_1797266004709.jpg",
    alt: "Ornate hand-crafted 3D floral embroidery patches and gold thread motifs on dark marble",
    tag: "Atelier Pick",
  },
  {
    id: "dharavi-thread-bundles",
    name: "Artisanal Kora & Salmo Thread Bundles",
    category: "Zari & Threads",
    packFormat: "Bulk Bundles & Retail Packs",
    finish: "Matte cotton-silk & metallic twist",
    summary:
      "Traditional bundled embroidery cords, kora threads, and twisted zari skeins stocked directly on our Dharavi shelves.",
    details:
      "Full shade runs of ivory, ecru, dull gold, antique silver, and pastel neutrals for karigars, boutique tailors, and bulk studio orders.",
    shades: ["Natural Kora", "Dull Salmo", "Muted Gold", "Warm Silver"],
    image: "/assets/aistudio/image_ee9ebc0a.png",
    alt: "Real shelf photograph of neatly stacked kora and metallic thread bundles at Bombay Embroidery",
  },
  {
    id: "iridescent-drop-beads",
    name: "Iridescent Drop & Moti Bead Packs",
    category: "Beads & Pearls",
    packFormat: "Sealed Bulk & Half-Pack Bags",
    finish: "AB aurora & pearlescent glaze",
    summary:
      "Tear-drop, rice-grain, and luminous pastel beads displayed in ready-to-match colour stacks inside the Dharavi store.",
    details:
      "High-clarity bead cuts reflecting warm light across bridal lehengas, latkans, and custom festive embroidery projects.",
    shades: ["Rose Pearl", "Aurora Ivory", "Emerald Frost", "Sapphire Mist"],
    image: "/assets/aistudio/image_7516751a.png",
    alt: "Real shelf photograph of iridescent pearl and drop bead packs at Bombay Embroidery",
  },
]

export const STORE_GALLERY: StoreGalleryPhoto[] = [
  {
    id: "shelf-threads",
    title: "Zari & Kora Thread Wall",
    caption: "Real shelf photograph · Bundled metallic & kora thread shades stocked in-store",
    src: "/assets/aistudio/image_ee9ebc0a.png",
    alt: "Shelves of neatly stacked cream, gold, and metallic thread bundles inside Bombay Embroidery",
  },
  {
    id: "shelf-beads",
    title: "Iridescent Pearls & Drop Beads",
    caption: "Real shelf photograph · Multi-shade pearlescent and AB-finish embellishment packs",
    src: "/assets/aistudio/image_7516751a.png",
    alt: "Stacked bags of colourful iridescent pearls and drop beads on shelves in Dharavi",
  },
  {
    id: "wall-motifs",
    title: "Handcrafted Floral & Lace Display",
    caption: "Real store wall · Display boards of floral appliqués, patches, and scalloped trims",
    src: "/assets/aistudio/image_607b1232.png",
    alt: "Display wall of embroidered floral motifs, patches, and trims at Bombay Embroidery",
  },
  {
    id: "shelf-sequins",
    title: "Metallic Cut-Beads & Storage",
    caption: "Real store counter · Bulk metallic seed beads, gold packets, and embellishment boxes",
    src: "/assets/aistudio/image_88d575a5.png",
    alt: "Wooden shelves stocked with metallic bead packets and storage containers in the shop",
  },
]
