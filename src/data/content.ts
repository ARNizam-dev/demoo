export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  children?: NavSubItem[];
}

export interface SocialLink {
  name: "linkedin" | "instagram" | "youtube";
  href: string;
  ariaLabel: string;
}

export interface StatItem {
  icon: "calendar" | "hard-hat" | "clock" | "users" | "building";
  value: string;
  label: string;
}

export interface AboutPillar {
  icon: "target" | "eye" | "flag";
  title: string;
  description: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  experience: string;
  focus: string;
}

export interface BusinessDivision {
  number: string;
  title: string;
  description: string;
  serviceAreas: string[];
  href: string;
  image: string;
  imageAlt: string;
}

export interface ManpowerRole {
  title: string;
  category: "Engineering" | "Technical Trade" | "Safety & Support";
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  fullDescription: string;
  highlights: string[];
  workforceRoles: string[];
  image: string;
  imageAlt: string;
  icon:
    | "fuel"
    | "building"
    | "cog"
    | "zap"
    | "sparkles"
    | "utensils"
    | "shield"
    | "anchor";
  href: string;
  division: "Manpower Solutions" | "Facilities Management";
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  client: string;
  duration: string;
  personnelDeployed: string;
  scopeOfWork: string;
  servicesProvided: string[];
  image: string;
  alt: string;
}

export interface WhyChooseUsItem {
  icon: "shield-check" | "users" | "layers" | "handshake";
  title: string;
  description: string;
}

export interface CredentialItem {
  title: string;
  subtitle: string;
  badge: string;
}

export interface CareerVacancy {
  id: string;
  title: string;
  category:
    | "Engineering"
    | "Technical Trade"
    | "HSE & Safety"
    | "Facilities & Hospitality";
  location: string;
  experience: string;
  qualifications: string;
  type: "Full-Time" | "Contract";
  summary: string;
}

export const SITE_INFO = {
  brandName: "GTCGlobal",
  brandTagline: "MANPOWER SOLUTIONS",
  logoPath: "/images/Logo_White@4x.png",
  location: "Dubai, UAE",
  address: "Office 408, Business Bay Commercial Tower, Dubai, United Arab Emirates",
  phone: "+971 4 123 4567",
  phoneHref: "tel:+97141234567",
  whatsappNumber: "971502998347",
  whatsappHref: "https://wa.me/971502998347",
  email: "info@gtcglobal.ae",
  emailHref: "mailto:info@gtcglobal.ae",
  copyright: "© 2026 GTCGlobal. All rights reserved.",
  followUsLabel: "Follow Us",
  description:
    "GTCGlobal is a UAE-based manpower solutions and facilities management provider, delivering skilled professionals and integrated operational support across key industrial and commercial sectors.",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "linkedin", href: "/contact", ariaLabel: "Follow GTCGlobal on LinkedIn" },
  { name: "instagram", href: "/contact", ariaLabel: "Follow GTCGlobal on Instagram" },
  { name: "youtube", href: "/contact", ariaLabel: "Follow GTCGlobal on YouTube" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", active: true },
  { label: "About Us", href: "/about" },
  {
    label: "Business Solutions",
    href: "/#services",
    children: [
      { label: "Manpower Solutions", href: "/services/manpower-solutions" },
      { label: "Facilities Management", href: "/services/facilities-management" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export const NAV_CTA = {
  label: "Request Quotation",
  href: "/contact",
};

export const STATS: StatItem[] = [
  { icon: "calendar", value: "5+", label: "Years of Experience" },
  { icon: "hard-hat", value: "100+", label: "Finished Projects" },
  { icon: "clock", value: "20+", label: "Ongoing Projects" },
  { icon: "users", value: "500+", label: "Skilled Professionals" },
  { icon: "building", value: "2", label: "Core Business Divisions" },
];

export const ABOUT_CONTENT = {
  label: "COMPANY PROFILE",
  heading: "A Trusted UAE Partner for Manpower & Facilities Management",
  description:
    "Established in the UAE, GTCGlobal delivers compliant, safety-certified workforce supply and integrated facilities management across energy, construction, hospitality, and commercial sectors.",
  history:
    "Founded to bridge the gap between complex industrial project demands and reliable technical talent, GTCGlobal has grown over 5+ years into a dependable partner supporting 100+ completed projects and 20+ active sites across Dubai, Abu Dhabi, and the wider Emirates.",
  image: "/images/about-crane.jpg",
  imageAlt: "Construction site with tower cranes in the UAE",
  pillars: [
    {
      icon: "target",
      title: "Our Mission",
      description:
        "Deliver reliable, compliant manpower and integrated facilities management solutions that keep client operations safe, productive, and on schedule.",
    },
    {
      icon: "eye",
      title: "Our Vision",
      description:
        "To be the UAE's most trusted industrial workforce and facility services partner, recognized for technical excellence and zero-harm safety culture.",
    },
    {
      icon: "flag",
      title: "HSE Commitment",
      description:
        "Zero-Harm policy backed by pre-deployment safety inductions, certified PPE compliance, daily toolbox talks, and NEBOSH-qualified site supervision.",
    },
  ] as AboutPillar[],
  leadership: [
    {
      name: "Managing Director",
      role: "Executive Leadership & Strategy",
      experience: "15+ Years in UAE Contracting & Manpower",
      focus: "Strategic client partnerships, MOHRE compliance, and multi-emirate operations.",
    },
    {
      name: "Operations Director",
      role: "Industrial & Technical Deployment",
      experience: "12+ Years in Oil & Gas and MEP",
      focus: "Workforce mobilization, trade testing, and project site execution.",
    },
    {
      name: "HSE & Quality Manager",
      role: "Health, Safety & Environment",
      experience: "NEBOSH & ISO Lead Auditor",
      focus: "Zero-incident site compliance, safety audits, and workforce welfare.",
    },
  ] as LeadershipMember[],
  complianceHighlights: [
    "UAE Trade Licence & MOHRE Compliant",
    "ISO 9001:2015 Quality Management",
    "ISO 45001:2018 Occupational Health & Safety",
    "SIRA & Civil Defence Aligned Standards",
  ],
};

export const SERVICES_HEADER = {
  label: "MAIN BUSINESS DIVISIONS",
  heading: "Two Core Divisions Driving Operational Excellence",
  subtitle:
    "Delivering specialized manpower solutions and comprehensive facilities management across the UAE.",
};

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    number: "01",
    title: "Manpower Solutions",
    description:
      "Providing skilled, qualified and experienced professionals to support industrial, construction and infrastructure projects.",
    serviceAreas: [
      "Oil & Gas",
      "Civil & Construction",
      "Mechanical",
      "Electrical",
    ],
    href: "/services/manpower-solutions",
    image: "/images/service-mechanical.jpg",
    imageAlt: "Skilled engineering and technical manpower in the UAE",
  },
  {
    number: "02",
    title: "Facilities Management",
    description:
      "Delivering reliable facility support services to maintain safe, clean, secure and efficiently managed environments.",
    serviceAreas: [
      "Cleaning & Deep Housekeeping",
      "Hospitality & Front Office",
      "Security & Building Maintenance",
      "Onshore & Offshore Facilities",
    ],
    href: "/services/facilities-management",
    image: "/images/service-cleaning.jpg",
    imageAlt: "Commercial facilities management operations in Dubai",
  },
];

export const MANPOWER_SECTION = {
  label: "MANPOWER SOLUTIONS",
  heading: "Skilled Manpower. Reliable Solutions.",
  description:
    "GTCGlobal supplies trade-tested engineers, certified technicians, and dependable site personnel tailored to industrial, construction, and MEP operations across the UAE.",
};

export const MANPOWER_ROLES: ManpowerRole[] = [
  { title: "Mechanical Engineers", category: "Engineering" },
  { title: "Electrical Engineers", category: "Engineering" },
  { title: "Civil Engineers", category: "Engineering" },
  { title: "Welders & Fabricators", category: "Technical Trade" },
  { title: "HVAC Technicians", category: "Technical Trade" },
  { title: "Pipe Fitters", category: "Technical Trade" },
  { title: "Electricians", category: "Technical Trade" },
  { title: "Safety Officers", category: "Safety & Support" },
  { title: "General Helpers", category: "Safety & Support" },
  { title: "Skilled & Unskilled Labour", category: "Safety & Support" },
];

export const MANPOWER_SERVICES: ServiceItem[] = [
  {
    id: "oil-gas",
    number: "01",
    title: "Oil & Gas",
    division: "Manpower Solutions",
    description:
      "Experienced engineers, certified welders, pipe fitters, and HSE officers supporting upstream, midstream, and downstream oil & gas operations across the UAE.",
    fullDescription:
      "GTCGlobal provides specialized, safety-certified manpower for onshore refineries, petrochemical plants, and offshore energy installations across the UAE. Every deployed professional undergoes trade verification and rigorous HSE orientation.",
    highlights: [
      "ADNOC-standard safety orientation and PTW awareness",
      "6G TIG/MIG/ARC certified welders and structural fabricators",
      "Shutdown, turnaround, and plant maintenance crews",
      "NEBOSH-certified Safety Officers and permit coordinators",
    ],
    workforceRoles: [
      "Pipe Fitters",
      "Welders & Fabricators",
      "Mechanical Engineers",
      "Safety Officers",
      "Riggers & Scaffolders",
    ],
    image: "/images/service-oil-gas.jpg",
    imageAlt: "Oil and gas refinery infrastructure at dusk",
    icon: "fuel",
    href: "/services/oil-gas",
  },
  {
    id: "civil-construction",
    number: "02",
    title: "Civil & Construction",
    division: "Manpower Solutions",
    description:
      "Civil engineers, site supervisors, skilled tradespeople, and general helpers supporting commercial towers, infrastructure, and large-scale civil developments.",
    fullDescription:
      "From high-rise commercial developments to civil infrastructure works, GTCGlobal mobilizes disciplined construction teams that keep project milestones on track without sacrificing site safety.",
    highlights: [
      "Experienced Civil Engineers and Site Foremen",
      "Masons, steel fixers, shuttering carpenters, and finishers",
      "Rapid mobilization for short-term and multi-year contracts",
      "Full UAE labour compliance, accommodation, and transport",
    ],
    workforceRoles: [
      "Civil Engineers",
      "Safety Officers",
      "General Helpers",
      "Skilled & Unskilled Labour",
    ],
    image: "/images/service-civil.jpg",
    imageAlt: "Commercial building construction with tower crane",
    icon: "building",
    href: "/services/civil-construction",
  },
  {
    id: "mechanical",
    number: "03",
    title: "Mechanical",
    division: "Manpower Solutions",
    description:
      "Mechanical engineers, HVAC technicians, millwrights, and pipe fitters for industrial installations, heavy equipment servicing, and plant maintenance.",
    fullDescription:
      "Our Mechanical Manpower division supports EPC contractors and industrial plant operators with qualified engineers and hands-on mechanical technicians for installation, commissioning, and preventive maintenance.",
    highlights: [
      "Chiller, VRF, and industrial HVAC installation & maintenance",
      "Rotating equipment, pump, and valve technicians",
      "Industrial piping fabrication, hydrotesting, and commissioning",
      "Preventive & breakdown maintenance support teams",
    ],
    workforceRoles: [
      "Mechanical Engineers",
      "HVAC Technicians",
      "Pipe Fitters",
      "Welders & Fabricators",
    ],
    image: "/images/mechanicall.jpg",
    imageAlt: "Mechanical technician working on industrial equipment",
    icon: "cog",
    href: "/services/mechanical",
  },
  {
    id: "electrical",
    number: "04",
    title: "Electrical",
    division: "Manpower Solutions",
    description:
      "Qualified electrical engineers, industrial electricians, and panel technicians supporting HV/LV installations, commercial fit-outs, and infrastructure.",
    fullDescription:
      "GTCGlobal connects businesses with certified electrical engineers and licensed technicians capable of executing complex LV/HV cabling, switchgear installation, and commercial MEP maintenance safely.",
    highlights: [
      "LV/MV cabling, termination, and switchgear installation",
      "Industrial control panel wiring, testing, and commissioning",
      "Commercial building electrical fit-outs and maintenance",
      "Strict lockout/tagout (LOTO) and electrical safety adherence",
    ],
    workforceRoles: [
      "Electrical Engineers",
      "Electricians",
      "Safety Officers",
      "General Helpers",
    ],
    image: "/images/service-electrical.jpg",
    imageAlt: "Electrical engineer working on industrial control panel",
    icon: "zap",
    href: "/services/electrical",
  },
];

export const FACILITIES_SECTION = {
  label: "FACILITIES MANAGEMENT",
  heading: "Complete Facility Management Solutions.",
  description:
    "GTCGlobal delivers end-to-end facilities management—from commercial & residential deep cleaning, housekeeping, and hotel staffing to security personnel, building maintenance, and onshore/offshore facility support.",
};

export const FACILITIES_SERVICES: ServiceItem[] = [
  {
    id: "cleaning-services",
    number: "01",
    title: "Cleaning & Building Maintenance",
    division: "Facilities Management",
    description:
      "Commercial and residential cleaning, deep cleaning and housekeeping, plus routine building maintenance to keep corporate, retail, and residential properties spotless.",
    fullDescription:
      "We deliver tailored commercial and residential cleaning, specialized deep cleaning, daily housekeeping, and preventive building maintenance programs across corporate towers, malls, residential communities, and industrial offices.",
    highlights: [
      "Commercial & residential daily cleaning and sanitization",
      "Specialized deep cleaning, facade, and post-handover housekeeping",
      "Routine MEP & general building maintenance technicians",
      "Eco-friendly, Municipality-approved cleaning chemicals & equipment",
    ],
    workforceRoles: [
      "Housekeeping Supervisors",
      "Deep Cleaning Specialists",
      "Building Maintenance Technicians",
      "General Cleaners",
    ],
    image: "/images/service-cleaning.jpg",
    imageAlt: "Commercial cleaning professional maintaining corporate lobby",
    icon: "sparkles",
    href: "/services/cleaning-services",
  },
  {
    id: "hospitality-services",
    number: "02",
    title: "Hospitality & Front Office",
    division: "Facilities Management",
    description:
      "Trained hotel and restaurant staffing, front office and guest relations specialists, and housekeeping teams for hotels, resorts, corporate lounges, and events.",
    fullDescription:
      "GTCGlobal supplies polished, multilingual hospitality professionals for luxury hotels, resorts, restaurants, convention venues, and corporate front desks—ensuring seamless guest experiences from check-in to banquet service.",
    highlights: [
      "Hotel and restaurant staffing (F&B service, stewards, kitchen support)",
      "Front office receptionists and guest relations executives",
      "Executive housekeeping and room attendants",
      "Flexible surge staffing for exhibitions, conferences, and events",
    ],
    workforceRoles: [
      "Front Office & Guest Relations",
      "F&B Waitstaff & Stewards",
      "Hotel Housekeeping Staff",
      "Concierge & Event Support",
    ],
    image: "/images/service-hospitality.jpg",
    imageAlt: "Hospitality staff preparing luxury hotel dining hall",
    icon: "utensils",
    href: "/services/hospitality-services",
  },
  {
    id: "security-services",
    number: "03",
    title: "Security Services",
    division: "Facilities Management",
    description:
      "Trained security personnel, access control officers, and patrol teams protecting commercial towers, construction sites, warehouses, and residential communities.",
    fullDescription:
      "Our Security Services division provides disciplined, vigilant security personnel trained in access control, CCTV monitoring, visitor management, and emergency response across commercial, industrial, and residential properties.",
    highlights: [
      "24/7 static guarding, gatehouse control, and visitor screening",
      "CCTV monitoring and incident reporting protocols",
      "Construction site, warehouse, and corporate tower security",
      "Emergency evacuation and fire-watch trained personnel",
    ],
    workforceRoles: [
      "Site Security Officers",
      "Access Control & Gatehouse Staff",
      "CCTV Control Room Operators",
      "Patrol Supervisors",
    ],
    image: "/images/service-security.jpg",
    imageAlt: "Professional security officer monitoring commercial facility",
    icon: "shield",
    href: "/services/security-services",
  },
  {
    id: "onshore-offshore-facilities",
    number: "04",
    title: "Onshore & Offshore Facility Support",
    division: "Facilities Management",
    description:
      "Specialized onshore and offshore facility support including camp management, industrial catering, housekeeping, and technical building maintenance for energy sites.",
    fullDescription:
      "Supporting demanding remote and energy-sector environments, GTCGlobal provides integrated onshore and offshore facility support—covering accommodation camp housekeeping, industrial catering, laundry, and technical facility maintenance.",
    highlights: [
      "Onshore oilfield camp management & industrial housekeeping",
      "Offshore catering, galley stewards, and accommodation support",
      "Remote site building maintenance and utility technicians",
      "Strict compliance with offshore safety & food hygiene standards",
    ],
    workforceRoles: [
      "Camp Bosses & Coordinators",
      "Offshore Stewards & Catering Staff",
      "Facility Maintenance Technicians",
      "Industrial Cleaners",
    ],
    image: "/images/service-offshore.jpg",
    imageAlt: "Offshore oil and gas facility operations",
    icon: "anchor",
    href: "/services/onshore-offshore-facilities",
  },
];

export const ALL_SERVICES: ServiceItem[] = [
  ...MANPOWER_SERVICES,
  ...FACILITIES_SERVICES,
];

export const PROJECTS_HEADER = {
  label: "PORTFOLIO & TRACK RECORD",
  heading: "Featured Projects",
  description:
    "Explore our verified deployments across energy, infrastructure, and commercial facilities in the UAE.",
  ctaLabel: "Request Project Proposal",
  ctaHref: "/contact",
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "al-maktoum-airport",
    title: "Al Maktoum Airport",
    location: "Dubai South, Dubai, UAE",
    client: "Aviation & Infrastructure Development",
    duration: "Ongoing Multi-Phase Deployment",
    personnelDeployed: "150+ Skilled Engineers & Technicians",
    scopeOfWork:
      "Supply of certified civil, mechanical, and electrical manpower alongside HSE safety officers supporting terminal infrastructure and utility works.",
    servicesProvided: ["Civil & Construction", "MEP Manpower", "Safety Officers"],
    image: "/images/airport.jpg",
    alt: "Al Maktoum Airport infrastructure and construction works in Dubai South",
  },
  {
    id: "etihad-rail",
    title: "Etihad Rail",
    location: "Abu Dhabi & Northern Emirates, UAE",
    client: "National Rail Infrastructure Operations",
    duration: "Multi-Year Infrastructure Support",
    personnelDeployed: "120+ Technical & Civil Workforce",
    scopeOfWork:
      "Deployment of civil engineers, welders, pipe fitters, electricians, and skilled site crews for rail corridor civil works and station facilities.",
    servicesProvided: ["Civil Engineers", "Welders & Fabricators", "Electrical Manpower"],
    image: "/images/rail.jpg",
    alt: "Etihad Rail industrial infrastructure operations in the UAE",
  },
  {
    id: "dubai-metro-blue-line",
    title: "Dubai Metro Blue Line",
    location: "Dubai, United Arab Emirates",
    client: "Urban Transit & Civil Infrastructure",
    duration: "Active Project Mobilization",
    personnelDeployed: "100+ Engineering & Safety Personnel",
    scopeOfWork:
      "Providing specialized MEP technicians, HVAC specialists, electricians, and safety supervision supporting station construction and transit systems.",
    servicesProvided: ["Mechanical & HVAC", "Electrical", "HSE Supervision"],
    image: "/images/metro.jpg",
    alt: "Dubai Metro Blue Line urban infrastructure project",
  },
];

export const CLIENTS_PARTNERS_DATA = {
  label: "TRUST & CREDENTIALS",
  heading: "Clients, Partners, Certifications & Approvals",
  subtitle:
    "Backed by UAE regulatory compliance, international ISO management systems, and long-standing industrial partnerships.",
  clients: [
    { title: "NOON", subtitle: "E-Commerce & Logistics Operations", badge: "Client" },
    { title: "BINGHAATI", subtitle: "Real Estate & Iconic Developments", badge: "Client" },
    { title: "SOBHA", subtitle: "Luxury Construction & Engineering", badge: "Client" },
    { title: "DAMAC", subtitle: "Premier Property Development", badge: "Client" },
    { title: "MAPA LIMAK", subtitle: "Major Infrastructure & Contracting", badge: "Client" },
    { title: "CHINA HARBOUR", subtitle: "Marine & Civil Engineering", badge: "Client" },
    { title: "CRCC", subtitle: "Rail & Heavy Civil Infrastructure", badge: "Client" },
    { title: "AL FUTTAIM", subtitle: "Retail, Automotive & Real Estate", badge: "Client" },
    { title: "EMIRATES GLASS INDUSTRY", subtitle: "Architectural Glass Manufacturing", badge: "Client" },
    { title: "SPLASH", subtitle: "Retail & Commercial Operations", badge: "Client" },
    { title: "ZED MARK INTERIOR", subtitle: "Commercial Fit-Out & Interiors", badge: "Client" },
    { title: "TROJAN CONSTRUCTION HOLDING", subtitle: "Large-Scale Building & Civil Works", badge: "Client" },
  ] as CredentialItem[],
  partners: [
    { title: "Regional EPC Contracting Alliances", subtitle: "Joint Workforce Mobilization", badge: "Strategic" },
    { title: "Industrial Training & Trade Centres", subtitle: "Pre-Deployment Testing", badge: "Verified" },
    { title: "HSE & Safety Consultancy Partners", subtitle: "NEBOSH & Site Audits", badge: "HSE" },
    { title: "Specialized Equipment & Logistics", subtitle: "Fleet & Site Support", badge: "Operations" },
  ] as CredentialItem[],
  certifications: [
    { title: "ISO 9001:2015", subtitle: "Quality Management System", badge: "Certified" },
    { title: "ISO 45001:2018", subtitle: "Occupational Health & Safety", badge: "Certified" },
    { title: "ISO 14001:2015", subtitle: "Environmental Management", badge: "Compliant" },
    { title: "NEBOSH & IOSH Standards", subtitle: "Site Safety Leadership", badge: "Verified" },
  ] as CredentialItem[],
  approvals: [
    { title: "MOHRE Compliance", subtitle: "UAE Ministry of Human Resources & Emiratisation", badge: "Licensed" },
    { title: "Dubai Municipality Standards", subtitle: "Cleaning & Public Health Protocols", badge: "Aligned" },
    { title: "Civil Defence Safety", subtitle: "Fire & Life Safety Compliance", badge: "Aligned" },
    { title: "SIRA-Aligned Security", subtitle: "Commercial Guarding Standards", badge: "Standard" },
  ] as CredentialItem[],
};

export const CAREER_VACANCIES: CareerVacancy[] = [
  {
    id: "vac-1",
    title: "Mechanical Engineer (Industrial & MEP)",
    category: "Engineering",
    location: "Abu Dhabi / Ruwais, UAE",
    experience: "4–7 Years UAE/GCC Experience",
    qualifications: "B.E. / B.Tech in Mechanical Engineering",
    type: "Full-Time",
    summary:
      "Lead mechanical installation, rotating equipment maintenance, and site commissioning across industrial and energy facilities.",
  },
  {
    id: "vac-2",
    title: "6G Certified Welder & Pipe Fabricator",
    category: "Technical Trade",
    location: "Jebel Ali, Dubai, UAE",
    experience: "3+ Years Industrial Experience",
    qualifications: "ITI / Trade Certificate with valid 6G Welding Cert",
    type: "Contract",
    summary:
      "Execute structural and process piping welding (TIG/ARC/MIG) in compliance with project WPS and HSE standards.",
  },
  {
    id: "vac-3",
    title: "HVAC & Chiller Technician",
    category: "Technical Trade",
    location: "Dubai, UAE",
    experience: "3–5 Years in Commercial HVAC",
    qualifications: "Diploma / Technical Certification in HVACR",
    type: "Full-Time",
    summary:
      "Perform preventive maintenance, troubleshooting, and repair of VRF systems, chillers, and AHUs across commercial towers.",
  },
  {
    id: "vac-4",
    title: "HSE / Safety Officer (NEBOSH IGC)",
    category: "HSE & Safety",
    location: "Dubai & Abu Dhabi, UAE",
    experience: "3+ Years Construction / Oil & Gas",
    qualifications: "NEBOSH IGC & IOSH Managing Safely",
    type: "Full-Time",
    summary:
      "Conduct daily toolbox talks, permit-to-work audits, hazard assessments, and ensure zero-harm compliance on client sites.",
  },
  {
    id: "vac-5",
    title: "Hospitality & Front Office Executive",
    category: "Facilities & Hospitality",
    location: "Downtown Dubai, UAE",
    experience: "2+ Years in 4/5-Star Hospitality",
    qualifications: "Diploma/Degree in Hospitality Management, Fluent English",
    type: "Full-Time",
    summary:
      "Deliver warm guest relations, front desk coordination, and VIP concierge support for premier hospitality and corporate clients.",
  },
  {
    id: "vac-6",
    title: "Industrial Electrician (LV/MV)",
    category: "Technical Trade",
    location: "Mussafah, Abu Dhabi, UAE",
    experience: "3–5 Years Industrial / MEP",
    qualifications: "Electrical Trade Certificate / Diploma",
    type: "Full-Time",
    summary:
      "Install, terminate, and test LV switchgear, distribution boards, and industrial control panels.",
  },
];

export const WHY_CHOOSE_US_HEADER = {
  label: "WHY CHOOSE US",
  heading: "Your Reliable Project Partner",
};

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    icon: "shield-check",
    title: "Industry Expertise",
    description: "Deep understanding of key industrial sectors.",
  },
  {
    icon: "users",
    title: "Skilled Workforce",
    description: "Qualified and experienced professionals.",
  },
  {
    icon: "layers",
    title: "Reliable Delivery",
    description: "On-time and efficient project execution.",
  },
  {
    icon: "handshake",
    title: "Client-Focused",
    description: "Committed to long-term partnerships.",
  },
];

export const CTA_BANNER = {
  heading: "Let's Build Your Next Project Together",
  subheading:
    "Get in touch with our team for manpower solutions or facilities management.",
  phoneLabel: "+971 4 123 4567",
  phoneHref: "tel:+97141234567",
  ctaLabel: "Request a Quotation",
  ctaHref: "/contact",
  backgroundImage: "/images/hero-worker.jpg",
  backgroundAlt: "Industrial facility background",
};

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Manpower Solutions", href: "/services/manpower-solutions" },
  { label: "Facilities Management", href: "/services/facilities-management" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];