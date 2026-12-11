import type { Project, Service, ProcessStage, ToolkitCategory } from '../types';

// Project catalogue recovered from the current production deployment; project claims retained as owner-provided content.
export const PROJECTS: Project[] = [
  {
    "id": "yatramind",
    "title": "YatraMind — Travel & Destination Platform",
    "category": "AI-Powered Travel Planning",
    "status": "Live Product",
    "shortDescription": "An AI-powered travel-planning experience focused on destination discovery, itinerary planning, budget research, and local travel exploration.",
    "liveUrl": "https://www.yatramind.app/",
    "visualDirection": "Multi-device travel discovery platform showcasing destination exploration, stays in Pokhara & Kathmandu, flight itineraries, and Himalayan photography. Mockup displays conceptual \"YatraNest\" artwork for portfolio visualization.",
    "tags": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "AI / LLM Integration",
      "REST APIs"
    ],
    "featured": true,
    "problem": "Planning complex travel itineraries across multiple regions often demands juggling dozens of browser tabs, contradictory blog posts, fragmented booking estimates, and unstructured notes.",
    "solution": "Designed and engineered an integrated travel platform that combines intelligent destination exploration, customized day-to-day itinerary sequencing, and local logistical insights into an organized, responsive interface.",
    "roleAndContribution": "Full product architecture, user interface design, front-end engineering, and conversational AI prompt orchestration for travel curation.",
    "verifiedCapabilities": [
      "Interactive itinerary planner with modular day schedules",
      "Context-aware destination discovery and localized recommendations",
      "Adaptive budget and travel preference customization",
      "Modern responsive interface engineered for desktop and mobile travel usage"
    ],
    "verifiedTechStack": [
      "React (Modern Component Architecture)",
      "TypeScript (Strict Type Safety)",
      "Tailwind CSS (Bespoke Design System)",
      "AI / LLM API Integration",
      "Vite & Production Optimization"
    ],
    "designAndTechnicalDecisions": [
      "Clean editorial travel interface prioritizing legibility over noisy ad-heavy layouts.",
      "Modular itinerary data structure allowing travelers to rearrange and tweak itinerary cards with zero layout latency.",
      "Client-side state persistence to preserve travel drafts across sessions."
    ],
    "challengesAndLessons": [
      "Balancing AI-generated output length with structured UI layout constraints to ensure crisp readability.",
      "Optimizing rendering performance for long multi-day itinerary sequences on mobile devices."
    ],
    "disclaimer": "YatraMind is an AI-powered travel-planning platform. The showcase visual features conceptual mockup artwork created for portfolio presentation and displays the conceptual label \"YatraNest\"; the official live application is YatraMind."
  },
  {
    "id": "retail-inventory-platform",
    "title": "Retail & Inventory Management Platform",
    "category": "B2B Business Software",
    "status": "In Development",
    "shortDescription": "A website and React Native app in development for garment retailers, bringing stock, sales and bookkeeping into one workflow.",
    "visualDirection": "Premium garment ecosystem with folded fabrics, retail shelving, packaging, inventory objects, and structured digital components.",
    "tags": [
      "React",
      "TypeScript",
      "React Native",
      "Node.js",
      "Inventory Systems",
      "Tailwind CSS"
    ],
    "featured": true,
    "problem": "Traditional garment wholesalers and merchants frequently rely on physical ledger books, informal messaging for stock checks, and delayed end-of-month reconciliations, leading to inventory discrepancies.",
    "solution": "A specialized digital operations suite structured around fabric variants, wholesale bundle management, credit ledger tracking, and real-time transaction logging.",
    "roleAndContribution": "Core system architect and developer for workflow modeling, database schema planning, and interactive bookkeeping UI prototypes.",
    "verifiedCapabilities": [
      "Structured inventory schema designed for sizes, colors, and fabric batches",
      "Digital ledger workflow for supplier credits and customer debit logs",
      "Streamlined invoice and transaction draft generation",
      "Role-oriented operational views for floor managers and billing staff"
    ],
    "verifiedTechStack": [
      "React & TypeScript for administrative interfaces",
      "Node.js & Express REST architecture",
      "Relational Database Modeling",
      "Tailwind CSS for high-density business layouts"
    ],
    "designAndTechnicalDecisions": [
      "Designed high-density data tables optimized for keyboard navigation and rapid entry.",
      "Explicitly separated active development modules from verified operational prototypes to maintain production clarity."
    ],
    "challengesAndLessons": [
      "Modeling multi-variant garment items without creating cumbersome input requirements for store clerks.",
      "Designing audit trails that mirror established real-world commercial trading practices."
    ],
    "disclaimer": "Platform workflow concepts and prototype implementations are currently in active development; commercial enterprise deployment metrics have not been claimed."
  },
  {
    "id": "cutroom",
    "title": "CUTROOM",
    "category": "AI Video Production SaaS",
    "status": "Concept / Prototype",
    "shortDescription": "An AI video-to-shorts product concept focused on simplifying short-form content creation through AI-assisted editing workflows.",
    "visualDirection": "Dark cinematic editing environment with floating video frames, media strips, crop boundaries, and layered glass panels.",
    "tags": [
      "React",
      "TypeScript",
      "AI Video Concepts",
      "Tailwind CSS",
      "Media UI"
    ],
    "featured": true,
    "problem": "Repurposing long-form podcast or educational footage into engaging vertical reels is traditionally tedious, demanding repetitive transcript skimming, speaker reframing, and manual subtitle syncing.",
    "solution": "A specialized web application concept with an intelligent timeline canvas that automates candidate clip detection, 9:16 smart framing preview, and dynamic subtitle typography presets.",
    "roleAndContribution": "Product concept definition, UX/UI prototype architecture, and timeline interaction prototyping in React.",
    "verifiedCapabilities": [
      "Cinematic dark-mode video workspace layout",
      "Visual timeline scrubber with automated clip boundary markers",
      "Aspect ratio reframing preview (16:9 to 9:16 vertical)",
      "Preset-based dynamic caption preview module"
    ],
    "verifiedTechStack": [
      "React & TypeScript",
      "Custom HTML5 Canvas & Video Timeline controls",
      "Tailwind CSS & Glassmorphism architectural styling",
      "Motion for fluid clip transitions"
    ],
    "designAndTechnicalDecisions": [
      "Prioritized a distraction-free dark editing palette (#0D0E0C base) to minimize visual fatigue during media review.",
      "Implemented non-destructive clip markers in client state for instant scrubbing preview."
    ],
    "challengesAndLessons": [
      "Building smooth 60fps timeline scrub feedback in the browser without taxing client memory.",
      "Clear conceptual boundaries between client-side preview controls and backend media rendering pipelines."
    ],
    "disclaimer": "CUTROOM is an interactive product prototype exploring AI media workflows; heavy cloud video transcode infrastructure is represented as conceptual system architecture."
  },
  {
    "id": "nexgoal",
    "title": "NexGoal",
    "category": "Football Media & Creative Branding",
    "status": "Personal Project",
    "shortDescription": "An independent football-media brand focused on football storytelling, sports visuals, and engaging editorial content.",
    "visualDirection": "Premium football editorial imagery with dramatic stadium illumination, dark backgrounds, realistic ball textures, and restrained lime accents.",
    "tags": [
      "Brand Identity",
      "Editorial Direction",
      "Visual Storytelling",
      "Creative Design"
    ],
    "featured": false,
    "problem": "Mainstream sports media often floods supporters with clickbait rumors, disjointed statistics, and loud graphics, drowning out thoughtful tactical storytelling and dramatic athletic narratives.",
    "solution": "A refined football editorial brand identity pairing cinematic sports photography, tactical breakdowns, and bold typographic treatments.",
    "roleAndContribution": "Founder, creative director, visual storyteller, and content architect.",
    "verifiedCapabilities": [
      "Curated editorial storytelling on major European football fixtures and tactical evolutions",
      "Bespoke visual graphic direction utilizing dramatic lighting and minimalist typography",
      "Audience engagement frameworks for modern sports enthusiasts"
    ],
    "verifiedTechStack": [
      "Creative Graphic Direction",
      "Editorial Publishing Frameworks",
      "Brand Identity Systems",
      "Digital Typography & Visual Layout"
    ],
    "designAndTechnicalDecisions": [
      "Adhered strictly to an architectural, high-contrast visual tone that elevates football beyond standard tabloid coverage.",
      "Developed cohesive typographic templates ensuring immediate recognition across publishing channels."
    ],
    "challengesAndLessons": [
      "Maintaining editorial consistency and high visual polish under fast-moving matchday news cycles."
    ],
    "disclaimer": "NexGoal is presented as an independent creative brand and sports editorial storytelling initiative; no dedicated standalone web application is claimed."
  },
  {
    "id": "retail-pos",
    "title": "Retail POS & Inventory Management System",
    "category": "Retail Operations Software",
    "status": "Personal Project",
    "shortDescription": "A web-based point-of-sale and inventory platform tailored for retail store and dealership operations — managing multi-category stock, SKU lookups, and counter checkout workflows.",
    "visualDirection": "Retail store and dealership counter operations with stock bins, SKU barcodes, inventory categories, and streamlined checkout interfaces. Mockup displays conceptual \"BuildStock\" branding for portfolio visualization.",
    "tags": [
      "React",
      "TypeScript",
      "Node.js",
      "Inventory Systems",
      "Counter POS Workflows"
    ],
    "featured": false,
    "problem": "Independent retail stores and dealerships operate in fast-paced environments with high SKU counts where manual paper registers lead to checkout delays and inaccurate stock tracking.",
    "solution": "Engineered a web-based point-of-sale and inventory platform featuring fast SKU lookup, stock quantity tracking, transaction logging, and streamlined counter checkout.",
    "roleAndContribution": "Full system design and implementation — conducted workflow discovery in dealership operations to build an intuitive, low-latency counter POS interface.",
    "verifiedCapabilities": [
      "Fast-lookup counter checkout and item search for dense retail inventories",
      "Inventory stock tracking and threshold alerts for restocking",
      "Sales transaction logging and receipt draft generation",
      "Daily register reconciliation summaries and counter drawer logs"
    ],
    "verifiedTechStack": [
      "React & TypeScript for fast counter UI",
      "Express.js backend services",
      "Structured relational database schema for retail inventory items",
      "Tailwind CSS designed for high-visibility terminal use"
    ],
    "designAndTechnicalDecisions": [
      "Streamlined checkout flow requiring minimal keystrokes to serve counter retail customers swiftly.",
      "Organized high-density inventory tables with instant filtering to prevent counter bottlenecks."
    ],
    "challengesAndLessons": [
      "Managing multi-category SKU classifications and inventory variations reliably.",
      "Structuring reliable local state resilience during peak counter checkout hours."
    ],
    "disclaimer": "This software was built for retail dealership and counter sales operations. The visual presentation utilizes conceptual mockup branding (\"BuildStock\") for portfolio visualization purposes; unverified specialized features such as custom automated tinting formulations or contractor credit accounts are not claimed."
  },
  {
    "id": "dubai-cleaning",
    "title": "Dubai Cleaning Service Website",
    "category": "Client Website",
    "status": "Client Work",
    "shortDescription": "A professional website project for a premier cleaning-service business based in Dubai.",
    "visualDirection": "Responsive web experience featuring residential and commercial service catalogs, booking inquiry flows, and service tier overviews. Mockup displays conceptual \"CleanDubai\" branding for portfolio presentation.",
    "tags": [
      "Modern Web Architecture",
      "Responsive Design",
      "HTML5 / CSS3",
      "React"
    ],
    "featured": false,
    "problem": "A cleaning and maintenance firm in Dubai required a modern digital presence to present their residential and commercial service standards while streamlining booking inquiries.",
    "solution": "Designed and developed an elegant, conversion-focused responsive website highlighting service packages, verified safety standards, and direct client inquiry forms.",
    "roleAndContribution": "Front-end web development, responsive layout implementation, booking CTA optimization, and performance tuning.",
    "verifiedCapabilities": [
      "Responsive multi-device layout tailored for mobile bookings and desktop inquiries",
      "Structured service catalog outlining residential, commercial, and move-in deep cleans",
      "Accessible inquiry workflows with direct messaging and contact pathways",
      "Optimized asset delivery for swift load times in UAE and international regions"
    ],
    "verifiedTechStack": [
      "Responsive Web Architecture",
      "Semantic HTML5 & Modern CSS3",
      "JavaScript / React Component Architecture",
      "Performance & Mobile Optimization"
    ],
    "designAndTechnicalDecisions": [
      "Adopted an airy, architectural visual direction with clean typography to inspire trust and cleanliness.",
      "Engineered one-tap contact pathways catering to dominant regional mobile communication habits."
    ],
    "challengesAndLessons": [
      "Ensuring rapid mobile performance across variable mobile carrier networks.",
      "Structuring service options clearly so users could distinguish between residential and commercial offerings within seconds."
    ],
    "disclaimer": "The website was engineered for a professional cleaning service firm operating in Dubai. In accordance with client privacy agreements, proprietary business metrics, client identities, and live production URLs remain confidential. The visual presentation features conceptual mockup branding (\"CleanDubai\") created for portfolio visualization rather than client production screenshots."
  },
  {
    "id": "astrology-app",
    "title": "Astrology App",
    "category": "Academic Application",
    "status": "Academic Project",
    "shortDescription": "A second-year academic astrology application exploring celestial mechanics, birth charts, and planetary calculation experiences.",
    "visualDirection": "Dark astronomical celestial workspace, birth chart representations, transit positions, and horoscope readings. Mockup displays conceptual \"Celestara\" branding for portfolio presentation.",
    "tags": [
      "Mobile & Web UI",
      "Object-Oriented Programming",
      "Application Architecture"
    ],
    "featured": false,
    "problem": "Academic assignment challenging students to design an interactive data-driven application featuring user profiling, date-based calculations, and dynamic content rendering.",
    "solution": "Developed an astrology-themed digital application that computes zodiac attributes, horoscope readings, and astrological chart representations based on birth input parameters.",
    "roleAndContribution": "Second-year software engineering coursework: UI design, calculation logic, and data structuring.",
    "verifiedCapabilities": [
      "Date-of-birth zodiac calculation engine",
      "Dynamic horoscope profile viewer",
      "Dark celestial-themed interface with intuitive card navigation"
    ],
    "verifiedTechStack": [
      "Application Development & UI Frameworks",
      "Object-Oriented Programming (OOP) Principles",
      "UI/UX Layout Architecture",
      "Data Modeling"
    ],
    "designAndTechnicalDecisions": [
      "Utilized an immersive celestial palette to match thematic expectations without compromising legibility.",
      "Separated astronomical mathematical calculation logic from display components."
    ],
    "challengesAndLessons": [
      "Handling boundary dates and leap years correctly in zodiac range calculations.",
      "Building confidence with modular component architecture and user input validation."
    ],
    "disclaimer": "This is an independent academic project developed during the second year of bachelor studies, exploring algorithmic zodiac calculations and interactive chart displays. The branding \"Celestara\" shown in the mockup is conceptual artwork created for portfolio visualization, with no affiliation to Bahun.com or third-party commercial astrological portals."
  },
  {
    "id": "medivault-ai",
    "title": "MediVault AI",
    "category": "Final-Year Academic Prototype",
    "status": "Academic Prototype",
    "shortDescription": "A personal healthcare-assistance prototype exploring organized medical records, AI-assisted explanations of reports, reminders, and controlled family sharing.",
    "visualDirection": "Calm healthcare technology, abstract document layers, subtle geometric security motifs, and premium transparent panels.",
    "tags": [
      "React",
      "TypeScript",
      "AI Integration",
      "Healthcare UX Prototype",
      "REST APIs"
    ],
    "featured": true,
    "problem": "Patients and caregivers frequently struggle to interpret dense medical lab reports, track disparate medication schedules across multiple doctors, and securely share records with family members during consultations.",
    "solution": "An academic prototype exploring patient-centric health record organization, plain-language AI report breakdowns, medication reminders, and permission-scoped profile sharing.",
    "roleAndContribution": "Final-year bachelor project: concept modeling, UI/UX architecture, frontend engineering, and LLM prompt design for layman explanation prototypes.",
    "verifiedCapabilities": [
      "Document repository layout for lab results, prescriptions, and imaging reports",
      "Exploratory AI summary assistant demonstrating plain-language explanations of complex terminology",
      "Medication reminder scheduling schedule prototype",
      "Granular permission model prototype for family/caregiver record access"
    ],
    "verifiedTechStack": [
      "React & TypeScript",
      "Tailwind CSS for structured medical UI",
      "AI / LLM API integration for experimental medical text simplification",
      "RESTful architecture concepts"
    ],
    "designAndTechnicalDecisions": [
      "Adopted a calm, sober aesthetic avoiding clinical coldness while maintaining total clarity and readability.",
      "Designed prominent disclaimer banners emphasizing that AI summaries are educational aids, not clinical diagnostics."
    ],
    "challengesAndLessons": [
      "Designing strict user-facing guardrails to clearly distinguish assistive informational summaries from formal medical diagnoses.",
      "Structuring sensitive record metadata with privacy-conscious schema patterns."
    ],
    "disclaimer": "MediVault AI is an academic research prototype developed as part of final-year undergraduate work. It has NOT been clinically validated, does NOT offer medical diagnosis or treatment advice, is NOT deployed for clinical use or patient care, and does NOT claim compliance with certified medical device security regulations."
  },
  {
    "id": "forma",
    "title": "Forma — Personal Budget Planner",
    "category": "Personal Finance & Business Tools",
    "status": "Concept / Prototype",
    "featured": false,
    "shortDescription": "An ADHD-focused budgeting demo that brings income, expenses, bills, savings goals, debt, and spending envelopes into one calmer daily view.",
    "visualDirection": "Conceptual budgeting interface with illustrative sample figures; not a screenshot of private financial data.",
    "tags": [
      "Local-first",
      "Personal Finance",
      "Responsive Web"
    ],
    "problem": "Budgeting can become overwhelming when bills, daily spending, and future commitments are scattered across separate tools.",
    "solution": "A focused personal finance workspace for tracking spending and planning upcoming commitments, with a Safe-to-Spend overview and local data storage.",
    "roleAndContribution": "Product design and development, budgeting workflows, responsive interface, and local data persistence with AI-assisted implementation.",
    "verifiedCapabilities": [
      "Income and expense tracking",
      "Recurring bills and paycheck forecasting",
      "Savings goals, debt tracking, and spending envelopes",
      "Local autosave and downloadable backup / restore workflows"
    ],
    "verifiedTechStack": [
      "Browser-based web application",
      "Local device storage",
      "Responsive interface"
    ],
    "designAndTechnicalDecisions": [
      "Prioritize a daily overview to reduce the number of decisions needed to check a budget.",
      "Make the main budgeting experience usable without mandatory account registration."
    ],
    "challengesAndLessons": [
      "Communicating Safe-to-Spend calculations clearly without hiding upcoming commitments.",
      "Making backup and recovery understandable for users managing their own device data."
    ],
    "disclaimer": "Forma is presented as a demo / prototype. Public demo access is withheld. Portfolio artwork is conceptual and contains illustrative sample figures; no private financial data is shown. Synchronization and security are not independently audited."
  }
];

export const SERVICES: Service[] = [
  {
    number: '01',
    title: 'Full-Stack Web Development',
    subtitle: 'From responsive interfaces to backend APIs',
    outcome: 'From responsive interfaces to backend APIs, I build digital products designed around clear business requirements.',
    description: 'From responsive interfaces to backend APIs, I build digital products designed around clear business requirements.',
    capabilities: [
      'Responsive web applications',
      'API development and integration',
      'Business dashboards and workflow tools',
      'Database-backed applications'
    ],
    workflow: 'Requirements breakdown → schema & API architecture → modular component build → end-to-end testing & deployment.',
    deliverables: [
      'Responsive web applications',
      'API development and integration',
      'Business dashboards and workflow tools',
      'Database-backed applications'
    ]
  },
  {
    number: '02',
    title: 'Mobile App Development',
    subtitle: 'Cross-platform mobile applications centered on real users',
    outcome: 'Mobile-first product experiences designed around real user needs, responsive touch interactions, and offline-capable data workflows.',
    description: 'Mobile-first product experiences designed around real user needs, responsive touch interactions, and offline-capable data workflows.',
    capabilities: [
      'Cross-platform mobile applications',
      'Touch micro-interactions and intuitive navigation',
      'Client-side caching & state persistence',
      'Mobile-first responsive design systems'
    ],
    workflow: 'User journey mapping → touch-first interface design → local state architecture → device testing & polish.',
    deliverables: [
      'Cross-platform mobile applications',
      'Touch micro-interactions and intuitive navigation',
      'Client-side caching & state persistence',
      'Mobile-first responsive design systems'
    ]
  },
  {
    number: '03',
    title: 'AI-Powered Products',
    subtitle: 'Practical intelligence that drives workflows',
    outcome: 'Practical AI-assisted experiences that help users discover information, automate workflows, and interact with products more intelligently without gimmickry.',
    description: 'Practical AI-assisted experiences that help users discover information, automate workflows, and interact with products more intelligently without gimmickry.',
    capabilities: [
      'LLM API integration and prompt workflows',
      'Conversational interfaces with structured output',
      'Contextual search and content synthesis tools',
      'AI UX guardrails, fallbacks, and error handling'
    ],
    workflow: 'Task scope definition → prompt & schema engineering → UI guardrails & feedback loops → real-usage evaluation.',
    deliverables: [
      'LLM API integration and prompt workflows',
      'Conversational interfaces with structured output',
      'Contextual search and content synthesis tools',
      'AI UX guardrails, fallbacks, and error handling'
    ]
  },
  {
    number: '04',
    title: 'Business Software & SaaS',
    subtitle: 'Operational systems that eliminate friction',
    outcome: 'Tailored software for operational workflows, inventory systems, business processes, and SaaS product ideas engineered for durability.',
    description: 'Tailored software for operational workflows, inventory systems, business processes, and SaaS product ideas engineered for durability.',
    capabilities: [
      'Internal portals and business operational tools',
      'Inventory, POS, and transaction workflows',
      'Role-based access and data audit trails',
      'Dense data tables and high-efficiency forms'
    ],
    workflow: 'Operational requirements review → data model design → high-density UI implementation → iterative user feedback.',
    deliverables: [
      'Internal portals and business operational tools',
      'Inventory, POS, and transaction workflows',
      'Role-based access and data audit trails',
      'Dense data tables and high-efficiency forms'
    ]
  }
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Clarify the problem, users, and requirements.'
  },
  {
    number: '02',
    title: 'Design',
    description: 'Plan the experience, structure, and technical approach.'
  },
  {
    number: '03',
    title: 'Build',
    description: 'Develop and integrate the necessary components.'
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Test, improve, and prepare the product for use.'
  }
];

export const TOOLKIT_CATEGORIES: ToolkitCategory[] = [
  {
    category: 'Frontend Engineering',
    description: 'Engineering resilient, accessible, and fast client-side applications.',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'JavaScript (ESNext)' },
      { name: 'HTML5 & Semantic Web' },
      { name: 'Tailwind CSS' },
      { name: 'Modern CSS & Flexbox/Grid' },
      { name: 'Motion for React' }
    ]
  },
  {
    category: 'Backend & APIs',
    description: 'Constructing pragmatic server endpoints and structured service communication.',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'RESTful API Design' },
      { name: 'JSON Data Architecture' },
      { name: 'CORS & Auth Flow Patterns' }
    ]
  },
  {
    category: 'Databases & State',
    description: 'Structuring reliable data models and client-server synchronization.',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Local Storage & Offline Caching' },
      { name: 'Schema Design & Data Validation' }
    ]
  },
  {
    category: 'AI & Developer Tooling',
    description: 'Harnessing intelligent APIs, modern bundling, and systematic version control.',
    skills: [
      { name: 'OpenAI API / LLM Integrations' },
      { name: 'Prompt Architecture' },
      { name: 'Git & GitHub' },
      { name: 'Vite' },
      { name: 'Postman & API Testing' }
    ]
  }
];
