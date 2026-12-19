export interface ProjectItem {
  _id?: string;
  title: string;
  desc: string;
  longDesc: string;
  img: string;
  link: string;
  isLatest?: boolean;
  category: string;
  tags: string[];
  order?: number;
}

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    title: "CareSync - Verified Doctor Booking & Telehealth Platform",
    desc: "A role-based telehealth platform for BMDC-verified doctor appointment booking, 15-min atomic slot holds, Stripe payments, and AI-powered health assistance.",
    longDesc:
      "CareSync is a full-stack role-based telehealth platform built for Bangladesh, enabling patients to search BMDC-verified specialists, compare consultation fees, lock real-time slots with 15-minute atomic holds, complete server-verified Stripe checkouts, and receive digital prescriptions and PDF receipts alongside an integrated AI Health Assistant.",
    img: "/project-9.png",
    link: "https://caresync-liveside.vercel.app",
    isLatest: true,
    category: "Full Stack Telehealth",
    tags: ["Next.js", "TypeScript", "Node.js", "Stripe", "AI Assistant"],
    order: 1,
  },
  {
    title: "JapChat - Real-Time Online Messenger",
    desc: "A modern real-time online chatting platform designed to make communication simple, fast, and seamless with a clean responsive interface.",
    longDesc:
      "JapChat is a real-time messaging web application built to deliver fast, seamless communication. Users can register, authenticate securely, connect with friends, and exchange instant messages through a clean, responsive, and modern user interface.",
    img: "/project-10.jpg",
    link: "https://japchat.vercel.app",
    isLatest: true,
    category: "Real-Time Messaging",
    tags: ["Next.js", "React", "Real-Time Chat", "Tailwind CSS"],
    order: 2,
  },
  {
    title: "Zaraz.app - Daraz Inspired E-Commerce Platform",
    desc: "A modern, high-performance Bangladeshi e-commerce shopping platform featuring brand authentic stores, coupon discounts, and instant express delivery.",
    longDesc:
      "Zaraz.app is a full-scale e-commerce web platform inspired by Daraz, built with React, Next.js, and Tailwind CSS. It delivers a fast, seamless shopping experience featuring official brand store showcases, interactive category browsing, voucher discounts (ZARAZ100), product filters, cart management, and real-time order tracking.",
    img: "/project-6.jpg",
    link: "https://zaraz-shopping.vercel.app",
    isLatest: true,
    category: "Full Stack E-Commerce",
    tags: ["Next.js", "React", "Tailwind CSS", "MongoDB"],
    order: 3,
  },
  {
    title: "Zaraz Admin Panel - Backend Administrator Portal",
    desc: "A mission-control administrator portal and backend monitoring system with real-time server telemetry, MongoDB Atlas sync, and product management.",
    longDesc:
      "Zaraz Admin Panel is a dedicated backend control center for the Zaraz e-commerce ecosystem, powered by Node.js, Express, and MongoDB Atlas. Features live server telemetry (CPU/RAM metrics, event loop latency), instant revalidation, two-way database synchronization, catalog DB and auth vault monitoring, active node cluster oversight, and comprehensive order logistics tracking.",
    img: "/project-7.jpg",
    link: "https://zaraz-server30.vercel.app",
    isLatest: true,
    category: "Backend & Admin Portal",
    tags: ["Node.js", "Express", "MongoDB Atlas", "Vercel"],
    order: 4,
  },
  {
    title: "WedPlan - Luxury Wedding Planning Portal",
    desc: "An all-in-one role-based wedding marketplace connecting couples with verified wedding venues, photographers, florists, and stylists.",
    longDesc:
      "WedPlan is a modern role-based wedding ecosystem and marketplace built with Next.js (App Router, TypeScript), Tailwind CSS, and Framer Motion. It enables couples to discover, compare, and book verified wedding services, while providing specialized dashboards for Customers, Vendors, and Administrators, complete with direct vendor messaging and verified booking workflows.",
    img: "/project-8.jpg",
    link: "https://wedplan-a09.vercel.app",
    isLatest: false,
    category: "Role-Based Marketplace",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    order: 5,
  },
  {
    title: "FavBook - Online Library",
    desc: "A modern library management web app featuring atomic book borrowing with zero-stock safeguards, in-browser image optimization, and secure multi-provider authentication.",
    longDesc:
      "FavBook is a full-stack digital library platform built with Next.js 16, Express, and MongoDB Atlas, featuring real-time copy tracking, atomic loan management ($inc), and Google/GitHub OAuth.",
    img: "/project-5.png",
    link: "https://favbook-a08.vercel.app/",
    isLatest: false,
    category: "Digital Library",
    tags: ["Next.js 16", "Express", "MongoDB Atlas", "OAuth"],
    order: 6,
  },
  {
    title: "Bazar Dor - Daily Commodity Price Tracker",
    desc: "A modern full-stack web application for monitoring daily essential commodity prices, market-wise rates, and live percentage changes.",
    longDesc:
      "Bazar Dor is a modern full-stack commodity price tracking application built with Next.js, Better Auth, and MongoDB. It empowers users to explore minimum, maximum, and average rates of everyday commodities across major division markets in Bangladesh, featuring live price ticker marquee, division-wise filters, and secure authentication.",
    img: "/project-4.png",
    link: "https://bazardor-a07.vercel.app/",
    isLatest: false,
    category: "Real-Time Market Tracker",
    tags: ["Next.js", "Better Auth", "MongoDB", "Real-Time API"],
    order: 7,
  },
  {
    title: "FitTrack - Modern Fitness & Workout Logging",
    desc: "A modern, sleek fitness management web application for logging workouts, tracking exercise sets, and planning routines.",
    longDesc:
      "FitTrack is a modern and sleek fitness management web application built with Next.js and Tailwind CSS. It empowers fitness enthusiasts to plan custom workout routines, meticulously log exercise sets, and track workout progress through an interactive visual library.",
    img: "/project-3.png",
    link: "https://fitlog-a06.vercel.app/",
    isLatest: false,
    category: "Health & Fitness",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    order: 8,
  },
  {
    title: "Dev-Stack - Tech Stack Builder",
    desc: "A modern, scalable web development stack leveraging React for component-driven interfaces, Tailwind CSS and DaisyUI for responsive styling.",
    longDesc:
      "The Dev Stack Builder application is constructed using a robust and production-ready modern web stack designed for optimal developer experience and user performance. At its core, React drives a modular, component-based UI architecture, ensuring seamless dynamic rendering and state management. Styling is handled via Tailwind CSS alongside DaisyUI.",
    img: "/project-2.png",
    link: "https://dev-stack-silk.vercel.app/",
    isLatest: false,
    category: "Developer Tool",
    tags: ["React", "Tailwind CSS", "DaisyUI"],
    order: 9,
  },
  {
    title: "Portfolio Website",
    desc: "A responsive personal portfolio website built with HTML, CSS, JavaScript, and TypeScript.",
    longDesc:
      "A personal responsive developer portfolio built with Next.js, TypeScript, and Tailwind CSS. Features interactive modern UI components, sleek dark mode aesthetics, and dynamic showcase sections.",
    img: "/project-1.png",
    link: "https://webjonathan.netlify.app/",
    isLatest: false,
    category: "Personal Portfolio",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    order: 10,
  },
];
