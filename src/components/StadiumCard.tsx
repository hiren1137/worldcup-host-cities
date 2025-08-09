import React from 'react';
import Image from 'next/image';
import { City } from '@/lib/types';
import AuthorityBadge from './AuthorityBadge';

interface StadiumCardProps {
  city: City;
  className?: string;
  showFullDetails?: boolean;
}

const StadiumCard: React.FC<StadiumCardProps> = ({ 
  city, 
  className = '',
  showFullDetails = false 
}) => {
  const getStadiumImageUrl = (slug: string) => {
    return `/images/stadiums/${slug}-stadium-world-cup-2026.jpg`;
  };

  const getCapacityCategory = (capacity: number) => {
    if (capacity >= 80000) return { label: 'Mega Stadium', color: 'text-red-600' };
    if (capacity >= 70000) return { label: 'Large Stadium', color: 'text-orange-600' };
    if (capacity >= 60000) return { label: 'Medium Stadium', color: 'text-yellow-600' };
    return { label: 'Compact Stadium', color: 'text-green-600' };
  };

  const capacityInfo = getCapacityCategory(city.capacity);

  return (
    <article 
      className={`
        bg-white rounded-2xl overflow-hidden 
        shadow-card hover:shadow-card-elevated
        card-hover border border-gray-100
        ${className}
      `}
      itemScope
      itemType="https://schema.org/StadiumOrArena"
    >
      <div className="relative aspect-w-16 aspect-h-9 overflow-hidden">
        <Image
          src={getStadiumImageUrl(city.slug)}
          alt={`${city.stadium} - FIFA World Cup 2026 stadium in ${city.name}`}
          width={600}
          height={400}
          className="object-cover w-full h-64 transition-transform duration-500 hover:scale-105"
          itemProp="image"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        <div className="absolute top-4 left-4">
          <AuthorityBadge size="sm" variant="verified" />
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 
            className="text-2xl font-bold text-white mb-1"
            itemProp="name"
          >
            {city.stadium}
          </h3>
          <p className="text-white/90 text-sm">
            {city.name} • FIFA World Cup 2026
          </p>
        </div>
      </div>

      <div className="p-6">
        {showFullDetails && (
          <div className="mb-4">
            <p className="text-slate-700 text-sm leading-relaxed">
              Experience the excitement of FIFA World Cup 2026 at {city.stadium}, 
              one of the premier venues hosting international football&apos;s biggest tournament.
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-4 bg-primary-50 rounded-xl">
            <div className="text-2xl font-bold text-primary-600">
              {city.capacity.toLocaleString()}
            </div>
            <div className="text-sm text-slate-700 mt-1">
              Seating Capacity
            </div>
          </div>

          <div className="text-center p-4 bg-accent-50 rounded-xl">
            <div className={`text-lg font-semibold ${capacityInfo.color}`}>
              {capacityInfo.label}
            </div>
            <div className="text-sm text-slate-700 mt-1">
              Stadium Category
            </div>
          </div>
        </div>

        {showFullDetails && (
          <div className="space-y-3 mb-6">
            <div className="flex items-center text-gray-900">
              <svg 
                className="w-5 h-5 mr-3 text-primary-500" 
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
              </svg>
              <span itemProp="address">{city.name}</span>
            </div>

            <div className="flex items-center text-gray-900">
              <svg 
                className="w-5 h-5 mr-3 text-primary-500" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a2 2 0 012 2v1l-3 4v4a1 1 0 01-1 1H9a1 1 0 01-1-1v-4l-3-4V9a2 2 0 012-2h3z" 
                />
              </svg>
              <span>FIFA World Cup 2026 Venue</span>
            </div>

            <div className="flex items-center text-gray-900">
              <svg 
                className="w-5 h-5 mr-3 text-primary-500" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
              <span>Match Schedule Available 2025</span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
            Official FIFA Venue
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent-100 text-accent-800">
            World Cup 2026
          </span>
          {city.capacity >= 80000 && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              Premium Venue
            </span>
          )}
        </div>

        {showFullDetails && (
          <div className="flex space-x-3">
            <button className="flex-1 btn-primary text-white px-4 py-2 rounded-xl font-semibold text-sm">
              View Stadium Tours
            </button>
            <button className="flex-1 btn-accent text-white px-4 py-2 rounded-xl font-semibold text-sm">
              Ticket Information
            </button>
          </div>
        )}
      </div>

      <meta itemProp="description" content={`${city.stadium} - Official FIFA World Cup 2026 venue in ${city.name} with ${city.capacity.toLocaleString()} seating capacity.`} />
    </article>
  );
};

export default StadiumCard;