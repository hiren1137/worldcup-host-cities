export interface City {
  name: string;
  slug: string;
  stadium: string;
  capacity: number;
}

export interface Category {
  name: string;
  slug: string;
}

export interface Business {
  name: string;
  slug: string;
  category: string;
  city: string;
  stadium: string;
  address: string;
  description: string;
  image: string;
  phone: string;
  website: string;
  rating: number;
  priceRange: string;
}

export interface SEOData {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string[];
  openGraph?: {
    title: string;
    description: string;
    image?: string;
    type: string;
  };
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface JsonLdData {
  "@context": string;
  "@type": string | string[];
  name: string;
  description?: string;
  address?: {
    "@type": string;
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
  };
  geo?: {
    "@type": string;
    latitude?: string;
    longitude?: string;
  };
  image?: string;
  telephone?: string;
  url?: string;
  aggregateRating?: {
    "@type": string;
    ratingValue: number;
    reviewCount?: number;
  };
}