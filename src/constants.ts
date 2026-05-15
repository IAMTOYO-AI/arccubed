import { Project, Service, Product } from './types';

export const SERVICES: Service[] = [
  {
    id: 'hvac',
    title: 'HVAC Solutions',
    description: 'Expert installation, maintenance, and repair of heating, ventilation, and air conditioning systems.',
    longDescription: 'At Arccubed Concept, we provide end-to-end HVAC solutions tailored for residential, commercial, and industrial needs. Our engineers focus on energy efficiency, air quality, and sustainable cooling technologies to ensure maximum comfort with minimum environmental impact.',
    icon: 'Wind',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Central Cooling Systems (VRF/VRV)',
      'Precision Air Conditioning for Data Centers',
      'Industrial Ventilation & Extraction',
      'Preventive Maintenance Contracts',
      'Ducting Design & Implementation'
    ]
  },
  {
    id: 'electrical',
    title: 'Electrical Engineering',
    description: 'Comprehensive electrical works including wiring, lighting design, and power distribution.',
    longDescription: 'Our electrical division handles complex power infrastructure projects. From high-voltage distribution in industrial plants to intricate lighting design in luxury residential estates, we ensure safety, reliability, and modern efficiency in every wire we lay.',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1200',
    features: [
      'High & Low Voltage Installations',
      'Industrial Control Panels & Automation',
      'Energy Management Systems',
      'Generator & UPS Backup Solutions',
      'Electrical Safety Audits & Certification'
    ]
  },
  {
    id: 'plumbing',
    title: 'Plumbing Systems',
    description: 'Professional plumbing services covering water supply, drainage, and industrial piping.',
    longDescription: 'We deliver sophisticated water management and plumbing systems. Our expertise extends to solar water heating, advanced filtration systems, and large-scale industrial piping, all designed to meet the highest sanitary and durability standards.',
    icon: 'Droplets',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Industrial & Domestic Water Supply',
      'Solar & Central Water Heating',
      'Water Treatment & Reverse Osmosis',
      'Sewage & Drainage Systems',
      'Fire Sprinkler Systems'
    ]
  },
  {
    id: 'alarms',
    title: 'Alarm & Security',
    description: 'Advanced surveillance systems, fire alarms, and smart access control installations.',
    longDescription: 'Arccubed Concept provides integrated security solutions that protect what matters most. We combine high-definition surveillance with AI-driven intrusion detection and centralized access control to create a seamless safety network for your property.',
    icon: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1200',
    features: [
      'IP Surveillance (CCTV) Networks',
      'Bio-metric & Smart Access Control',
      'Addressable Fire Alarm Systems',
      'Intrusion Detection & Perimeter Guarding',
      'Integrated Security Management Software'
    ]
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'prj1',
    title: 'Skyline Corporate Tower',
    category: 'HVAC',
    description: 'Full-scale central air conditioning system installation for a 20-story commercial building.',
    longDescription: 'A flagship project involving the design and implementation of a centralized Chilled Water System. We installed 24 Industrial VRF units and integrated a building management system (BMS) for optimized energy consumption.',
    image: 'https://picsum.photos/seed/hvac1/1200/800',
    gallery: [
      'https://picsum.photos/seed/hvac_gal1/800/600',
      'https://picsum.photos/seed/hvac_gal2/800/600',
      'https://picsum.photos/seed/hvac_gal3/800/600'
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder video
    location: 'Victoria Island, Lagos',
    year: '2023',
    client: 'Skyline Development Group',
    keyFeatures: ['Smart VRF Technology', '30% Energy Reduction', 'Noise-Suppressed Outdoor Units']
  },
  {
    id: 'prj2',
    title: 'SafeGuard Residential Estate',
    category: 'Alarm Systems',
    description: 'Integrated smart security and surveillance network for a premium gated community.',
    longDescription: 'Comprehensive security overhaul for a 50-unit luxury estate. Featuring AI-powered perimeter detection, 24/7 central monitoring station setup, and biometric access control for all residents.',
    image: 'https://picsum.photos/seed/security1/1200/800',
    gallery: [
      'https://picsum.photos/seed/sec_gal1/800/600',
      'https://picsum.photos/seed/sec_gal2/800/600'
    ],
    location: 'Lekki Phase 1, Lagos',
    year: '2024',
    client: 'SafeGuard Estates Ltd',
    keyFeatures: ['AI Facial Recognition', 'Perimeter Thermal Imaging', 'App-Controlled Entry']
  },
  {
    id: 'prj3',
    title: 'Apex Industrial Hub',
    category: 'Electrical',
    description: 'Industrial power distribution and backup system setup for a manufacturing plant.',
    longDescription: 'Strategic electrical engineering for heavy machinery operations. We installed 3x 1000kVA Transformers, full panel wiring, and an automated synchronizing panel for generator backup.',
    image: 'https://picsum.photos/seed/electrical1/1200/800',
    gallery: [
      'https://picsum.photos/seed/elec_gal1/800/600',
      'https://picsum.photos/seed/elec_gal2/800/600'
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder video
    location: 'Ikeja, Lagos',
    year: '2022',
    client: 'Apex Global Industries',
    keyFeatures: ['Load Balancing', 'Automated Changeover', 'Industrial-Grade Cabling']
  },
  {
    id: 'prj4',
    title: 'Waterside Luxury Apartments',
    category: 'Plumbing',
    description: 'Advanced sanitary and water treatment system installation for luxury living.',
    longDescription: 'High-end plumbing installation featuring central solar water heating, reverse osmosis water treatment plants, and premium concealed drainage systems for 48 luxury units.',
    image: 'https://picsum.photos/seed/plumbing1/1200/800',
    gallery: [
      'https://picsum.photos/seed/plum_gal1/800/600',
      'https://picsum.photos/seed/plum_gal2/800/600'
    ],
    location: 'Banana Island, Lagos',
    year: '2023',
    client: 'Banana Island Properties',
    keyFeatures: ['Solar Water Heating', 'RO Water Purification', 'PEX Piping Systems']
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ac1',
    name: 'Arctic Frost V3',
    brand: 'Arccubed Elite',
    type: 'Split Unit',
    price: '₦285,000',
    image: 'https://images.unsplash.com/photo-1591189819320-2c16f01f278c?auto=format&fit=crop&q=80&w=800',
    features: ['Inverter Technology', 'Energy Efficient', 'Silent Mode', 'Smart App Control'],
  },
  {
    id: 'ac2',
    name: 'Breezeway Pro',
    brand: 'Arccubed Elite',
    type: 'Floor Standing',
    price: '₦450,000',
    image: 'https://images.unsplash.com/photo-1631541490161-fb96120ef77c?auto=format&fit=crop&q=80&w=800',
    features: ['High Capacity', 'Turbo Cooling', 'Anti-Bacterial Filter', 'LED Display'],
  },
  {
    id: 'ac3',
    name: 'Compact Cool Mini',
    brand: 'Arccubed Elite',
    type: 'Window Unit',
    price: '₦125,000',
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800',
    features: ['Space Saving', 'Easy Installation', 'Adjustable Fan Speed'],
  },
  {
    id: 'ac4',
    name: 'Industrial Titan',
    brand: 'Arccubed Elite',
    type: 'Cassette Unit',
    price: '₦620,000',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800',
    features: ['360° Airflow', 'BMS Integration', 'Dehumidifier Mode'],
  },
  {
    id: 'ac5',
    name: 'DuctMaster 5000',
    brand: 'Arccubed Elite',
    type: 'Ducted System',
    price: '₦1,200,000',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800',
    features: ['Invisible Installation', 'Zoned Control', 'Ultra Powerful'],
  },
];
