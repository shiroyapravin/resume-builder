export type TemplateCategory = "All" | "Professional" | "Modern" | "Creative" | "Minimal";

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  image: string;
  previewStyle: string;
  badge?: string;
}

export const templatesData: ResumeTemplate[] = [
  {
    id: "classic",
    name: "Classic Professional",
    description: "A timeless, ATS-friendly structure emphasizing chronological experience and clear typography.",
    category: "Professional",
    image: "/templates/classic.png",
    previewStyle: "from-blue-500/10 to-blue-500/20 border-blue-500/30",
    badge: "Most Popular",
  },
  {
    id: "modern",
    name: "Modern Minimal",
    description: "A bold, two-column layout separating contact details from professional history for quick scanning.",
    category: "Modern",
    image: "/templates/modern.png",
    previewStyle: "from-indigo-500/10 to-purple-500/20 border-indigo-500/30",
    badge: "Recommended",
  },
  {
    id: "creative",
    name: "Creative Designer",
    description: "Showcase your personality with vibrant accent colors, distinctive section headers, and graphical skill bars.",
    category: "Creative",
    image: "/templates/creative.png",
    previewStyle: "from-pink-500/10 to-rose-500/20 border-pink-500/30",
    badge: "New",
  },
  {
    id: "tech",
    name: "Tech Professional",
    description: "A compact layout designed specifically to highlight extensive project portfolios and deep technical stacks.",
    category: "Modern",
    image: "/templates/tech.png",
    previewStyle: "from-cyan-500/10 to-blue-500/20 border-cyan-500/30",
  },
  {
    id: "ats",
    name: "ATS Friendly",
    description: "Stripped back aesthetics focusing purely on content. Generous whitespace and sleek un-intrusive lines.",
    category: "Minimal",
    image: "/templates/ats.png",
    previewStyle: "from-gray-500/10 to-slate-500/20 border-gray-500/30",
  },
  {
    id: "elegant",
    name: "Elegant Corporate",
    description: "Highly structured and corporate-ready. Excellent for law, finance, and traditional tech roles.",
    category: "Professional",
    image: "/templates/elegant.png",
    previewStyle: "from-emerald-500/10 to-teal-500/20 border-emerald-500/30",
  },
];
