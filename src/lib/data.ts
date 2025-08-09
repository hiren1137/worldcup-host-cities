import { City, Category, Business, SEOData, BreadcrumbItem, JsonLdData } from './types';
import citiesData from '@/data/cities.json';
import categoriesData from '@/data/categories.json';
import businessesData from '@/data/businesses.json';

export const cities: City[] = citiesData;
export const categories: Category[] = categoriesData;
export const businesses: Business[] = businessesData;

export function getCityBySlug(slug: string): City | undefined {
  return cities.find(city => city.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(category => category.slug === slug);
}

export function getBusinessBySlug(slug: string): Business | undefined {
  return businesses.find(business => business.slug === slug);
}

export function getBusinessesByCity(citySlug: string): Business[] {
  return businesses.filter(business => business.city === citySlug);
}

export function getBusinessesByCategory(categorySlug: string): Business[] {
  return businesses.filter(business => business.category === categorySlug);
}

export function getBusinessesByCityAndCategory(citySlug: string, categorySlug: string): Business[] {
  return businesses.filter(
    business => business.city === citySlug && business.category === categorySlug
  );
}

export function generateSEOData({
  title,
  description,
  path,
  keywords = []
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): SEOData {
  const baseUrl = 'https://worldcuphostcities.com';
  
  return {
    title: `${title} | World Cup Host Cities 2026`,
    description,
    canonical: `${baseUrl}${path}`,
    keywords: [...keywords, 'World Cup 2026', 'FIFA', 'host cities', 'soccer', 'football'],
    openGraph: {
      title,
      description,
      type: 'website'
    }
  };
}

export function generateBreadcrumbs(
  city?: City,
  category?: Category,
  business?: Business
): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'World Cup Host Cities', href: '/' }
  ];

  if (city) {
    breadcrumbs.push({ name: city.name, href: `/${city.slug}` });
  }

  if (category && city) {
    breadcrumbs.push({ name: category.name, href: `/${city.slug}/${category.slug}` });
  }

  if (business && city && category) {
    breadcrumbs.push({ 
      name: business.name, 
      href: `/${city.slug}/${category.slug}/${business.slug}` 
    });
  }

  return breadcrumbs;
}

export function generateBusinessJsonLd(business: Business, city: City): JsonLdData {
  return {
    "@context": "https://schema.org/",
    "@type": ["LocalBusiness", "TouristAttraction", "Place"],
    "name": business.name,
    "description": business.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": business.address.split(',')[0],
      "addressLocality": city.name,
      "addressRegion": getRegionFromCity(city.name),
      "addressCountry": getCountryFromCity(city.name)
    },
    "image": business.image,
    "telephone": business.phone,
    "url": business.website,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": business.rating,
      "reviewCount": Math.floor(Math.random() * 500) + 50 // Mock review count
    }
  };
}

export function generateCityJsonLd(city: City): JsonLdData {
  return {
    "@context": "https://schema.org/",
    "@type": ["City", "TouristDestination", "Place"],
    "name": city.name,
    "description": `${city.name} - Official FIFA World Cup 2026 host city featuring ${city.stadium} with ${city.capacity.toLocaleString()} capacity.`,
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": getCityCoordinates(city.slug).lat,
      "longitude": getCityCoordinates(city.slug).lng
    }
  };
}

function getRegionFromCity(cityName: string): string {
  const regions: { [key: string]: string } = {
    'Atlanta': 'GA',
    'Boston': 'MA',
    'Dallas': 'TX',
    'Houston': 'TX',
    'Kansas City': 'MO',
    'Los Angeles': 'CA',
    'Miami': 'FL',
    'New York/New Jersey': 'NY',
    'Philadelphia': 'PA',
    'San Francisco Bay Area': 'CA',
    'Seattle': 'WA',
    'Toronto': 'ON',
    'Vancouver': 'BC',
    'Guadalajara': 'JA',
    'Mexico City': 'MX',
    'Monterrey': 'NL'
  };
  return regions[cityName] || '';
}

function getCountryFromCity(cityName: string): string {
  const countries: { [key: string]: string } = {
    'Toronto': 'CA',
    'Vancouver': 'CA',
    'Guadalajara': 'MX',
    'Mexico City': 'MX',
    'Monterrey': 'MX'
  };
  return countries[cityName] || 'US';
}

function getCityCoordinates(citySlug: string): { lat: string; lng: string } {
  const coordinates: { [key: string]: { lat: string; lng: string } } = {
    'atlanta': { lat: '33.7490', lng: '-84.3880' },
    'boston': { lat: '42.3601', lng: '-71.0589' },
    'dallas': { lat: '32.7767', lng: '-96.7970' },
    'houston': { lat: '29.7604', lng: '-95.3698' },
    'kansas-city': { lat: '39.0997', lng: '-94.5786' },
    'los-angeles': { lat: '34.0522', lng: '-118.2437' },
    'miami': { lat: '25.7617', lng: '-80.1918' },
    'new-york-new-jersey': { lat: '40.7128', lng: '-74.0060' },
    'philadelphia': { lat: '39.9526', lng: '-75.1652' },
    'san-francisco-bay-area': { lat: '37.7749', lng: '-122.4194' },
    'seattle': { lat: '47.6062', lng: '-122.3321' },
    'toronto': { lat: '43.6532', lng: '-79.3832' },
    'vancouver': { lat: '49.2827', lng: '-123.1207' },
    'guadalajara': { lat: '20.6597', lng: '-103.3496' },
    'mexico-city': { lat: '19.4326', lng: '-99.1332' },
    'monterrey': { lat: '25.6866', lng: '-100.3161' }
  };
  return coordinates[citySlug] || { lat: '0', lng: '0' };
}