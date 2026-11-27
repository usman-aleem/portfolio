// ─────────────────────────────────────────────────────────────
//  PROJECTS — add / edit freely.
//  • image: optional screenshot path from /public, e.g. "/projects/azu-wear.png"
//           (when empty, an animated browser mock is shown instead)
//  • featured: true shows the project as a big case-study card in "Work";
//    featured projects also use `metrics` and `features`.
//  • stack / highlights: update these to match what you actually used.
// ─────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: "azu-wear",
    title: "AZU Wear's",
    category: "E-commerce",
    tagline: "A modern online clothing storefront.",
    description:
      "A clean, fast fashion storefront designed around browsing: a clear product catalogue, confident typography and a layout that feels just as good on a phone as on a desktop.",
    highlights: ["Product catalogue", "Responsive layout", "Deployed on Vercel"],
    stack: ["Responsive UI", "Vercel"],
    featured: true,
    metrics: [
      { value: "Live", label: "Status" },
      { value: "Vercel", label: "Hosting" },
      { value: "Web", label: "Platform" },
    ],
    features: [
      { label: "Catalogue-first browsing", detail: "Products sit front and centre with clean imagery and typography so shoppers find what they want fast." },
      { label: "Mobile-first layout", detail: "Designed for phones first, then scaled up so it feels natural on tablets and desktops." },
      { label: "Fast global hosting", detail: "Deployed on Vercel's edge network for quick loads and instant updates." },
    ],
    liveUrl: "https://azu-wear-store.vercel.app/",
    displayUrl: "azu-wear-store.vercel.app",
    image: "",
    accent: "from-brand-violet/30 to-brand-cyan/20",
    widgets: ["Catalogue", "Cart", "Checkout"],
  },
  {
    id: "crochet-by-urooj",
    title: "Crochet By Urooj",
    category: "Brand website",
    tagline: "A warm home for handmade crochet creations.",
    description:
      "A gallery-first website for a handmade crochet brand — soft visuals, easy browsing and a simple way for customers to see the work and get in touch.",
    highlights: ["Gallery-first design", "Mobile friendly", "Hosted on Firebase"],
    stack: ["Responsive UI", "Firebase Hosting"],
    liveUrl: "https://crochet-by-urooj.web.app/",
    displayUrl: "crochet-by-urooj.web.app",
    image: "",
    accent: "from-brand-rose/30 to-brand-gold/20",
    widgets: ["Gallery", "Collections", "Contact"],
  },
  {
    id: "roz-hisab",
    title: "Roz Hisab",
    category: "Productivity app",
    tagline: "Your daily accounts, simple and organised.",
    description:
      "A daily accounts tracker (\"roz hisab\" means everyday account) that makes it easy to record and review day-to-day income and expenses without spreadsheet headaches.",
    highlights: ["Daily records", "Simple, quick entry", "Hosted on Firebase"],
    stack: ["Web App", "Firebase Hosting"],
    featured: true,
    metrics: [
      { value: "Live", label: "Status" },
      { value: "Firebase", label: "Hosting" },
      { value: "Web", label: "Platform" },
    ],
    features: [
      { label: "Quick daily entry", detail: "Add income and expenses in seconds so the habit actually sticks." },
      { label: "Clear summaries", detail: "See where the money went at a glance instead of digging through notebooks." },
      { label: "Always available", detail: "Hosted on Firebase, so your accounts are a tap away on any device." },
    ],
    liveUrl: "https://roz-hisab-c7e71.web.app/",
    displayUrl: "roz-hisab-c7e71.web.app",
    image: "",
    accent: "from-brand-mint/25 to-brand-cyan/20",
    widgets: ["Income", "Expenses", "Summary"],
  },
  {
    id: "fastwrite",
    title: "FastWrite",
    category: "Web tool",
    tagline: "Write faster, with nothing in the way.",
    description:
      "A lightweight writing tool built around speed and focus — a distraction-free interface that gets out of your way so the words come first.",
    highlights: ["Distraction-free UI", "Instant to use", "Deployed on Vercel"],
    stack: ["Web App", "Vercel"],
    liveUrl: "https://fastwrite-indol.vercel.app/",
    displayUrl: "fastwrite-indol.vercel.app",
    image: "",
    accent: "from-brand-indigo/30 to-brand-violet/20",
    widgets: ["Editor", "Focus", "Export"],
  },
];
