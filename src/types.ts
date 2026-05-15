export interface Project {
  id: string;
  title: string;
  category: 'HVAC' | 'Electrical' | 'Plumbing' | 'Alarm Systems';
  description: string;
  longDescription?: string;
  image: string;
  gallery?: string[];
  videoUrl?: string;
  location: string;
  year: string;
  client?: string;
  keyFeatures?: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  icon: string;
  image?: string;
  features?: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  type: string;
  price: string;
  image: string;
  features: string[];
}
