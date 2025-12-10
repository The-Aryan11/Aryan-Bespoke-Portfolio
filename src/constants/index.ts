// src/constants/index.ts (Corrected Full Content)

import { Monitor, User, Rocket, Code, PenTool } from "lucide-react";

// NEW: WhatsApp Contact Details
export const WHATSAPP_NUMBER = "+916203267450";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`;

export const NAV_LINKS = [
  { label: "Process", href: "#process" },
  { label: "Work", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
];

export const SERVICES = [
  {
    title: "The Essential",
    price: "₹1,999",
    description: "For students & fresh graduates entering the market.",
    features: [
      "Single Page Digital Resume",
      "Mobile Responsive Design",
      "WhatsApp Direct Button",
      "Hosted on Vercel (Fast)",
    ],
    isPopular: false,
  },
  {
    title: "The Professional",
    price: "₹4,999",
    description: "For engineers & creatives showcasing serious work.",
    features: [
      "3-Page Custom Architecture",
      "Project Gallery (Up to 5)",
      "Contact Form Integration",
      "Social Media Hub",
      "Basic SEO Setup",
    ],
    isPopular: true,
  },
  {
    title: "The Executive",
    price: "₹7,999",
    description: "The complete brand overhaul for senior leaders.",
    features: [
      "Premium Dark Mode Experience",
      "Advanced SEO & Analytics",
      "Blog/Articles Section",
      "Custom Domain Setup",
      "Priority 24/7 Support",
    ],
    isPopular: false,
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "FinTech Dashboard",
    category: "Finance / React",
    description: "A high-performance dashboard for tracking real-time crypto assets.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop", 
    link: "#",
  },
  {
    id: 2,
    title: "Luxe Real Estate",
    category: "Design / UX",
    description: "Immersive property showcase with 3D virtual tours.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    link: "#",
  },
  {
    id: 3,
    title: "AI SaaS Interface",
    category: "Artificial Intelligence",
    description: "Clean, dark-mode interface for a generative AI startup.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop",
    link: "#",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "Software Engineer",
    text: "Aryan transformed my chaotic GitHub into a sleek portfolio. I got 3 interviews the week I launched it.",
  },
  {
    name: "Rahul Mehta",
    role: "Product Manager",
    text: "The 'Executive' package is worth every rupee. It looks more professional than my actual company's website.",
  },
  {
    name: "David Kim",
    role: "UX Designer",
    text: "Fast, responsive, and aesthetically perfect. Aryan understands modern design.",
  },
];

export const TECH_STACK = [
  { name: "React", icon: Code },
  { name: "Next.js", icon: Rocket },
  { name: "Tailwind", icon: PenTool },
  { name: "Node.js", icon: Monitor },
  { name: "Framer", icon: User },
];