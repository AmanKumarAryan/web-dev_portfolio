export type Service = {
  title: string;
  description: string;
  points: string[];
  icon: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type Plan = {
  name: string;
  price: string;
  highlight?: boolean;
  features: string[];
  cta: string;
};

export const site = {
  brand: "Bloom Web Studio",
  role: "Web Developer for Local Businesses",
  tagline:
    "Ink & Bloom — websites with crafted motion for local businesses.",
  hero: {
    eyebrow: "Freelance Web Developer · Mumbai",
    headline: "The wind turns the page. Your site begins to bloom.",
    sub: "I design bright, animation-rich websites for clinics, cafes, spas and shops — calm, fast, mobile-first pages that help local businesses grow.",
    ctaPrimary: { label: "Begin the bloom", href: "#contact" },
    ctaSecondary: { label: "WhatsApp me", href: "https://wa.me/919155165504" },
    scrollCue: "scroll, and the petals let go",
  },
  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
  chapters: {
    toWork: "one breath of spring, loosened from the branch at a time",
    toServices: "small branches, each reaching toward the light",
    toProcess: "every site grows from a single seed of ink",
    toPricing: "honest pricing, like the first warm day of the season",
    toContact: "let us plant something that will bloom for years",
  },
  services: [
    {
      title: "Business Website",
      description:
        "A warm, trustworthy site that explains your services and earns trust.",
      points: ["Up to 5 pages", "Mobile-first", "Contact & map", "Basic SEO"],
      icon: "ph:tree-structure",
    },
    {
      title: "Landing Page",
      description:
        "A focused page for one offer, campaign, service or event.",
      points: ["Clear offer", "Fast load", "WhatsApp CTA", "Smooth motion"],
      icon: "ph:flower-lotus",
    },
    {
      title: "Redesign",
      description:
        "Modernise an outdated site with cleaner design and smoother UX.",
      points: ["New layout", "Speed fix", "Keep SEO", "Better UX"],
      icon: "ph:paint-brush-broad",
    },
    {
      title: "Care Plan",
      description:
        "Ongoing updates, backups and small fixes so your site keeps blooming.",
      points: ["Monthly updates", "Backups", "Uptime watch", "Priority help"],
      icon: "ph:leaf",
    },
  ] as Service[],
  work: [
    {
      title: "Pearl Dental Studio",
      niche: "Dentistry · Bandra",
      note: "Live demo — before/after slider, 3D scan & booking form.",
      href: "https://dental-demo-orpin.vercel.app/",
      image: "/work/dental.png",
    },
    {
      title: "Saffron & Steam",
      niche: "Cafe · Bandra",
      note: "Live animated café demo — interactive brew lab & 3D cup.",
      href: "https://caffe-demo.vercel.app/",
      image: "/work/cafe.png",
    },
    {
      title: "Aanya Spa & Wellness",
      niche: "Spa · Juhu",
      note: "Live demo — treatments, rituals & WhatsApp booking.",
      href: "https://spa-demo-lyart.vercel.app/",
      image: "/work/spa.png",
    },
    {
      title: "MonochromeHQ",
      niche: "SaaS Platform",
      note: "Black & white product landing — dashboard mock, ROI calculator, integrations.",
      href: "https://github.com/AmanKumarAryan/showcase-saas",
      image: "/work/monochrome.svg",
    },
    {
      title: "System Zero",
      niche: "AI / Cybersecurity",
      note: "Editorial security site — live scan terminal, attack map, risk gauge.",
      href: "https://github.com/AmanKumarAryan/showcase-ai",
      image: "/work/systemzero.svg",
    },
  ],
  process: [
    {
      step: "01",
      title: "Discovery",
      description:
        "We talk about your business, your customers, and what bloom looks like for you.",
    },
    {
      step: "02",
      title: "Free demo",
      description:
        "I sketch a small animated preview so you feel the result before paying a rupee.",
    },
    {
      step: "03",
      title: "Build & launch",
      description:
        "Final design, content, responsive polish and go-live. You own everything.",
    },
    {
      step: "04",
      title: "Aftercare",
      description:
        "Updates, fixes and growth help keep your site in full bloom.",
    },
  ] as ProcessStep[],
  pricing: [
    {
      name: "Seedling",
      price: "₹9,999",
      features: [
        "1-page website",
        "Mobile responsive",
        "Contact form",
        "1 revision round",
        "Go-live help",
      ],
      cta: "Choose Seedling",
    },
    {
      name: "Bloom",
      price: "₹19,999",
      highlight: true,
      features: [
        "Up to 5 pages",
        "WhatsApp integration",
        "Blog / news section",
        "Basic SEO setup",
        "2 revision rounds",
        "Domain + hosting (year 1)",
      ],
      cta: "Choose Bloom",
    },
    {
      name: "Garden",
      price: "₹34,999",
      features: [
        "Up to 10 pages",
        "Custom animations",
        "CMS you can edit",
        "Advanced SEO",
        "Priority support",
        "Domain + hosting (year 1)",
      ],
      cta: "Choose Garden",
    },
  ] as Plan[],
  contact: {
    whatsapp: "https://wa.me/919155165504",
    email: "amankumararyan.dev@gmail.com",
    note: "Tell me your business and I will send a free demo within 48 hours.",
  },
};
