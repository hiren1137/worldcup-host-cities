import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { City } from '@/lib/types';
import AuthorityBadge from './AuthorityBadge';

interface CityCardProps {
  city: City;
  className?: string;
}

const CityCard: React.FC<CityCardProps> = ({ city, className = '' }) => {
  const getCountryFlag = (cityName: string) => {
    if (cityName.includes('Toronto') || cityName.includes('Vancouver')) return '🇨🇦';
    if (cityName.includes('Guadalajara') || cityName.includes('Mexico') || cityName.includes('Monterrey')) return '🇲🇽';
    return '🇺🇸';
  };

  const getCityImageUrl = (slug: string) => {
    return `/images/cities/${slug}-world-cup-2026-host-city.jpg`;
  };

  return (
    <Link href={`/${city.slug}`} className="block group">
      <article 
        className={`
          bg-white rounded-2xl overflow-hidden 
          shadow-card hover:shadow-card-elevated
          card-hover border border-gray-100
          h-[420px] flex flex-col
          ${className}
        `}
        itemScope
        itemType="https://schema.org/TouristDestination"
      >
        <div className="relative aspect-w-16 aspect-h-9 overflow-hidden">
          <Image
            src={getCityImageUrl(city.slug)}
            alt={`${city.name} - FIFA World Cup 2026 host city featuring ${city.stadium}`}
            width={400}
            height={225}
            className="object-cover w-full h-48 transition-transform duration-500 group-hover:scale-110"
            itemProp="image"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <AuthorityBadge size="sm" variant="certified" />
          </div>
          <div className="absolute bottom-3 right-3">
            <span className="text-2xl" role="img" aria-label="Country flag">
              {getCountryFlag(city.name)}
            </span>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-start justify-between mb-3">
              <h2 
                className="text-xl font-bold text-slate-900 group-hover:text-primary-600 transition-colors duration-200"
                itemProp="name"
              >
                {city.name}
              </h2>
              <div className="flex items-center space-x-1 text-accent-500">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 star-rating"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z"
                      clipRule="evenodd"
                    />
                  </svg>
                ))}
              </div>
            </div>

            <div className="space-y-2 mb-4">
            <div className="flex items-center text-slate-700">
              <svg 
                className="w-4 h-4 mr-2 text-primary-500" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" 
                />
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" 
                />
              </svg>
              <span className="text-sm font-medium" itemProp="address">
                {city.stadium}
              </span>
            </div>

            <div className="flex items-center text-slate-700">
              <svg 
                className="w-4 h-4 mr-2 text-primary-500" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" 
                />
              </svg>
              <span className="text-sm">
                {city.capacity.toLocaleString()} capacity
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                FIFA 2026
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent-100 text-accent-800">
                Host City
              </span>
            </div>

            <div className="flex items-center text-primary-600 font-semibold text-sm group-hover:text-primary-700 transition-colors duration-200">
              <span>Explore</span>
              <svg
                className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>
        </div>

        <meta itemProp="description" content={`${city.name} - Official FIFA World Cup 2026 host city featuring ${city.stadium}.`} />
      </article>
    </Link>
  );
};

export default CityCard;