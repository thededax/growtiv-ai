export type ProjectCategory = 'websites-software' | 'fitness-wellness' | 'salons-wellness' | 'cafes-dining';
export type ProjectType = 'Client Project';

export interface ProjectWalkthroughItem {
  id: string;
  image: string;
  width: number;
  height: number;
  badge: string;
  stepNumber: string;
  title: string;
  description: string;
  howItWorks: string;
  businessBenefit: string;
  keyFeatures: string[];
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: ProjectCategory;
  projectType: ProjectType;
  badge: string;
  industry: string;
  summary: string;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: string[];
  features: string[];
  heroDimensions: { width: number; height: number };
  galleryDimensions: Array<{ width: number; height: number }>;
  images: {
    hero: string;
    gallery: string[];
    walkthrough?: ProjectWalkthroughItem[];
  };
  demoUrl: string;
  relatedServiceAnchor: string;
  clientContext?: string;
  workPageOnly?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'elite-fitness',
    number: '01',
    title: 'Elite Fitness & Zumba Sanctuary',
    seoTitle: 'Elite Fitness & Zumba Case Study',
    seoDescription:
      'Full-stack gym management platform, landing page, and touchless QR turnstile check-in system built for Elite Fitness in Bhagalpur.',
    category: 'fitness-wellness',
    projectType: 'Client Project',
    badge: 'Gym Management & Attendance Architecture',
    industry: 'Elite Strength Training, Zumba & Facility Operations',
    summary:
      'A full-stack gym management platform, high-conversion landing page, and automated touchless QR turnstile check-in system built for Bhagalpur’s premier fitness sanctuary.',
    problem:
      'The gym relied on chaotic paper logbooks and manual desk registers. Peak morning and evening crowds queued up at the reception, leading to proxy check-ins, delayed workouts, manual membership renewal tracking, and zero visibility into attendance trends.',
    solution:
      'Engineered a modern web portal and operational command system featuring a touchless turnstile QR check-in engine, a real-time gym owner executive dashboard with instant expiration monitoring, and a dedicated athlete portal tracking workout streaks, routines, and body stats.',
    deliverables: [
      'High-Conversion Hero Landing Experience & Class Timetable',
      'Automated Touchless Entrance QR Poster & Turnstile Scanner',
      'Gym Owner Facility Command Center (Live Operational Metrics)',
      'Member Self-Service Athlete Portal (Streaks, PRs & Weight Log)',
      'Frictionless Member Onboarding with Instant 7-Day Trial Pass',
      'Real-Time Supabase Cloud Database & Timezone-Locked Audits',
    ],
    metrics: [
      '100% Touchless Check-In',
      '2+ Hours Saved Daily',
      'Zero Unpaid Entries',
      'Real-Time Attendance Audit',
    ],
    features: [
      'Permanent high-contrast entrance QR poster enabling instantaneous turnstile check-ins via member smartphone cameras',
      'Facility Command Center displaying registered profiles, active passes, 7-day expiring memberships, and turnstile audit feeds',
      'Server-side duplicate prevention (1 check-in/day) and automated rejection for expired or suspended memberships',
      'Member Athlete Portal featuring active pass countdown, consecutive workout streaks, weight metrics, and personal record alerts',
      'Fast digital onboarding flow that grants new members an immediate 7-day trial pass for entrance turnstile scanning',
    ],
    heroDimensions: { width: 1024, height: 532 },
    galleryDimensions: [
      { width: 1024, height: 532 },
      { width: 1024, height: 529 },
      { width: 1024, height: 529 },
      { width: 1024, height: 529 },
      { width: 1024, height: 467 },
    ],
    images: {
      hero: '/work/elite-fitness.webp',
      gallery: [
        '/work/elite-fitness.webp',
        '/work/elite-fitness-owner-dashboard.webp',
        '/work/elite-fitness-attendance-qr.webp',
        '/work/elite-fitness-member-dashboard.webp',
        '/work/elite-fitness-auth.webp',
      ],
      walkthrough: [
        {
          id: 'owner-command-center',
          stepNumber: '01',
          image: '/work/elite-fitness-owner-dashboard.webp',
          width: 1024,
          height: 529,
          badge: 'Facility Command Center',
          title: 'Gym Owner Executive Dashboard & Retention Monitor',
          description:
            'A centralized command center purpose-built for gym owners and administrators. It replaces physical registers with real-time operational visibility into active gym passes, daily turnstile attendance, upcoming expirations, and subscription revenue.',
          howItWorks:
            'Directly connected to the cloud database, the dashboard streams live turnstile scans, tallies registered athlete profiles, flags passes expiring within 7 days for proactive renewal outreach, and immediately suspends gate access for overdue accounts.',
          businessBenefit:
            'Saves 2+ hours every day of manual administrative record-keeping, completely eliminates unpaid gym floor access, and prevents member churn through proactive renewal alerts.',
          keyFeatures: [
            'Live turnstile scan audit stream (Allowed vs Access Suspended)',
            'Priority 7-day membership renewal pipeline with 1-click outreach',
            'One-click member registration and instant QR poster generator',
            'Cloud-synchronized with Supabase for real-time multi-device access',
          ],
        },
        {
          id: 'entrance-qr-turnstile',
          stepNumber: '02',
          image: '/work/elite-fitness-attendance-qr.webp',
          width: 1024,
          height: 529,
          badge: 'Automated Access Control',
          title: 'Touchless Turnstile QR Code Attendance Engine',
          description:
            'A high-contrast, permanent entrance poster asset mounted at the turnstile. Members simply scan the QR code with their regular smartphone camera to log instant daily workout attendance without touching shared clipboards or waiting in line.',
          howItWorks:
            'Scanning opens the instant check-in endpoint. The server validates the member session, enforces server-side 1 check-in/day uniqueness to stop proxy fraud, verifies active subscription status, and locks timestamps to the gym-local Indian Standard Time (IST).',
          businessBenefit:
            'Eliminates morning and evening front-desk queues entirely. Gym owners no longer pay staff to sit at the desk checking in members, and fake or buddy attendance is structurally impossible.',
          keyFeatures: [
            'No native app download needed — works with any smartphone camera',
            'Server-side daily uniqueness enforcement (strictly 1 check-in per day)',
            'Instant turnstile rejection for suspended or expired accounts',
            'Print-ready 300 DPI A4/A3 high-contrast poster export',
          ],
        },
        {
          id: 'athlete-member-portal',
          stepNumber: '03',
          image: '/work/elite-fitness-member-dashboard.webp',
          width: 1024,
          height: 529,
          badge: 'Athlete Experience',
          title: 'Athlete Command Center & Member Self-Service Portal',
          description:
            'A dedicated personal portal for gym members to monitor their fitness commitment, check active membership days remaining, view attendance calendars, and track physical progress.',
          howItWorks:
            'Athletes log in to view active pass expiration countdowns, consecutive workout streak counters, visit frequency logs, weight tracking histories, assigned coach routines (compound lifts, sets, reps), and milestone celebration feeds.',
          businessBenefit:
            'Dramatically improves member retention by gamifying attendance streaks and celebrating personal records (PRs), while reducing repetitive "when does my plan expire?" front-desk questions to zero.',
          keyFeatures: [
            'Real-time active plan status & remaining days countdown',
            'Gamified consecutive workout streak tracking & monthly visit count',
            'Weight and physical body composition metric logger',
            'Coaching cues & assigned routine workout plan viewer',
          ],
        },
        {
          id: 'member-onboarding-auth',
          stepNumber: '04',
          image: '/work/elite-fitness-auth.webp',
          width: 1024,
          height: 467,
          badge: 'Lead Conversion Flow',
          title: 'Instant Member Onboarding & Pass Registration',
          description:
            'A rapid self-serve onboarding portal designed to convert walk-ins, guest inquiries, and trial visitors into registered members in under 60 seconds without physical paperwork.',
          howItWorks:
            'Prospects enter their name, email, phone number, and primary fitness focus (e.g. Lean Muscle & Hypertrophy, Strength, Zumba). Upon registration, the system automatically assigns an active 7-day complimentary guest pass valid for entrance turnstile scanning.',
          businessBenefit:
            'Captures clean, verified member data directly into the facility database 24/7. Eliminates lost paper forms and gives prospects an impressive, tech-forward onboarding experience.',
          keyFeatures: [
            'Automated 7-day complimentary trial pass provisioned on sign-up',
            'Primary fitness focus categorization for customized coaching',
            'Immediate authorization for entrance QR turnstile scanning',
            'Seamless switch between Sign In and New Registration modes',
          ],
        },
        {
          id: 'hero-landing-experience',
          stepNumber: '05',
          image: '/work/elite-fitness.webp',
          width: 1024,
          height: 532,
          badge: 'Public Web Presence',
          title: 'High-Converting Digital Landing Sanctuary',
          description:
            'An aggressive, dark-mode public website built to project authority, showcase the 5,000 sq.ft facility, certified coaching team, and convert local search traffic into trial visits.',
          howItWorks:
            'Engineered with high-contrast typography, interactive 3-day guest pass triggers, direct WhatsApp integration, and full timetable visibility to capture high-intent local athletes.',
          businessBenefit:
            'Establishes Elite Fitness as Bhagalpur’s premier fitness destination, generating a steady stream of qualified inbound inquiries without depending on expensive third-party listing sites.',
          keyFeatures: [
            'Zero-contract 3-day guest pass lead capture CTA',
            'Direct 1-tap WhatsApp consultation & call hotline',
            'Detailed facility showcase (5,000 sq.ft Olympic barbell floor & Zumba)',
            'Mobile-first performance tuned for cellular connections',
          ],
        },
      ],
    },
    demoUrl: 'https://elitefitness-lyart.vercel.app/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext:
      'Premier 5,000 sq.ft strength sanctuary and Zumba fitness facility located at Savitri Tower, Kotwali Chawk, Bhagalpur.',
  },
  {
    slug: 'urbanity-salon',
    number: '02',
    title: 'Urbanity Hair Atelier & Privé',
    seoTitle: 'Urbanity Hair Atelier Case Study',
    seoDescription:
      'Editorial website and 1-on-1 consultation reservation experience built for Urbanity Hair Atelier & Privé in Tilkamanjhi, Bhagalpur.',
    category: 'salons-wellness',
    projectType: 'Client Project',
    badge: 'Luxury Salon & Scalp Clinic',
    industry: 'Bespoke Hair Architecture & Luxury Salon',
    summary:
      'Appointment website for a hair salon and scalp clinic in Bhagalpur.',
    problem:
      'High-end salon clients were dropping off on generic WhatsApp chats, waiting hours for consultation responses, and missing detailed information on signature rituals and pricing tiers.',
    solution:
      'Architected an editorial, ultra-responsive digital presence featuring bespoke cranial balance diagnostics, an unhurried 1-on-1 reservation concierge, and clear ritual breakdowns with instant consultation booking.',
    deliverables: [
      'Editorial High-Performance Web Architecture',
      'Interactive Consultation & Ritual Reservation Flow',
      'Bespoke Diagnostic Treatment Breakdown',
      'Mobile-First Touch & WhatsApp Concierge Integration',
      'Fast-Loading Next-Gen Visual Asset Pipeline',
    ],
    metrics: [
      'Fast Mobile-First Load',
      '100% Mobile Optimized',
      'Zero Booking Friction',
      'Direct Consultation Capture',
    ],
    features: [
      'Interactive service ritual exploration with detailed treatment philosophies',
      'Instant consultation reserve flow connected to WhatsApp and direct call',
      'Editorial visual layout communicating luxury, exclusivity, and care',
      'Fast navigation for cranial silhouette architecture, balayage, and trichology',
    ],
    heroDimensions: { width: 1024, height: 543 },
    galleryDimensions: [{ width: 1024, height: 543 }],
    images: {
      hero: '/work/urbanity-salon.webp',
      gallery: ['/work/urbanity-salon.webp'],
    },
    demoUrl: 'https://urbanitysalon.vercel.app/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext: 'Luxury hair atelier and clinical scalp trichology clinic based in Tilkamanjhi, Bhagalpur.',
  },
  {
    slug: '90ml-cafe',
    number: '03',
    title: '90ml Drunkyard Cafe',
    seoTitle: '90ml Drunkyard Cafe Case Study',
    seoDescription:
      'Digital cafe hub with mood-filtered beverage menus, pre-order tray, and table booking built for 90ml Drunkyard Cafe in Bhagalpur.',
    category: 'cafes-dining',
    projectType: 'Client Project',
    badge: 'Cafe & Beverage Lounge',
    industry: 'Specialty Cafe, Co-Working & Casual Dining',
    summary:
      'Pre-order website for a Bhagalpur youth cafe, co-working space and beverage lounge.',
    problem:
      'Peak evening foot traffic led to counter delays and long wait times for signature pours, while remote workers had no quick way to reserve work tables or check WiFi amenities in advance.',
    solution:
      'Built a dynamic digital experience showcasing signature 30ml/60ml/90ml espresso and mocktail menus, an integrated pre-order tray flow, and table reservation booking for hangouts and work sessions.',
    deliverables: [
      'Dynamic Craft Menu & Specialty Pour Showcase',
      'Interactive Pre-Order & Digital Order Tray System',
      'Table & Co-Working Hangout Reservation Flow',
      'Mobile Speed Optimization & Mood-Based Browsing',
      'Direct WhatsApp Ordering & Hotline Integration',
    ],
    metrics: [
      'Instant Menu Filtering',
      'Streamlined Order Pre-Selection',
      'Instant Table Booking Access',
      'High-Contrast Night-Vibe Aesthetic',
    ],
    features: [
      'Interactive mood filter (Caffeine Boost, Iced & Refreshing, Savory Bites)',
      'Digital order tray allowing guests to pre-select items before reaching the counter',
      'Instant table booking module for work desks, board game zones, and social hangouts',
      'Direct hotline and one-tap WhatsApp order dispatch',
    ],
    heroDimensions: { width: 1024, height: 603 },
    galleryDimensions: [{ width: 1024, height: 603 }],
    images: {
      hero: '/work/90ml-cafe.webp',
      gallery: ['/work/90ml-cafe.webp'],
    },
    demoUrl: 'https://90mlcafe.netlify.app/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext: 'Signature third place cafe, mocktail bar, and remote work hub in Bhagalpur.',
  },
  {
    slug: 'desi-chulha',
    number: '04',
    title: 'Desi Chulha Restaurant',
    seoTitle: 'Desi Chulha Restaurant Case Study',
    seoDescription:
      'Heritage dining website with daily kitchen status, direct order tray, and WhatsApp table reservations for Desi Chulha in Bhagalpur.',
    category: 'cafes-dining',
    projectType: 'Client Project',
    badge: 'Clay-Oven Dining & Online Ordering',
    industry: 'Authentic Indian Cuisine & Clay Tandoor Dining',
    summary:
      'Restaurant website with heirloom spices, clay oven dishes, live kitchen status and table booking.',
    problem:
      'Traditional dine-in customers faced weekend waitlists while takeaway diners were paying 30%+ commissions on food delivery aggregators without direct relationship with the restaurant.',
    solution:
      'Crafted a mouth-watering, warm heritage web portal highlighting wood-fired specialties, Chef’s daily chulha specials, an interactive order tray for direct delivery, and effortless table reservations.',
    deliverables: [
      'Heritage-Inspired Digital Dining Experience',
      'Chef’s Daily Special & Live Kitchen Timing Tracker',
      'Interactive Food Tray & Direct Delivery Engine',
      'Table Reservation Flow with WhatsApp Confirmation',
      'High-Resolution Dish & Tandoor Visual Showcase',
    ],
    metrics: [
      '0% Aggregator Commission on Direct Orders',
      'Live Kitchen Status Indicator',
      'Frictionless Dine-In Table Booking',
      'Fast-Loading Rich Media Assets',
    ],
    features: [
      'Chef’s Daily Chulha Special showcase (Slow-Cooked Dal Chulha with 1-click add to tray)',
      'Separate pure veg and non-veg culinary zoning highlights',
      'Direct table reservation system with immediate confirmation hotline',
      'Optimized for mobile food ordering on any local cellular connection',
    ],
    heroDimensions: { width: 1024, height: 533 },
    galleryDimensions: [{ width: 1024, height: 533 }],
    images: {
      hero: '/work/desi-chulha.webp',
      gallery: ['/work/desi-chulha.webp'],
    },
    demoUrl: 'https://desi-chulha-three.vercel.app/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext: 'Authentic wood-fired and clay-oven heritage restaurant in Bhagalpur.',
  },
  {
    slug: 'badal-automobile',
    number: '05',
    title: "Badal's Automobile",
    seoTitle: "Badal's Automobile Case Study",
    seoDescription:
      "Service booking website and digital workshop showcase built for Badal's Automobile in Bhagalpur — established 1979 with 50K+ happy customers.",
    category: 'websites-software',
    projectType: 'Client Project',
    badge: 'Auto Workshop & Service Booking',
    industry: 'Automotive Diagnostics, Servicing & Repair',
    summary:
      "Service booking website for Bhagalpur's #1 auto workshop (Est. 1979), built with instant Call Now, Book a Service, and WhatsApp lead flows.",
    problem:
      'With over 45 years of workshop reputation and 50K+ customers served, car owners still needed a modern digital front door to explore services, check trust credentials, and book servicing or diagnostics instantly from mobile.',
    solution:
      'Designed and deployed a high-contrast, dark-mode automotive web experience showcasing Badal’s 45+ year heritage, 4.9 Google rating, 15+ expert mechanics, service gallery, and one-tap Call Now, Book a Service, and WhatsApp Us actions.',
    deliverables: [
      'High-Contrast Dark Automotive Landing Experience',
      'Direct Book a Service & WhatsApp Lead Capture',
      'One-Tap Call Now & Floating WhatsApp Concierge',
      'Workshop Gallery, Services, About & Contact Navigation',
      'Trust & Heritage Stats Showcase (Est. 1979, 50K+ Customers, 4.9 Rating)',
    ],
    metrics: [
      'Est. 1979 Heritage Showcase',
      '50K+ Happy Customers',
      '4.9 Google Rating Featured',
      '1-Tap Call & WhatsApp Booking',
    ],
    features: [
      'Prominent "Book a Service" and "WhatsApp Us" hero CTAs for immediate appointment capture',
      'Sticky header navigation with Services, Gallery, About, Contact, and Call Now button',
      'Live trust metrics highlighting 1979 founding, 50K+ customers, 4.9 rating, and 15+ mechanics',
      'Floating WhatsApp quick-chat action accessible across every section on mobile and desktop',
    ],
    heroDimensions: { width: 1024, height: 534 },
    galleryDimensions: [{ width: 1024, height: 534 }],
    images: {
      hero: '/work/badal-automobile.webp',
      gallery: ['/work/badal-automobile.webp'],
    },
    demoUrl: 'https://badalautomobile.netlify.app/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext:
      "Bhagalpur's #1 multi-brand auto workshop established in 1979, offering expert mechanics and state-of-the-art diagnostics.",
    workPageOnly: true,
  },
  {
    slug: 'studio-keshri',
    number: '06',
    title: 'Studio Keshri',
    seoTitle: 'Studio Keshri Case Study',
    seoDescription:
      'Heritage wedding photography, portfolio, and photo restoration website built for Studio Keshri in Khalifabagh, Bhagalpur (Est. 1965).',
    category: 'websites-software',
    projectType: 'Client Project',
    badge: 'Heritage Photography Studio',
    industry: 'Wedding Photography, Prints & Restoration',
    summary:
      'Editorial portfolio and enquiry website for Studio Keshri in Khalifabagh, Bhagalpur — capturing memories since 1965 across weddings, passport prints, and photo restoration.',
    problem:
      'A legacy studio established in 1965 needed a timeless digital showcase that matched its multi-decade craft while making it effortless for families and couples to browse portfolios and submit wedding or restoration enquiries.',
    solution:
      'Crafted an editorial, heritage-inspired website pairing bilingual branding (स्टूडियो केशरी • 1965) with dedicated Weddings, Portfolio, Services, About, and Contact sections, instant Enquire CTAs, and floating WhatsApp support.',
    deliverables: [
      'Heritage Editorial Hero & Bilingual Brand Presentation',
      'Weddings, Portfolio & Services Showcase Navigation',
      'Direct Enquire & View Portfolio Hero Actions',
      'Floating WhatsApp Quick-Enquiry Integration',
      'Fast-Loading High-Resolution Visual Pipeline',
    ],
    metrics: [
      'Est. 1965 Legacy Brand',
      'Weddings & Prints Showcase',
      'Instant WhatsApp Enquiries',
      'Editorial Mobile-First Design',
    ],
    features: [
      'Clear navigation across Weddings, Portfolio, Services, About, and Contact sections',
      'High-visibility "Enquire" and "View Portfolio" hero CTAs for rapid client conversion',
      'Bilingual Hindi/English heritage identity highlighting Khalifabagh, Bhagalpur since 1965',
      'One-tap floating WhatsApp enquiry button accessible across desktop and mobile',
    ],
    heroDimensions: { width: 1024, height: 537 },
    galleryDimensions: [{ width: 1024, height: 537 }],
    images: {
      hero: '/work/studio-keshri.webp',
      gallery: ['/work/studio-keshri.webp'],
    },
    demoUrl: 'https://studio-keshri.growtivai.workers.dev/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext:
      'Legacy photography studio in Khalifabagh, Bhagalpur (Est. 1965) specializing in weddings, passport prints, and photo restoration.',
    workPageOnly: true,
  },
  {
    slug: 'parchar-india',
    number: '07',
    title: 'Parchar India',
    seoTitle: 'Parchar India Case Study',
    seoDescription:
      'Story-first branding, film studio, and AI marketing showcase website built for Parchar India — featuring films for Tanishq, Helios & Taneira.',
    category: 'websites-software',
    projectType: 'Client Project',
    badge: 'Branding & Film Studio',
    industry: 'Brand Storytelling, Commercial Films & AI Marketing',
    summary:
      'Story-first branding and film studio website for Parchar India — turning the real craft behind Indian businesses into films, brand stories, and practical AI marketing.',
    problem:
      'A creative studio with standout film credits needed a memorable, editorial website that communicates its storytelling craft, showcases its reel portfolio upfront, and drives direct founder discovery calls.',
    solution:
      'Built a warm, craft-inspired web experience pairing serif typography and archival notebook imagery with clear Services, Portfolio, About, and Contact navigation, "Start Your Story" and "Watch Our 22 Reels" CTAs, and direct WhatsApp outreach.',
    deliverables: [
      'Craft-Inspired Editorial Hero & Brand Narrative',
      'Portfolio & 22-Reel Showcase Entry Flow',
      'Direct "Start Your Story" 30-Min Discovery CTA',
      'Trust Proof Strip (Films for Tanishq, Helios & Taneira)',
      'Persistent WhatsApp Quick-Chat Integration',
    ],
    metrics: [
      '22 Reels Showcase Featured',
      'Direct Founder Consultation Flow',
      'Tanishq, Helios & Taneira Credits',
      'Editorial Story-First Design',
    ],
    features: [
      'Dual hero CTAs for "Start Your Story" (free 30-min founder call) and "Watch Our 22 Reels"',
      'Editorial header linking Home, Services, Portfolio, About, and Contact with sticky action button',
      'Social proof highlight noting films crafted for Tanishq, Helios, and Taneira',
      'Floating WhatsApp widget for immediate prospect enquiries on desktop and mobile',
    ],
    heroDimensions: { width: 1024, height: 537 },
    galleryDimensions: [{ width: 1024, height: 537 }],
    images: {
      hero: '/work/parchar-india.webp',
      gallery: ['/work/parchar-india.webp'],
    },
    demoUrl: 'https://parcharindia.com/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext:
      'Story-first branding and commercial film studio helping Indian businesses grow through brand stories, films, and practical AI marketing.',
    workPageOnly: true,
  },
  {
    slug: 'heppyz-salon',
    number: '08',
    title: 'Heppyz Unisex Salon',
    seoTitle: 'Heppyz Unisex Salon Case Study',
    seoDescription:
      'Rate card, combos, lookbook, and slot booking website built for Heppyz Unisex Salon in Khanjarpur, Bhagalpur — serving men and women.',
    category: 'salons-wellness',
    projectType: 'Client Project',
    badge: 'Unisex Salon & Slot Booking',
    industry: 'Men & Women Grooming, Haircuts & Styling',
    summary:
      'Booking and rate card website for Heppyz Unisex Salon in Khanjarpur, Bhagalpur — featuring clean service menus, combos, lookbook, and instant WhatsApp slot booking.',
    problem:
      'Walk-in clients and local customers frequently messaged asking for haircut rates, combo offers, and open time slots, creating unnecessary back-and-forth before booking.',
    solution:
      'Built a clean, dark-emerald unisex salon website with transparent Rate Card, Combos, and Lookbook sections, a service selection tray, direct "Book a Slot" CTAs, and floating WhatsApp booking support.',
    deliverables: [
      'Unisex Salon Hero & Transparent Rate Card Navigation',
      'Combos & Lookbook Showcase Sections',
      'Interactive Services Selection Counter & Book Slot Flow',
      'Dual Hero CTAs (Book a Slot & See Prices)',
      'Floating WhatsApp Us Quick-Booking Button',
    ],
    metrics: [
      'Transparent Digital Rate Card',
      'Service Combos & Lookbook',
      '1-Tap Slot & WhatsApp Booking',
      'Men & Women Grooming Focus',
    ],
    features: [
      'Direct navigation for Rate Card, Combos, Lookbook, About, and Contact',
      'Header Services bag counter paired with a prominent "Book Slot" action button',
      'High-contrast "Book a Slot" and "See Prices" hero CTAs for fast local conversions',
      'Floating WhatsApp Us button for instant enquiries from Khanjarpur customers',
    ],
    heroDimensions: { width: 1024, height: 531 },
    galleryDimensions: [{ width: 1024, height: 531 }],
    images: {
      hero: '/work/heppyz-salon.webp',
      gallery: ['/work/heppyz-salon.webp'],
    },
    demoUrl: 'https://heppyzsaloon.netlify.app/',
    relatedServiceAnchor: '/services#custom-website-software',
    clientContext:
      'Unisex grooming salon in Khanjarpur, Bhagalpur offering haircuts, clean shaves, combos, and transparent pricing for men and women.',
    workPageOnly: true,
  },
];
