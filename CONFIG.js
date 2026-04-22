// ==========================================
// SITE CONFIGURATION
// Shar-Scotty Plumbing — Miami, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Shar-Scotty Plumbing",
    companySlug: "shar-scotty-plumbing",
    tagline: "Miami's Trusted Master Plumber",
    phone: "(786) 678-8138",
    phoneRaw: "7866788138",
    email: "info@sharscottyplumbing.com",
    domain: "sharscottyplumbing.com",
    trade: "Plumbing",
    tradeType: "Plumbing",
    city: "Miami",
    state: "FL",
    address: "4201 NW 23rd Ave, Miami, FL 33142",
    fullAddress: "4201 NW 23rd Ave, Miami, FL 33142",
    hours: "Open 24 Hours",
    license: "Licensed & Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "wrench",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#0A2E4D",
    primaryDark: "#061D33",
    primaryLight: "#134068",
    accentColor: "#E87D3E",
    accentDark: "#C96A2F",
    accentLight: "#F09555",
    gold: "#E87D3E",
    green: "#28A745",
    gradientPrimary: "#0A2E4D",
    gradientAccent: "#E87D3E",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "24/7 Master Plumber — Every Budget Welcome",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  // ==========================================
  // PROMO BANNER
  // ==========================================
  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  // ==========================================
  // TRUST LOGOS
  // ==========================================
  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "5.0" },
      { name: "BBB", rating: null },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Shar-Scotty Plumbing | Master Plumber in Miami, FL | 24/7 Service",
      description: "Miami's trusted master plumber with 19 years experience. Fixture upgrades, water heaters, drain & sewer repair, bathroom plumbing & 24/7 emergency service. 5.0★ rated. Call (786) 678-8138.",
    },
    about: {
      title: "About Shar-Scotty Plumbing | Miami, FL Master Plumber",
      description: "Meet Carlos, master plumber with 19 years in the field. Shar-Scotty Plumbing serves Miami and surrounding communities with honest, affordable plumbing.",
    },
    services: {
      title: "Plumbing Services | Shar-Scotty Plumbing | Miami, FL",
      description: "Full-service plumbing in Miami — fixture installation, water heaters, shower & tub repair, drain cleaning, pipe repair, and 24/7 emergency service. Call (786) 678-8138.",
    },
    contact: {
      title: "Contact Shar-Scotty Plumbing | Miami Plumber | (786) 678-8138",
      description: "Contact Shar-Scotty Plumbing for plumbing services in Miami, FL. Available 24/7. Call (786) 678-8138 or request a free estimate.",
    },
    serviceArea: {
      title: "Plumbing Services in {{area}} | Shar-Scotty Plumbing",
      description: "Professional plumbing services in {{area}} from Shar-Scotty Plumbing. Fixtures, water heaters, drain repair & 24/7 emergency plumbing. Call (786) 678-8138.",
    },
    ourWork: {
      title: "Our Work | Shar-Scotty Plumbing | Miami, FL",
      description: "Browse completed plumbing projects by Shar-Scotty Plumbing — fixture upgrades, water heater installs, before & after valve replacements, and more in Miami.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/contact.webp",
    about: "/assets/clients/active/before-after-valve.webp",
    whyUs: "/assets/clients/active/rheem-water-heater.webp",
    contact: "/assets/clients/active/kitchen-faucet-granite.webp",
    og: "/assets/clients/active/contact.webp",
    favicon: "/favicon.svg",

    services: {
      "shower-tub-repair": "/assets/clients/active/before-after-shower.webp",
      "water-heater-service": "/assets/clients/active/rheem-water-heater.webp",
      "fixture-installation": "/assets/clients/active/kitchen-faucet-granite.webp",
      "drain-sewer-repair": "/assets/clients/active/sewer-line-repair.webp",
      "pipe-repair": "/assets/clients/active/crawlspace-pipe.webp",
      "bathroom-plumbing": "/assets/clients/active/tub-faucet-install.webp",
      "leak-detection": "/assets/clients/active/services/leak-detection.webp",
      "emergency-plumbing": "/assets/clients/active/services/emergency.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real plumbing projects completed for Miami-Dade homeowners",
      items: [
        { src: "/assets/clients/active/before-after-valve.webp", alt: "Before and after shower valve replacement" },
        { src: "/assets/clients/active/before-after-shower.webp", alt: "Before and after showerhead upgrade" },
        { src: "/assets/clients/active/rheem-water-heater.webp", alt: "Rheem Performance water heater installation" },
        { src: "/assets/clients/active/kitchen-faucet-granite.webp", alt: "Chrome kitchen faucet with granite countertop" },
        { src: "/assets/clients/active/tub-faucet-install.webp", alt: "Brushed nickel tub faucet installation" },
        { src: "/assets/clients/active/laundry-tub-install.webp", alt: "Laundry utility tub installation" },
        { src: "/assets/clients/active/soaker-tub-faucet.webp", alt: "Soaker tub with brushed nickel faucet" },
        { src: "/assets/clients/active/gas-water-heater.webp", alt: "Gas water heater with flex line hookup" },
        { src: "/assets/clients/active/sewer-line-repair.webp", alt: "Sewer line repair and replacement" },
        { src: "/assets/clients/active/bronze-shower-valve.webp", alt: "Oil-rubbed bronze shower valve installation" },
        { src: "/assets/clients/active/shower-pan-membrane.webp", alt: "Shower pan membrane waterproofing" },
        { src: "/assets/clients/active/crawlspace-pipe.webp", alt: "PVC drain pipe installation under house" },
      ],
    },
    fallback: "/assets/clients/active/contact.webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Miami's Trusted Master Plumber",
    badge: "19 Years Experience",
    headline: "Master Plumber Serving Miami",
    headlineAccent: "24 Hours a Day",
    subhead: "Shar-Scotty Plumbing provides expert plumbing for Miami and all of Miami-Dade County. Fixture upgrades, water heaters, drain repair, and 24/7 emergency service — every budget is welcome.",
    features: [
      "Free Estimates",
      "24/7 Emergency Service",
      "Every Budget Welcome"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Master Plumber",
        "5.0 ★ Google Rating",
        "20 Google Reviews",
        "19 Years Experience",
        "Serving Miami-Dade",
      ],
    },
    guaranteeBadge: {
      enabled: true,
      text: "100% Satisfaction Guaranteed",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Estimate",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Plumbing Estimate",
    subtitle: "Tell us about your plumbing issue and we'll get back to you fast.",
    formTitle: "Get Your Free Estimate",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Estimate",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What do you need? (faucet repair, water heater, drain cleaning, shower valve, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(786) 678-8138", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "Same-Day Service Available",
      "24/7 Emergency Availability",
      "Licensed & Insured",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "star", text: "5.0 Star Rated" },
    { icon: "shield", text: "Master Plumber" },
    { icon: "clock", text: "Open 24 Hours" },
    { icon: "check", text: "Every Budget Welcome" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Plumbing Services",
    subtitle: "Professional plumbing solutions for homes throughout Miami-Dade County",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "shower-tub-repair",
        title: "Shower & Tub Repair",
        shortDesc: "Shower valve replacements, tub faucets, showerhead upgrades, and complete tub/shower plumbing.",
        fullDesc: "Shar-Scotty Plumbing specializes in shower and tub upgrades. We replace old three-handle valves with modern single-handle units, upgrade showerheads, install tub faucets, and handle all shower and bathtub plumbing — with clean, professional results every time.",
        icon: "droplet",
        image: "/assets/clients/active/before-after-shower.webp",
        features: [
          "Valve Replacements",
          "Showerhead Upgrades",
          "Tub Faucet Install",
          "Before & After Results",
        ],
      },
      {
        id: "water-heater-service",
        title: "Water Heater Service",
        shortDesc: "Water heater installation, repair, and replacement — gas and electric units.",
        fullDesc: "We install and repair all types of water heaters including Rheem, AO Smith, and more. From electric units to gas water heaters with proper flex line hookups, Shar-Scotty Plumbing gets you hot water fast with quality installations.",
        icon: "fire",
        image: "/assets/clients/active/rheem-water-heater.webp",
        features: [
          "Gas & Electric Units",
          "All Major Brands",
          "Professional Installation",
          "Same-Day Service",
        ],
      },
      {
        id: "fixture-installation",
        title: "Fixture Installation",
        shortDesc: "Kitchen faucets, bathroom sinks, utility tubs, and fixture upgrades installed right.",
        fullDesc: "Upgrade your kitchen or bathroom with professional fixture installation from Shar-Scotty Plumbing. We install kitchen faucets, bathroom fixtures, laundry tubs, garbage disposals, and more — every connection tested and guaranteed leak-free.",
        icon: "tool",
        image: "/assets/clients/active/kitchen-faucet-granite.webp",
        features: [
          "Kitchen Faucets",
          "Bathroom Fixtures",
          "Laundry Tubs",
          "Garbage Disposals",
        ],
      },
      {
        id: "drain-sewer-repair",
        title: "Drain & Sewer Repair",
        shortDesc: "Sewer line repair, drain cleaning, and main line services for lasting results.",
        fullDesc: "Shar-Scotty Plumbing handles all drain and sewer work — from clogged kitchen drains to full sewer line repairs and replacements. We dig, repair, and restore your sewer system with quality PVC piping and proper grade for long-lasting results.",
        icon: "wrench",
        image: "/assets/clients/active/sewer-line-repair.webp",
        features: [
          "Sewer Line Repair",
          "Drain Cleaning",
          "Main Line Service",
          "PVC Pipe Work",
        ],
      },
      {
        id: "pipe-repair",
        title: "Pipe Repair & Replacement",
        shortDesc: "Leak repair, pipe replacement, and repiping for homes of all ages.",
        fullDesc: "From crawlspace pipe repairs to full repiping, Shar-Scotty Plumbing handles all pipe work. We fix leaks, replace corroded lines, and upgrade old plumbing with quality PVC and copper materials built to last in Miami's climate.",
        icon: "tool",
        image: "/assets/clients/active/crawlspace-pipe.webp",
        features: [
          "Leak Repair",
          "Pipe Replacement",
          "Crawlspace Work",
          "PVC & Copper",
        ],
      },
      {
        id: "bathroom-plumbing",
        title: "Bathroom Plumbing",
        shortDesc: "Complete bathroom plumbing — tubs, showers, toilets, vanities, and shower pans.",
        fullDesc: "Shar-Scotty Plumbing handles all bathroom plumbing including soaker tub installs, shower pan waterproofing, toilet installation, vanity hookups, and supply line connections. Quality work at a price that fits your budget.",
        icon: "droplet",
        image: "/assets/clients/active/tub-faucet-install.webp",
        features: [
          "Tub & Shower Install",
          "Toilet Installation",
          "Shower Pan Work",
          "Vanity Hookups",
        ],
      },
      {
        id: "leak-detection",
        title: "Leak Detection",
        shortDesc: "Find and fix hidden leaks before they cause costly water damage.",
        fullDesc: "Hidden leaks can cause thousands in water damage — especially in Miami's humid climate. Shar-Scotty Plumbing uses professional detection methods to locate leaks in walls, under slabs, and underground, then fixes them quickly.",
        icon: "tool",
        image: "/assets/clients/active/services/leak-detection.webp",
        features: [
          "Slab Leak Detection",
          "Wall & Ceiling Leaks",
          "Underground Leaks",
          "Water Bill Savings",
        ],
      },
      {
        id: "emergency-plumbing",
        title: "Emergency Plumbing",
        shortDesc: "24/7 emergency plumbing — burst pipes, major leaks, sewer backups, and more.",
        fullDesc: "Plumbing emergencies don't wait — and neither does Shar-Scotty Plumbing. We're available 24 hours a day for burst pipes, major leaks, sewer backups, and any urgent plumbing situation in Miami and Miami-Dade County.",
        icon: "zap",
        image: "/assets/clients/active/services/emergency.webp",
        features: [
          "Available 24/7",
          "Burst Pipe Response",
          "Sewer Backup Service",
          "Emergency Leak Repair",
        ],
      },
    ],
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      {
        number: "1",
        title: "Call or Text Carlos",
        desc: "Tell us about your plumbing problem. We'll ask a few questions and schedule a time that works — often the same day.",
      },
      {
        number: "2",
        title: "Get an Honest Price",
        desc: "Carlos arrives on time, diagnoses the issue, and gives you a clear price before any work begins — every budget is welcome.",
      },
      {
        number: "3",
        title: "Problem Fixed Right",
        desc: "We fix it right the first time with quality materials, clean up the work area, and make sure you're 100% satisfied.",
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Miami Trusts Shar-Scotty Plumbing",
    subtitle: "Master plumber with 19 years experience — honest work at honest prices.",
    image: null,
    items: [
      {
        icon: "star",
        title: "Perfect 5.0-Star Rating",
        description: "20 Google reviews — all 5 stars. Our customers trust us for quality plumbing work and honest, affordable pricing.",
      },
      {
        icon: "shield",
        title: "Master Plumber",
        description: "Carlos is a master plumber with 19 years of hands-on experience. You get expert-level work on every job, big or small.",
      },
      {
        icon: "clock",
        title: "24/7 Availability",
        description: "Plumbing emergencies don't follow a schedule. Call or text us anytime — day or night — and we'll be there.",
      },
      {
        icon: "check",
        title: "Every Budget Welcome",
        description: "We believe everyone deserves quality plumbing. We work with every budget to find a solution that fits your needs.",
      },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Projects",
    subtitle: "See the quality and care we bring to every plumbing job.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "20", label: "Google Reviews" },
    { value: "5.0", label: "Google Rating" },
    { value: "19", label: "Years Experience" },
    { value: "24/7", label: "Availability" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What Our Customers Say",
    subtitle: "Real reviews from real Miami-Dade homeowners",
    google: {
      enabled: true,
      rating: 5.0,
      reviewCount: 20,
      url: "",
    },
    items: [
      {
        text: "Carlos is the real deal. He replaced our old shower valves and the before and after was night and day. Fair price, professional work, and he cleaned up after himself. Highly recommend Shar-Scotty Plumbing.",
        author: "Google Reviewer",
        location: "Miami, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Called for a water heater replacement and Carlos had a new Rheem unit installed the same day. Great price, quality installation, and he explained everything. Five stars all the way.",
        author: "Google Reviewer",
        location: "Hialeah, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Best plumber in Miami. Honest pricing, shows up when he says he will, and does quality work. We've used Shar-Scotty for everything from faucet installs to sewer repairs. Won't call anyone else.",
        author: "Google Reviewer",
        location: "Miami Gardens, FL",
        rating: 5,
        avatar: null,
      },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Need a Plumber You Can Trust?",
    subtitle: "Shar-Scotty Plumbing is here for all your plumbing needs — every budget is welcome. Call or text Carlos today for a free estimate.",
    buttonText: "Get a Free Estimate",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Answers to common plumbing questions from Miami homeowners.",
    items: [
      {
        question: "Do you offer free estimates?",
        answer: "Yes! We provide free estimates for most plumbing work. Call or text (786) 678-8138 to get started.",
      },
      {
        question: "Are you available for emergencies?",
        answer: "Absolutely. We offer 24/7 emergency plumbing service throughout Miami-Dade County. Call anytime — day or night.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve Miami, Hialeah, Miami Gardens, Opa-locka, North Miami, Doral, Miami Beach, Coral Gables, and communities throughout Miami-Dade County.",
      },
      {
        question: "Are you a licensed master plumber?",
        answer: "Yes. Carlos is a licensed master plumber with 19 years of experience. Shar-Scotty Plumbing is fully licensed and insured in the state of Florida.",
      },
      {
        question: "Do you work with all budgets?",
        answer: "Yes. We believe everyone deserves quality plumbing. We'll work with your budget to find a solution that gets the job done right without breaking the bank.",
      },
      {
        question: "Can you replace my shower valve?",
        answer: "Yes. We specialize in shower valve replacements — upgrading old three-handle valves to modern single-handle units. Check our before and after photos to see the difference.",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Shar-Scotty Plumbing — Miami's trusted master plumber with 19 years experience. Fixture installs, water heaters, drain repair, and 24/7 emergency plumbing. Every budget welcome.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Shar-Scotty Plumbing",
    subtitle: "Master plumber serving Miami for 19 years",
    story: {
      title: "Our Story",
      image: "/assets/clients/active/before-after-valve.webp",
      paragraphs: [
        "Hi, I'm Carlos — master plumber with 19 years in the field. I started Shar-Scotty Plumbing because I love helping people with their plumbing needs and I believe everyone deserves quality work at a fair price, no matter their budget.",
        "From simple faucet repairs and shower valve upgrades to water heater installations and sewer line repairs, I handle it all personally. When you call Shar-Scotty Plumbing, you get a real master plumber — not a trainee or subcontractor.",
        "With a perfect 5.0-star Google rating and 20 reviews, my reputation speaks for itself. I show up on time, give you an honest price, do quality work, and clean up when I'm done. That's the Shar-Scotty way.",
      ],
    },
    values: {
      title: "Why I'm Different",
      subtitle: "What sets Shar-Scotty Plumbing apart",
      items: [
        {
          icon: "shield",
          title: "Master Plumber",
          description: "19 years of hands-on experience. You get expert-level work from a licensed master plumber on every single job.",
        },
        {
          icon: "check",
          title: "Every Budget Welcome",
          description: "I work with every budget. Quality plumbing shouldn't only be for those who can afford premium prices.",
        },
        {
          icon: "star",
          title: "Honest & Reliable",
          description: "I show up when I say I will, charge what I quote, and do the job right. 20 five-star reviews back that up.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The professional behind Shar-Scotty Plumbing",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Get in touch for a free estimate or emergency service.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114000!2d-80.25!3d25.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b0a20ec8c111%3A0xff96f271ddad4f65!2sMiami%2C%20FL!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a plumbing problem? Call or text Carlos.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Sunday", time: "Open 24 Hours" },
    ],
    emergencyNote: "Emergency? Call (786) 678-8138 now",
    formTitle: "Request an Estimate",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Service Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "Tell us about your plumbing issue", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Estimate",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Professional plumbing services throughout Miami-Dade County",
    description: "Shar-Scotty Plumbing provides professional plumbing throughout Miami and all of Miami-Dade County. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d228000!2d-80.25!3d25.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b0a20ec8c111%3A0xff96f271ddad4f65!2sMiami%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: [
        "Miami",
        "Hialeah",
        "Miami Gardens",
        "Opa-locka",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout the region",
      areas: [
        "North Miami",
        "Doral",
        "Miami Beach",
        "Coral Gables",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "miami",
      name: "Miami",
      slug: "miami",
      headline: "Master Plumber in Miami, FL",
      description: "Shar-Scotty Plumbing is proud to serve Miami with 19 years of master plumber experience. Fixture installs, water heaters, drain repair, and 24/7 emergency plumbing — every budget welcome.",
      features: ["Free estimates", "Same-day service", "Master plumber", "Open 24 hours"],
      neighborhoods: ["Brownsville", "Liberty City", "Little Havana", "Allapattah"],
      mapEmbedUrl: "https://www.google.com/maps?q=Miami,+FL&output=embed",
    },
    {
      id: "hialeah",
      name: "Hialeah",
      slug: "hialeah",
      headline: "Plumber in Hialeah, FL",
      description: "Professional plumbing services for Hialeah homes. Shar-Scotty Plumbing handles fixture installs, water heaters, shower repairs, and emergency plumbing.",
      features: ["Free estimates", "Fast response", "Licensed & insured", "Every budget welcome"],
      neighborhoods: ["Hialeah", "Hialeah Gardens", "Palm Springs North", "Miami Lakes"],
      mapEmbedUrl: "https://www.google.com/maps?q=Hialeah,+FL&output=embed",
    },
    {
      id: "miami-gardens",
      name: "Miami Gardens",
      slug: "miami-gardens",
      headline: "Plumber in Miami Gardens, FL",
      description: "Shar-Scotty Plumbing serves Miami Gardens with expert plumbing — fixture upgrades, water heaters, pipe repair, and 24/7 emergency service.",
      features: ["Free estimates", "Master plumber", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Miami Gardens", "Carol City", "Norland", "Scott Lake"],
      mapEmbedUrl: "https://www.google.com/maps?q=Miami+Gardens,+FL&output=embed",
    },
    {
      id: "opa-locka",
      name: "Opa-locka",
      slug: "opa-locka",
      headline: "Plumber in Opa-locka, FL",
      description: "Trusted plumbing services in Opa-locka from Shar-Scotty Plumbing. Water heaters, drain cleaning, fixture installs, and emergency plumbing — every budget welcome.",
      features: ["Free estimates", "Quality workmanship", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Opa-locka", "Bunche Park", "Opa-locka North"],
      mapEmbedUrl: "https://www.google.com/maps?q=Opa-locka,+FL&output=embed",
    },
    {
      id: "north-miami",
      name: "North Miami",
      slug: "north-miami",
      headline: "Plumber in North Miami, FL",
      description: "Shar-Scotty Plumbing provides North Miami with reliable plumbing services. From routine repairs to emergency calls, we're here 24/7.",
      features: ["Free estimates", "Same-day service", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["North Miami", "North Miami Beach", "Aventura", "Sunny Isles"],
      mapEmbedUrl: "https://www.google.com/maps?q=North+Miami,+FL&output=embed",
    },
    {
      id: "doral",
      name: "Doral",
      slug: "doral",
      headline: "Plumber in Doral, FL",
      description: "Professional plumbing for Doral homes and businesses. Shar-Scotty Plumbing handles water heaters, fixture installs, drain repair, and more.",
      features: ["Free estimates", "Honest pricing", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Doral", "Doral Isles", "Downtown Doral"],
      mapEmbedUrl: "https://www.google.com/maps?q=Doral,+FL&output=embed",
    },
    {
      id: "miami-beach",
      name: "Miami Beach",
      slug: "miami-beach",
      headline: "Plumber in Miami Beach, FL",
      description: "Shar-Scotty Plumbing serves Miami Beach with expert plumbing — shower repairs, fixture upgrades, water heaters, and 24/7 emergency service.",
      features: ["Free estimates", "Fast scheduling", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["South Beach", "Mid-Beach", "North Beach", "Surfside"],
      mapEmbedUrl: "https://www.google.com/maps?q=Miami+Beach,+FL&output=embed",
    },
    {
      id: "coral-gables",
      name: "Coral Gables",
      slug: "coral-gables",
      headline: "Plumber in Coral Gables, FL",
      description: "Reliable plumbing services in Coral Gables from Shar-Scotty Plumbing. Fixture installations, pipe repair, water heaters, and emergency plumbing.",
      features: ["Free estimates", "Residential & commercial", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Coral Gables", "Coconut Grove", "South Miami", "Pinecrest"],
      mapEmbedUrl: "https://www.google.com/maps?q=Coral+Gables,+FL&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Estimate",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Estimate",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "24/7 Emergency Plumbing",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  // ==========================================
  // TRACKING / ANALYTICS
  // ==========================================
  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

// Make CONFIG globally available
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
