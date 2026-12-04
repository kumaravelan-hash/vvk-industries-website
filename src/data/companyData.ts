export interface ProductItem {
  id: string;
  name: string;
  category: string;
  countLabel: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  image: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: string;
  completionYear: string;
  description: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  image: string;
  highlights: string[];
}

export interface AlbumItem {
  id: string;
  title: string;
  category: 'Signboard' | 'Infrastructure' | 'Entrance' | 'Manufacturing' | 'Service' | 'Videos' | 'Images';
  description: string;
  image: string;
  videoUrl?: string;
  badge: string;
}

export const COMPANY_INFO = {
  name: "VVK Industries Private Limited",
  shortName: "VVK Industries",
  groupName: "VVK Group",
  logoUrl: "/images/VVK Industries Metallic Logo.png",
  website: "vvkindustries.com",
  websiteUrl: "http://vvkindustries.com/",
  legacy: "Since 1984",
  established: "Since 1984",
  foundedYear: "1984",
  historySummary: "VVK Group was founded in 1984. Over 40 years of precision engineering and industrial machinery excellence.",
  legacyYears: "Since 1984 • 40+ Years of Manufacturing Excellence",
  cin: "U29190TN2022PTC149865",
  gstin: "33AAICV5551A1ZM",
  iec: "AAICV5551A",
  banker: "State Bank of India (SBI)",
  phone: "+91-9884041145",
  phoneDisplay: "+91-9884041145 / +91-9884141145",
  email: "vvkindustries@gmail.com",
  secondaryEmail: "vvkindusequip@gmail.com",
  
  // Key Leadership
  leadership: [
    { name: "V. Vijayakumar", role: "Founder / Managing Director", email: "vijay@vvkindustries.com", phone: "+91-9884041145" },
    { name: "Gayathri", role: "Director", email: "gayathri@vvkindustries.com", phone: "+91-9962521145" },
    { name: "Praveen Kumar", role: "Director", email: "praveen@vvkindustries.com", phone: "+91-9884141145" },
  ],
  leadershipSummary: "V. Vijayakumar, Gayathri, and Praveen Kumar",
  gmapUrl: "https://maps.app.goo.gl/PtTp9yE5en28MHpJ8",
  
  employees: "30",
  area: "Over 11,000 Sq.ft workspace",
  associatedMembers: "7 associated members on LinkedIn",
  industry: "Automation Machinery Manufacturing",
  natureOfBusiness: "Manufacturing company",
  additionalBusiness: "Factory / Manufacturing, Import, Export",
  locationBadge: "Manali, Chennai, Tamil Nadu",
  
  // Exact Registered Address from PDF
  address: {
    full: "76/2, Padavattamman Koil St, K.K. Thazhai, Bhaktavatsalam Nagar, Manali, Chennai, Tamil Nadu 600051",
    line1: "76/2, Padavattamman Koil St, K.K. Thazhai",
    line2: "Bhaktavatsalam Nagar, Manali",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600051",
    country: "India",
  },
  
  directorStatement: "To provide superior quality turn-key solutions through custom design, manufacturing, installation and support of plant-related systems.",
  directorQuote: "We are here to work with our customers to continuously enhance their manufacturing competitiveness to global standards by providing custom specific solutions of high quality Tyre Building Machineries. We create exceptional value for customers by being close to them and providing them with high level of service.",
  howWeWork: "It is a cycle of exploring the customer's needs, training new skills, manufacturing a great product, and gaining trust from customers through quality and partnering with them to create new products.",
  
  companyOverviewParagraph: "VVK Group was founded in 1984. With our skills and experience, we have become one of the leaders in the manufacturing industries catering to design and manufacturing needs of a wide range of clients. Over the years we have ventured into manufacturing of automotive tyre building machineries. Our high quality products and services have helped in emerged as a major supplier for many leading tyre companies. Our team of skilled professionals have over 37 years of experience in manufacturing precision engineered products. We ensure that quality and reliability of Our products and services is at par with international standards. All the instruments, gauges, jig and fixtures and machines are regularly maintained and calibrated. The standard practices include detailed testing, identification and traceability from raw material to finish product.",
  
  historyParagraph: "VVK Group was founded in 1984. With our skills and experience, we have become one of the leaders in the manufacturing industries catering to design and manufacturing needs of a wide range of clients. Over the years we have ventured into manufacturing of automotive tyre building machineries. Our high quality products and services have helped in emerged as a major supplier for many leading tyre companies. Our team of skilled professionals have over 37 years of experience in manufacturing precision engineered products. We ensure that quality and reliability of Our products and services is at par with international standards. All the instruments, gauges, jig and fixtures and machines are regularly maintained and calibrated. The standard practices include detailed testing, identification and traceability from raw material to finish product.",
};

export const CLIENT_LOGOS = [
  {
    name: "MRF",
    subtext: "MRF Tyres Limited",
    highlight: "Automotive Tyre Building Machinery",
  },
  {
    name: "apollo",
    subtext: "Apollo Tyres Ltd",
    highlight: "Precision SPMs & Tooling",
  },
  {
    name: "Chevron Oronite",
    subtext: "Chevron Oronite India",
    highlight: "Heavy Duty Process Machinery",
  },
  {
    name: "CEAT",
    subtext: "CEAT Specialty Tyres",
    highlight: "Band Building Systems",
  },
  {
    name: "JK Tyre",
    subtext: "JK Tyre & Industries",
    highlight: "Safety Chuck Units",
  },
  {
    name: "TVS Srichakra",
    subtext: "TVS Eurogrip",
    highlight: "SPM & Automation",
  },
];

export const CORE_DOMAINS = [
  {
    domain: "Automation & Industrial Machinery",
    description: "Specializes in Special Purpose Machines (SPMs), automotive tyre building machinery, testing and traceability equipment, gauges, jigs, and fixtures.",
    tags: ["SPM Machines", "Tyre Machinery", "Testing & Traceability", "Gauges, Jigs & Fixtures"],
    image: "/images/project-hero.jpg",
  },
  {
    domain: "Energy Solutions",
    description: "Manufactures and supplies high-performance lithium-ion and inverter batteries (including LiFePO4 packs and the Enzolt series).",
    tags: ["Lithium-Ion Battery", "LiFePO4 Packs", "Enzolt Series", "Inverter Batteries"],
    image: "https://images.pexels.com/photos/18471453/pexels-photo-18471453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    domain: "Packaging & Processing",
    description: "Produces automatic bottle labelling machines, industrial scissor lifts, safety chucks, and band building equipment.",
    tags: ["Bottle Labelling Machines", "Scissor Lifts", "Band Building Equipment", "Safety Chucks"],
    image: "https://images.pexels.com/photos/13095187/pexels-photo-13095187.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: "01",
    title: "Design Solution (DFM)",
    shortDesc: "Refining innovative designs through the Design for Manufacture (DFM) process for cost-effective production at scale.",
    fullDesc: "Our team works with you to take your innovative designs and refine them through the Design for Manufacture (DFM) process, ensuring the most cost-effective and functional design for manufacturing your product at scale.",
    iconName: "Cpu",
    features: ["Design for Manufacture (DFM)", "Legacy drawings to solid CAD", "Custom mechanical engineering", "Cost-effective scale optimization"],
  },
  {
    number: "02",
    title: "Customized Products",
    shortDesc: "In-house design team partnering with you to create, prototype, and fabricate your company's exact needs.",
    fullDesc: "Our In-House Design team will work with you to create, prototype, and fabricate your company's specific industrial machinery and equipment requirements.",
    iconName: "Layers",
    features: ["In-house prototyping", "Custom fabrication", "Turn-key plant systems", "Bespoke tooling & fixtures"],
  },
  {
    number: "03",
    title: "Reverse Engineering",
    shortDesc: "Deeply studying products and applications to reverse engineer and prototype with precision using CAD design data.",
    fullDesc: "Any product can be reverse engineered with the precision it requires. We deeply study the product and its application, understand the mechanics, and quickly prototype using accurate CAD design data.",
    iconName: "Wrench",
    features: ["Precision 3D CAD scanning", "Mechanical & functional analysis", "Rapid prototyping", "Exceeding OEM tolerances"],
  },
  {
    number: "04",
    title: "New Product Development",
    shortDesc: "Full product development lifecycle from conceptualization to implementation and ongoing support.",
    fullDesc: "We follow the complete product development lifecycle right from conceptualization to implementation and support, applying efficient engineering standards to deliver permanent solutions.",
    iconName: "Cog",
    features: ["Concept to commissioning", "PLC/HMI automation", "Testing & traceability", "International quality standards"],
  },
  {
    number: "05",
    title: "Machine Manufacturing",
    shortDesc: "Manufacturing Band Building Machines, Bead Flipping Machines, Splicing Windup, TBM Let-Off, Shredders & Conveyors.",
    fullDesc: "We manufacture precision heavy-duty tyre building and industrial machinery including Band Building Machines, Bead Flipping Machines, Splicing Windup Machines, TBM LET-OFF With Conveyor, IL Body Ply, Inner Thread Cassettes, Polymer Shredders, and all types of conveyors.",
    iconName: "ShieldCheck",
    features: ["Band Building & Bead Flipping", "Splicing Windup & TBM Let-Off", "IL Body Ply & Thread Cassettes", "Polymer Shredder & Conveyors"],
  },
  {
    number: "06",
    title: "Machine Repair & Refurbishment",
    shortDesc: "Highly skilled machine repair team to rebuild and refurbish your machinery as a cost-effective alternative to buying new.",
    fullDesc: "VVK's highly skilled machine repair team can rebuild and refurbish your existing machinery, offering a cost-effective alternative to buying new equipment while restoring peak performance.",
    iconName: "Headphones",
    features: ["Complete machine rebuilding", "Cost-effective refurbishment", "Calibration & alignment", "Direct support: +91-9884041145"],
  },
];

export const PRODUCT_CATEGORIES_DATA = [
  { name: "Band Building Machine", count: 1, label: "1 product available" },
  { name: "Bead Flipping Machine", count: 1, label: "1 product available" },
  { name: "Splicing Windup Machine", count: 1, label: "1 product available" },
  { name: "TBM LET-OFF With Conveyor", count: 1, label: "1 product available" },
  { name: "IL Body Ply", count: 1, label: "1 product available" },
  { name: "Inner Thread Cassettes", count: 1, label: "1 product available" },
  { name: "Polymer Shredder", count: 1, label: "1 product available" },
  { name: "All Types of Conveyor", count: 1, label: "1 product available" },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: "band-building-machine",
    name: "Band Building Machine",
    category: "Band Building Machine",
    countLabel: "1 product available",
    description: "Heavy-duty Band Building Machine engineered with green/orange/yellow structural framing, safety guarding, drive motors, pneumatic lines, and digital readout control panels.",
    features: ["3D CAD & physical build precision", "Pneumatic & servo drive integration", "Digital readout control panels", "Full safety guarding"],
    specs: {
      "Frame": "Heavy-Duty Structural Steel",
      "Control": "PLC + Digital Readout Panel",
      "Application": "Automotive Tyre Band Building",
    },
    image: "/images/01-band-building-machine-view-1.png",
  },
  {
    id: "bead-flipping-machine",
    name: "Bead Flipping Machine",
    category: "Bead Flipping Machine",
    countLabel: "1 product available",
    description: "Heavy-duty blue and orange frame mounted on caster wheels with dual motor/reel assemblies, overhead/side rollers, conveyor section, and HMI/control box.",
    features: ["Dual motor/reel assemblies", "Overhead & side guide rollers", "Integrated conveyor section", "HMI / PLC control box"],
    specs: {
      "Mobility": "Heavy-Duty Caster Wheels",
      "Drive": "Dual Motor / Reel Assembly",
      "Application": "Tyre Bead Flipping & Wrapping",
    },
    image: "/images/03-bead-flipping-machine.png",
  },
  {
    id: "splicing-windup-machine",
    name: "Splicing Windup Machine",
    category: "Splicing Windup Machine",
    countLabel: "1 product available",
    description: "Splicing Windup Machine featuring large reel/winding structures inside perimeter safety fencing/bollards paired with a green belt conveyor unit and control enclosure.",
    features: ["3D CAD layout & shop-floor build", "Perimeter safety fencing & bollards", "Integrated green belt conveyor", "Dedicated control enclosure"],
    specs: {
      "Safety": "Perimeter Fencing & Bollards",
      "Conveyor": "Integrated Belt Conveyor",
      "Application": "Tyre Ply Splicing & Windup",
    },
    image: "/images/04-splicing-windup-machine.png",
  },
  {
    id: "tbm-let-off-with-conveyor",
    name: "TBM LET-OFF With Conveyor",
    category: "TBM LET-OFF With Conveyor",
    countLabel: "1 product available",
    description: "Light grey/silver heavy-duty let-off/spooling frame on yellow caster wheels with machined slotted disc flanges, tensioning/spring mechanism, and black cross-bar/roller hardware.",
    features: ["Machined slotted disc flanges", "Spring-assisted tensioning", "Yellow heavy-duty caster wheels", "Black cross-bar & roller hardware"],
    specs: {
      "Finish": "Industrial Silver / Grey",
      "Tensioning": "Spring & Mechanical Hub",
      "Application": "Tyre Building Machine Let-Off",
    },
    image: "https://images.pexels.com/photos/13095187/pexels-photo-13095187.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: "il-body-ply",
    name: "IL Body Ply",
    category: "IL Body Ply",
    countLabel: "1 product available",
    description: "Precision Inner Liner (IL) Body Ply handling and feeding unit engineered for continuous automotive tyre building lines.",
    features: ["Precision ply alignment", "Smooth material feeding", "Heavy-duty steel construction", "Low-maintenance operation"],
    specs: {
      "Type": "Inner Liner Body Ply Unit",
      "Integration": "TBM Line Compatible",
      "Application": "Tyre Carcass Body Ply",
    },
    image: "/images/06-il-body-ply-unit.png",
  },
  {
    id: "inner-thread-cassettes",
    name: "Inner Thread Cassettes",
    category: "Inner Thread Cassettes",
    countLabel: "1 product available",
    description: "Precision-machined multi-segment cylindrical/drum & cassette assembly with slotted/cutout metal segments, linear guide blocks, fasteners, and heavy central shaft.",
    features: ["Multi-segment slotted metal drum", "Linear guide blocks", "Heavy central precision shaft", "High-durability alloy construction"],
    specs: {
      "Tolerance": "Sub-micron CNC Machined",
      "Guides": "Precision Linear Guide Blocks",
      "Application": "Inner Thread & Drum Assembly",
    },
    image: "/images/08-thread-cassettes.png",
  },
  {
    id: "polymer-shredder",
    name: "Polymer Shredder",
    category: "Polymer Shredder",
    countLabel: "1 product available",
    description: "Industrial blue housing Polymer Shredder with a large orange belt/pulley guard, feed/discharge conveyor integration, and dedicated control panel.",
    features: ["Large orange belt/pulley guard", "Feed & discharge conveyor ready", "Industrial blue heavy housing", "Dedicated control panel"],
    specs: {
      "Housing": "Heavy-Duty Industrial Blue",
      "Safety": "Full Belt & Pulley Guard",
      "Application": "Polymer & Rubber Shredding",
    },
    image: "/images/09-polymer-shredder.png",
  },
  {
    id: "all-types-of-conveyor",
    name: "All Types of Conveyor",
    category: "All Types of Conveyor",
    countLabel: "1 product available",
    description: "Multi-roller conveyors (blue frame with silver rollers and control box; green frame with lower drive motors/pulleys) and chevron/roller Surge Conveyor frames.",
    features: ["Multi-roller & belt conveyors", "Chevron/roller Surge Conveyors", "Lower drive motors & pulleys", "Custom lengths & control boxes"],
    specs: {
      "Variants": "Roller, Belt & Surge Conveyor",
      "Drive": "Geared Motor & Pulley",
      "Application": "Industrial Material Handling",
    },
    image: "/images/10-roller-conveyors.png",
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "proj-1",
    title: "1. Band Building Machine",
    client: "MRF / Apollo Tyres",
    category: "Automotive Tyre Machinery",
    completionYear: "2024",
    description: "Fully synchronized Band Building Machine engineered for multi-ply tyre carcass layups with precision tension control and automated safety guarding.",
    metrics: [
      { label: "Cycle Reduction", value: "28%" },
      { label: "Tolerance", value: "±0.05 mm" },
      { label: "Uptime Rating", value: "99.4%" },
    ],
    tags: ["Band Building", "Tyre Machinery", "Automation"],
    image: "/images/01-band-building-machine-view-1.png",
    highlights: [
      "Precision servo-driven ply feed and let-off",
      "Heavy-duty safety guarding and PLC control",
      "Turn-key installation and plant commissioning",
    ],
  },
  {
    id: "proj-2",
    title: "2. Bead Flipping Machine",
    client: "Leading Tyre Manufacturers",
    category: "Automotive Tyre Machinery",
    completionYear: "2024",
    description: "Custom-engineered Bead Flipping Machine with digital control panel, precision dual-mandrel assembly, and high-speed automated bead wrapping.",
    metrics: [
      { label: "Precision", value: "±0.1 mm" },
      { label: "Cycle Speed", value: "High" },
      { label: "Reliability", value: "99.5%" },
    ],
    tags: ["Bead Flipping", "Tyre Building", "Custom SPM"],
    image: "/images/03-bead-flipping-machine.png",
    highlights: [
      "3D CAD designed and prototyped in-house",
      "Digital PLC & HMI operator interface",
      "Consistent bead-to-flipper alignment",
    ],
  },
  {
    id: "proj-3",
    title: "3. Splicing Windup",
    client: "Automotive Tyre Plants",
    category: "Automotive Tyre Machinery",
    completionYear: "2024",
    description: "Automated Splicing Windup Machine featuring dual-motor tensioning, HMI touch control, and precision conveyor integration for tyre ply processing.",
    metrics: [
      { label: "Line Speed", value: "Synchronized" },
      { label: "Control", value: "PLC / HMI" },
      { label: "Build", value: "Heavy Duty" },
    ],
    tags: ["Splicing Windup", "Tyre Machinery", "HMI"],
    image: "/images/04-splicing-windup-machine.png",
    highlights: [
      "Dual-drive synchronized windup rollers",
      "Integrated operator HMI touchscreen",
      "Mobile heavy-duty industrial frame",
    ],
  },
  {
    id: "proj-4",
    title: "4. TBM LET-OFF With Conveyor",
    client: "Tier-1 Tyre Manufacturers",
    category: "Automotive Tyre Machinery",
    completionYear: "2024",
    description: "Tyre Building Machine (TBM) Let-Off unit integrated with an automated belt conveyor and full perimeter safety fencing.",
    metrics: [
      { label: "Integration", value: "TBM Ready" },
      { label: "Safety", value: "Full Mesh" },
      { label: "Design", value: "DFM / CAD" },
    ],
    tags: ["TBM Let-Off", "Conveyor", "Tyre Building"],
    image: "/images/05-tbm-let-off-with-conveyor.png",
    highlights: [
      "Seamless CAD-to-floor fabrication",
      "Integrated green-belt transfer conveyor",
      "Perimeter safety interlocks",
    ],
  },
  {
    id: "proj-5",
    title: "5. IL Body Ply",
    client: "Tyre Manufacturing Plants",
    category: "Automotive Tyre Machinery",
    completionYear: "2024",
    description: "Heavy-duty Inner Liner (IL) Body Ply cassette cart engineered for smooth material handling, quick loading, and zero-defect ply feeding.",
    metrics: [
      { label: "Mobility", value: "Heavy Casters" },
      { label: "Precision", value: "Calibrated" },
      { label: "Finish", value: "Industrial" },
    ],
    tags: ["IL Body Ply", "Material Handling", "Tyre"],
    image: "/images/06-il-body-ply-unit.png",
    highlights: [
      "Precision-machined locking hubs",
      "Spring-assisted tensioning mechanism",
      "Heavy-duty industrial caster wheels",
    ],
  },
  {
    id: "proj-6",
    title: "6. Thread Cassetes",
    client: "Automotive Tyre Industry",
    category: "Automotive Tyre Machinery",
    completionYear: "2024",
    description: "Custom-fabricated Inner Thread Cassettes with multi-spoke precision reels for continuous tyre building line feeding.",
    metrics: [
      { label: "Capacity", value: "High Volume" },
      { label: "Balance", value: "Dynamic" },
      { label: "Durability", value: "10+ Years" },
    ],
    tags: ["Thread Cassettes", "Tyre Building", "Tooling"],
    image: "/images/08-thread-cassettes.png",
    highlights: [
      "Reinforced structural steel frame",
      "Smooth-rolling precision bearing hubs",
      "Forklift-ready base slots",
    ],
  },
  {
    id: "proj-7",
    title: "7. Tyre Building Drum",
    client: "MRF / Apollo Tyres",
    category: "Precision Engineering",
    completionYear: "2024",
    description: "High-precision segmented Tyre Building Drum machined to micron-level tolerances for consistent tyre carcass shaping.",
    metrics: [
      { label: "Tolerance", value: "Sub-micron" },
      { label: "Material", value: "Alloy Steel" },
      { label: "Traceability", value: "100% MTR" },
    ],
    tags: ["Tyre Building Drum", "CNC Precision", "MRF"],
    image: "/images/07-reel-assembly-unit.png",
    highlights: [
      "Segmented collapsible drum mechanism",
      "CNC precision-machined alloy steel",
      "Full material testing and calibration",
    ],
  },
  {
    id: "proj-8",
    title: "8. Polymer Shredder",
    client: "Industrial & Tyre Plants",
    category: "Special Purpose Machine (SPM)",
    completionYear: "2024",
    description: "Heavy-duty Polymer Shredder engineered for high-torque size reduction of rubber and industrial polymer waste.",
    metrics: [
      { label: "Torque", value: "Heavy Duty" },
      { label: "Safety", value: "Guarded" },
      { label: "Throughput", value: "Continuous" },
    ],
    tags: ["Polymer Shredder", "SPM", "Recycling"],
    image: "/images/09-polymer-shredder.png",
    highlights: [
      "High-torque belt and gear drive system",
      "Hardened alloy cutting blades",
      "Integrated discharge chute",
    ],
  },
  {
    id: "proj-9",
    title: "Conveyors",
    client: "Manufacturing & Packaging Plants",
    category: "Material Handling",
    completionYear: "2024",
    description: "All types of industrial roller and belt conveyors custom-built for automated assembly lines and heavy material transfer.",
    metrics: [
      { label: "Types", value: "Roller & Belt" },
      { label: "Drive", value: "Geared Motor" },
      { label: "Custom", value: "100% Tailored" },
    ],
    tags: ["Conveyors", "Material Handling", "Automation"],
    image: "/images/10-roller-conveyors.png",
    highlights: [
      "Precision-aligned steel rollers",
      "Ventilated motor enclosures",
      "Modular lengths and load capacities",
    ],
  },
  {
    id: "proj-10",
    title: "Surge Conveyor",
    client: "Automotive & Tyre Plants",
    category: "Material Handling",
    completionYear: "2024",
    description: "Specialized Surge Conveyor modules designed for controlled accumulation and synchronized material flow in tyre manufacturing lines.",
    metrics: [
      { label: "Flow", value: "Accumulation" },
      { label: "Frame", value: "Heavy Steel" },
      { label: "Integration", value: "Turn-key" },
    ],
    tags: ["Surge Conveyor", "Tyre Line", "Material Handling"],
    image: "/images/11-surge-conveyor.png",
    highlights: [
      "Chevron guide rails for centered tracking",
      "Multi-zone accumulation capability",
      "Built for 24/7 industrial operation",
    ],
  },
];

export const COMPANY_ALBUM: AlbumItem[] = [
  {
    id: "alb-signboard",
    title: "Our Signboard & Factory Premises",
    category: "Signboard",
    description: "Official registered signage at our Madhavaram Milk Colony, Chennai engineering facility showcasing VVK Industries Pvt Ltd heritage.",
    image: "/images/hero-building.jpg",
    badge: "Official Signage",
  },
  {
    id: "alb-infra-1",
    title: "Heavy Industrial Infrastructure Facilities",
    category: "Infrastructure",
    description: "Equipped with overhead gantry cranes, pneumatic air ring mains, and dedicated fabrication bays for machine building.",
    image: "https://images.pexels.com/photos/10166802/pexels-photo-10166802.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Infrastructure",
  },
  {
    id: "alb-entrance",
    title: "Our Factory Entrance & Reception Image",
    category: "Entrance",
    description: "Architectural front entrance and administrative office in No. 76/2, Padavettamman Koil Street, K.K. Thazhai, Madhavaram Milk Colony, Chennai.",
    image: "/images/about-building.jpg",
    badge: "Entrance",
  },
  {
    id: "alb-mfg-1",
    title: "Manufacturing Facilities & CNC Bays",
    category: "Manufacturing",
    description: "Multi-axis vertical machining centres (VMC), horizontal boring, precision turning, and surface grinding machinery.",
    image: "https://images.pexels.com/photos/32845679/pexels-photo-32845679.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Manufacturing",
  },
  {
    id: "alb-srv-1",
    title: "Our Service Engineers & Field Fleet",
    category: "Service",
    description: "Mobile field maintenance vans and logistics vehicles providing rapid on-site repair support across industrial belts.",
    image: "/images/service-truck.jpg",
    badge: "Service Fleet",
  },
  {
    id: "alb-img-1",
    title: "Automotive Tyre Machine Calibration Chamber",
    category: "Images",
    description: "Detailed calibration and run-out inspection testing for tyre building drums and safety chucks prior to dispatch.",
    image: "https://images.pexels.com/photos/9242211/pexels-photo-9242211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Testing & QA",
  },
  {
    id: "alb-img-2",
    title: "Lithium Ion Battery Pack Assembly Bench",
    category: "Images",
    description: "Cleanroom battery module assembly station with computerized spot resistance soldering and BMS testers for Enzolt and LiFePO4 series.",
    image: "https://images.pexels.com/photos/18471453/pexels-photo-18471453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    badge: "Battery Lab",
  },
  {
    id: "alb-vid-1",
    title: "Video Tour: CNC Milling & SPM Run-Off Test",
    category: "Videos",
    description: "Full video documentation of tyre band building cycle trial run and high-speed safety chuck spinning tests.",
    image: "/images/project-hero.jpg",
    videoUrl: "https://www.youtube.com",
    badge: "Video Documentation",
  },
];

export const FAQS_LIST = [
  {
    q: "Do you provide custom machine solutions?",
    a: "Yes, every solution can be customized to your exact production requirements. Our in-house design team collaborates directly with your engineering leads from 3D CAD modeling through to final on-floor commissioning.",
  },
  {
    q: "Do you offer installation & on-site commissioning services?",
    a: "Yes, our certified field engineers provide complete mechanical erection, laser alignment, electrical hook-up, PLC programming, safety check verification, and test trials at your factory premises.",
  },
  {
    q: "Is after-sales support and spare parts available?",
    a: "Absolutely. We stock replacement parts, precision shafts, and chuck inserts at our Chennai plant. We provide rapid technician dispatch across Tamil Nadu and pan-India.",
  },
  {
    q: "Can you serve large-scale and tier-1 industrial tyre manufacturers?",
    a: "Yes, operating since 1984, we have been an approved supplier to industry leaders including MRF Tyres, Apollo Tyres, and Chevron Oronite.",
  },
  {
    q: "What certifications, quality protocols, and traceability do you maintain?",
    a: "All instruments, gauges, jigs, and CNC machines are regularly calibrated. Standard quality practices include detailed material test reports (MTR), heat treatment validation, and sub-micron dimensional inspection.",
  },
];

export const REVIEWS_LIST = [
  {
    author: "Ragu",
    location: "Kancheepuram, Tamil Nadu",
    date: "07-June-2024",
    product: "Electric Scooter Batteries / Lithium Packs",
    rating: 5,
    comment: "Excellent battery build quality and outstanding BMS thermal performance. The team delivered ahead of schedule with complete testing documentation.",
  },
  {
    author: "Gvr Enterprises",
    location: "Chennai, Tamil Nadu",
    date: "25-December-2023",
    product: "Clay Brick Making Machine & SPM Tooling",
    rating: 4.5,
    comment: "Very durable build quality and precision welded components. Machine has been running in double shifts without any hydraulic failure.",
  },
  {
    author: "K. Ramanathan (Plant Head)",
    location: "Sriperumbudur, Tamil Nadu",
    date: "14-March-2024",
    product: "Band Building Machine Overhaul & Chucks",
    rating: 5,
    comment: "VVK Industries has supplied our tyre manufacturing lines for over a decade. Their engineering expertise and turnaround for maintenance is unmatched.",
  },
];
