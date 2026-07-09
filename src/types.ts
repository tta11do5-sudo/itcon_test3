export interface CompanyHistory {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface Product {
  id: string;
  category: 'redundancy' | 'doc_central' | 'storage' | 'server';
  name: string;
  title: string;
  summary: string;
  description: string;
  features: string[];
  imageUrl: string;
}

export interface BoardPost {
  id: string;
  boardType: 'notice' | 'customer' | 'inquiry';
  title: string;
  content: string;
  author: string;
  createdAt: string;
  status?: 'pending' | 'answered'; // For inquiries
  answer?: string; // Admin's answer to inquiry
  isPrivate?: boolean;
}

export interface SiteConfig {
  logoText: string;
  primaryColor: string; // hex
  pointColor: string; // hex
  fontFamily: 'sans' | 'display' | 'mono';
  
  // Hero section
  heroTitle: string;
  heroSub: string;
  heroBadge: string;
  
  // About section
  aboutTitle: string;
  aboutSub: string;
  aboutContent: string;
  ceoGreeting: string;
  
  // SEO Config
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogImage: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  title: string;
  content: string;
  isPrivate: boolean;
  productCategory: string;
}

export interface UserAccount {
  email: string;
  name: string;
  company: string;
  phone: string;
}
