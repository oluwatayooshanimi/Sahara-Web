export const navigation = [
  { label: "About", href: "/about" },
  { label: "Operations", href: "/operations" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Contact", href: "/contact" },
];

export const publicImages = {
  logo: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/saharalogobitmapwhite.svg",
  hero: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/CAWTHORNE-1-1024x576.jpg",
  upstream: "https://images.unsplash.com/photo-1690508313456-bf8c851e8319?auto=format&fit=crop&q=82&w=2400",
  aboutHero: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/Group-5.png",
  foundation: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/Solar.png",
  solar: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/Solar.png",
  wind: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/Wind.png",
  power: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/EgbinSustainabilityProject2016-245-scaled.jpg",
  infrastructure: "https://babajidehassan-hgilp-studio.wp.build/wp-content/uploads/2026/02/Isle-Centrum-2-of-5-scaled.jpg",
};

export const operations = [
  {
    name: "Upstream",
    number: "01",
    summary: "Leading independent E&P player with 8 oil and gas assets across Africa.",
    detail: "Asharami Energy leads our upstream work, from exploratory to mature producing fields. 1.3 billion+ 2P + 2C reserves. Target: 100,000 BPD.",
    image: publicImages.upstream,
    milestones: [
      ["8", "Assets in prolific basins"],
      ["100,000 BPD", "Five-year crude oil production target"],
      ["1.3 Billion+", "2P + 2C reserves"],
    ],
  },
  {
    name: "Midstream",
    number: "02",
    summary: "Africa's leading crude and products trading business — active across four continents.",
    detail: "80+ counterparties across Africa, Asia, Europe, and the Middle East. ~80 million barrels of crude and 4 million MT of refined products traded annually. LPG vessel capacity: 76,000 m³.",
    image: publicImages.wind,
    milestones: [
      ["16.73 Million", "Metric tonnes of oil equivalent traded"],
      ["76,000 m³", "LPG vessels capacity owned"],
      ["80+", "Trading counterparties"],
    ],
  },
  {
    name: "Downstream",
    number: "03",
    summary: "20+ years in petroleum procurement, bulk sales, and global distribution.",
    detail: "506 million litres combined storage across three continents. ISO 9001 certified, IATA partner. 600+ voyages and 1.2 billion+ litres sold since 2016.",
    image: publicImages.solar,
    milestones: [
      ["506 Million", "Litres storage capacity"],
      ["1.2 Billion+", "Litres volume sold since 2016"],
      [">600", "Voyages completed since 2009"],
    ],
  },
  {
    name: "Power",
    number: "04",
    summary: "The largest privately owned vertically integrated power company in Sub-Saharan Africa.",
    detail: "Portfolio: Egbin Power Plc — Sub-Saharan Africa's largest thermal plant — plus Afam, Eleme, Trans Amadi, and Omoku. 1,861 MW generation, 2,375 MW distribution, 1 million+ households.",
    image: publicImages.power,
    milestones: [
      ["1,861 MW", "Installed generation capacity"],
      ["2,375 MW", "Installed distribution capacity"],
      ["1 Million+", "Households serviced"],
    ],
  },
  {
    name: "Infrastructure",
    number: "05",
    summary: "Transformative infrastructure projects addressing critical deficits across Sub-Saharan Africa.",
    detail: "Through SIVC and Centrum Properties: oil & gas, real estate, hospitality, agriculture, healthcare, and utility concessions.",
    image: publicImages.infrastructure,
    milestones: [
      ["2013", "SIVC established"],
      ["8", "Core investment sectors"],
      ["SIVC + CPL", "Infrastructure delivery entities"],
    ],
  },
];

export const timeline = [
  {
    year: "1996",
    title: "In the beginning",
    text: "Our first company launched with a focus on petroleum products trading — the start of bringing energy to life.",
  },
  {
    year: "2001",
    title: "Bienvenue Sahara",
    text: "Expanded to Abidjan, Côte d'Ivoire — extending our West African footprint after Ghana in 2000.",
  },
  {
    year: "2006",
    title: "Upstream Expansion",
    text: "Acquired deepwater Niger Delta assets OPL 284 & 286. Commissioned West Africa's first non-IOC storage depot.",
  },
  {
    year: "2010",
    title: "Strategic Partnerships",
    text: "Strategic refining partnership with SIR in Côte d'Ivoire. Trading and storage operations launched in the UAE.",
  },
];

export const news = [
  {
    category: "Maritime",
    title: "Sahara Group's Mauritania Bunkering Operations Boost Africa's Maritime Trade Corridor",
    date: "May 2026",
    summary: "Sahara's Mauritania bunkering ops strengthen Africa's maritime energy supply.",
    image: publicImages.infrastructure,
  },
  {
    category: "Aviation",
    title: "Asharami Synergy Deepens Aviation Fuelling Leadership Through Global Partnerships at IATA Energy Forum",
    date: "Apr 2026",
    summary: "New partnerships at the IATA Energy Forum reinforce Asharami Synergy's African aviation lead.",
    image: publicImages.power,
  },
  {
    category: "Finance",
    title: "Sahara Energy Resource Wins TXF Revolving Credit Facility of the Year Award",
    date: "Mar 2026",
    summary: "TXF Revolving Credit Facility of the Year — recognition of Sahara's global commodity finance standing.",
    image: publicImages.wind,
  },
  {
    category: "Sustainability",
    title: "Sahara Group 2025 Sustainability Report Underscores 'Beyond Energy' Commitment Globally",
    date: "Feb 2026",
    summary: "Progress in stewardship, governance, and community impact — documented in Sahara's 2025 Sustainability Report.",
    image: publicImages.solar,
  },
  {
    category: "Power",
    title: "Sahara Power Group Advocates Digital Grid to Drive Reliable Power Supply",
    date: "Jan 2026",
    summary: "Sahara Power champions digital grid tech to boost reliability and accelerate energy access.",
    image: publicImages.power,
  },
];

export const offices = [
  {
    city: "Lagos",
    country: "Nigeria",
    address: "168B Ozumba Mbadiwe, Victoria Island, Lagos, Nigeria",
    phone: "+234 1 279 3800-4",
    email: "sahara@sahara-group.com",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    address: "2201 Reef Tower, Cluster O, Jumeirah Lakes Towers, Dubai, UAE",
    phone: "+971 4 392 8777",
    email: "sahara@sahara-group.com",
  },
];

// TODO: Confirm the full public regional-office addresses before launch.
export const contactMapOffices = [
  ["Sahara Group Ltd.", "168B Ozumba Mbadiwe, Victoria Island, Lagos, Nigeria."],
  ["Sahara Energy DMCC.", "2201 Reef Tower, Cluster O, Jumeirah Lakes Towers, Dubai, UAE."],
  ["Sahara Group Ghana.", "Accra, Ghana. Regional office details available on request."],
  ["Sahara Group Côte d'Ivoire.", "Abidjan, Côte d'Ivoire. Regional office details available on request."],
];

export const reports = [
  "2025 Sustainability Report",
  "Fostering Africa's Sustainability",
  "Beyond Energy, Towards Impact",
];
