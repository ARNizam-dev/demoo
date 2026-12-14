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

export interface BusinessDivision {
  number: string;
  title: string;
  description: string;
  serviceAreas: string[];
  href: string;
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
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
}

export interface ProjectItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface WhyChooseUsItem {
  icon: "shield-check" | "users" | "layers" | "handshake";
  title: string;
  description: string;
}

export interface HeroSlide {
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const SITE_INFO = {
  brandName: "GTCGlobal",
  brandTagline: "GENERAL CONTRACTING",
  logoPath: "/images/logo.svg",
  location: "Dubai, UAE",
  phone: "+971 4 123 4567",
  phoneHref: "tel:+97141234567",
  email: "info@gtcglobal.ae",
  emailHref: "mailto:info@gtcglobal.ae",
  copyright: "© 2026 GTCGlobal. All rights reserved.",
  followUsLabel: "Follow Us",
  description:
    "GTCGlobal is a UAE-based manpower solutions and facilities management provider, delivering skilled professionals and integrated operational support across key industrial and commercial sectors.",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "linkedin", href: "#contact", ariaLabel: "Follow GTCGlobal on LinkedIn" },
  { name: "instagram", href: "#contact", ariaLabel: "Follow GTCGlobal on Instagram" },
  { name: "youtube", href: "#contact", ariaLabel: "Follow GTCGlobal on YouTube" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "#about" },
  {
    label: "Business Solutions",
    href: "#services",
    children: [
      { label: "Core Divisions", href: "#services" },
      { label: "Manpower Solutions", href: "#manpower-solutions" },
      { label: "Facilities Management", href: "#facilities-management" },
    ],
  },
  { label: "Projects", href: "#projects" },
  { label: "Accreditation", href: "#why-choose-us" },
  { label: "Careers", href: "#contact" },
  { label: "Contact Us", href: "#contact" },
];

export const NAV_CTA = {
  label: "Get a Quote",
  href: "#contact",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "MANPOWER SOLUTIONS & FACILITIES MANAGEMENT",
    heading: "Integrated Manpower & Facility Solutions",
    description:
      "Delivering skilled workforce and reliable facilities management services across key industries in the UAE.",
    image: "/images/hero-worker.jpg",
    imageAlt: "GTCGlobal industrial engineer overlooking UAE facility",
  },
  {
    eyebrow: "OIL & GAS • CIVIL • MECHANICAL • ELECTRICAL",
    heading: "Skilled Manpower. Reliable Solutions.",
    description:
      "Supplying qualified professionals and experienced personnel for industrial, construction, and technical operations.",
    image: "/images/service-mechanical.jpg",
    imageAlt: "Skilled mechanical technician inspecting industrial piping",
  },
  {
    eyebrow: "CLEANING • HOSPITALITY • SECURITY • OIL & GAS FACILITIES",
    heading: "Complete Facility Management Solutions",
    description:
      "Maintaining safe, clean, secure, and efficiently managed environments tailored to your operational needs.",
    image: "/images/service-offshore.jpg",
    imageAlt: "UAE onshore and offshore oil and gas facility operations",
  },
];

export const HERO_ACTIONS = {
  primaryLabel: "Business Solutions",
  primaryHref: "#services",
  secondaryLabel: "Contact Us",
  secondaryHref: "#contact",
};

export const STATS: StatItem[] = [
  { icon: "calendar", value: "5+", label: "Years of Experience" },
  { icon: "hard-hat", value: "100+", label: "Finished Projects" },
  { icon: "clock", value: "20+", label: "Ongoing Projects" },
  { icon: "users", value: "500+", label: "Skilled Professionals" },
  { icon: "building", value: "2", label: "Core Business Divisions" },
];

export const ABOUT_CONTENT = {
  label: "ABOUT GTCGLOBAL",
  heading: "A Trusted Partner for Manpower & Facilities Management",
  description:
    "GTCGlobal is a UAE-based manpower solutions and facilities management provider, delivering skilled resources and integrated operational support across industrial, construction, and commercial sectors.",
  image: "/images/about-crane.jpg",
  imageAlt: "Construction site with tower cranes in the UAE",
  pillars: [
    {
      icon: "target",
      title: "Our Mission",
      description:
        "Deliver reliable manpower and facilities management solutions.",
    },
    {
      icon: "eye",
      title: "Our Vision",
      description:
        "To be a leading and trusted partner in the UAE and beyond.",
    },
    {
      icon: "flag",
      title: "Our Goal",
      description:
        "To support our clients with the right people, expertise and execution.",
    },
  ] as AboutPillar[],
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
    href: "#manpower-solutions",
    image: "/images/service-mechanical.jpg",
    imageAlt: "Skilled engineering and technical manpower in the UAE",
  },
  {
    number: "02",
    title: "Facilities Management",
    description:
      "Delivering reliable facility support services to maintain safe, clean, secure and efficiently managed environments.",
    serviceAreas: [
      "Cleaning",
      "Hospitality",
      "Security",
      "Onshore & Offshore Oil & Gas Facilities",
    ],
    href: "#facilities-management",
    image: "/images/service-cleaning.jpg",
    imageAlt: "Commercial facilities management operations in Dubai",
  },
];

export const MANPOWER_SECTION = {
  label: "MANPOWER SOLUTIONS",
  heading: "Skilled Manpower. Reliable Solutions.",
  description:
    "GTCGlobal provides comprehensive manpower solutions designed to meet the workforce requirements of diverse industries. With experienced professionals and industry-focused expertise, we support businesses by supplying skilled and dependable personnel for industrial, construction and technical operations.",
};

export const MANPOWER_SERVICES: ServiceItem[] = [
  {
    id: "oil-gas",
    number: "01",
    title: "Oil & Gas",
    description:
      "With over three decades of experience in the Oil & Gas industry, we provide industrious manpower solutions to meet the diverse workforce requirements of oil and gas operations across the UAE.",
    image: "/images/service-oil-gas.jpg",
    imageAlt: "Oil and gas refinery infrastructure at dusk",
    icon: "fuel",
    href: "#contact",
  },
  {
    id: "civil-construction",
    number: "02",
    title: "Civil & Construction",
    description:
      "Our civil and construction division provides skilled professionals and experienced manpower to support building, infrastructure and construction projects. We help meet project requirements with qualified resources and industry expertise.",
    image: "/images/service-civil.jpg",
    imageAlt: "Commercial building construction with tower crane",
    icon: "building",
    href: "#contact",
  },
  {
    id: "mechanical",
    number: "03",
    title: "Mechanical",
    description:
      "We provide skilled mechanical manpower and technical resources to support industrial operations, mechanical installations and maintenance requirements. Our workforce solutions are designed to meet the demands of diverse mechanical projects.",
    image: "/images/service-mechanical.jpg",
    imageAlt: "Mechanical technician inspecting industrial piping",
    icon: "cog",
    href: "#contact",
  },
  {
    id: "electrical",
    number: "04",
    title: "Electrical",
    description:
      "Our electrical manpower solutions connect businesses with qualified electrical professionals and technicians to support industrial, commercial and infrastructure requirements.",
    image: "/images/service-electrical.jpg",
    imageAlt: "Electrical engineer working on industrial control panel",
    icon: "zap",
    href: "#contact",
  },
];

export const FACILITIES_SECTION = {
  label: "FACILITIES MANAGEMENT",
  heading: "Complete Facility Management Solutions.",
  description:
    "GTCGlobal delivers comprehensive facilities management solutions designed to support the smooth and efficient operation of business environments. From cleaning and hospitality to security and specialized oil and gas facility support, we provide dependable services tailored to our clients' operational needs.",
};

export const FACILITIES_SERVICES: ServiceItem[] = [
  {
    id: "cleaning-services",
    number: "01",
    title: "Cleaning Services",
    description:
      "We provide comprehensive and customizable cleaning services to maintain clean, hygienic and well-organized environments. Our cleaning solutions are tailored to meet different client requirements, ensuring consistent service quality and attention to detail.",
    image: "/images/service-cleaning.jpg",
    imageAlt: "Commercial cleaning professional maintaining corporate lobby",
    icon: "sparkles",
    href: "#contact",
  },
  {
    id: "hospitality-services",
    number: "02",
    title: "Hospitality Services",
    description:
      "We provide talented hospitality professionals for a wide range of hospitality establishments, including hotels, resorts, spas, clubs, restaurants, convention facilities, universities and food service companies.",
    image: "/images/service-hospitality.jpg",
    imageAlt: "Hospitality staff preparing luxury hotel dining hall",
    icon: "utensils",
    href: "#contact",
  },
  {
    id: "security-services",
    number: "03",
    title: "Security Services",
    description:
      "We provide professional security services designed to help businesses maintain safe and secure environments. Our security solutions focus on supporting everyday security requirements through dependable personnel and professional service.",
    image: "/images/service-security.jpg",
    imageAlt: "Professional security officer monitoring commercial facility",
    icon: "shield",
    href: "#contact",
  },
  {
    id: "onshore-offshore-facilities",
    number: "04",
    title: "Onshore & Offshore Oil & Gas Fields and Facilities",
    description:
      "We provide specialized manpower and facilities support for onshore and offshore oil and gas operations. With industry knowledge and experienced personnel, we support the operational requirements of demanding oil and gas environments.",
    image: "/images/service-offshore.jpg",
    imageAlt: "Offshore oil and gas facility operations",
    icon: "anchor",
    href: "#contact",
  },
];

export const PROJECTS_HEADER = {
  label: "OUR PROJECTS",
  heading: "Featured Projects",
  description: "A glimpse of the projects we've successfully delivered.",
  ctaLabel: "View All Projects",
  ctaHref: "#contact",
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "project-1",
    title: "Petrochemical Facility Expansion",
    image: "/images/project-1.jpg",
    alt: "Petrochemical refinery plant towers in the UAE",
  },
  {
    id: "project-2",
    title: "Commercial Tower Structural Works",
    image: "/images/project-2.jpg",
    alt: "Multi-story building construction with cranes",
  },
  {
    id: "project-3",
    title: "Industrial Piping & Plant Maintenance",
    image: "/images/project-3.jpg",
    alt: "Industrial facility pipelines and processing units",
  },
  {
    id: "project-4",
    title: "Energy Infrastructure Support",
    image: "/images/project-1.jpg",
    alt: "Industrial energy facility in Dubai",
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
  ctaLabel: "Get a Quote",
  ctaHref: "#contact",
  backgroundImage: "/images/hero-worker.jpg",
  backgroundAlt: "Industrial facility background",
};

export const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Manpower Solutions", href: "#manpower-solutions" },
  { label: "Facilities Management", href: "#facilities-management" },
  { label: "Featured Projects", href: "#projects" },
];
