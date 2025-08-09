import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Business } from '@/lib/types';
import AuthorityBadge from './AuthorityBadge';

interface BusinessCardProps {
  business: Business;
  className?: string;
  showFullDetails?: boolean;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ 
  business, 
  className = '',
  showFullDetails = false 
}) => {
  const getPriceRangeDisplay = (priceRange: string) => {
    const ranges = {
      '$': { text: 'Budget-friendly', color: 'text-green-600', bg: 'bg-green-50' },
      '$$': { text: 'Moderate', color: 'text-blue-600', bg: 'bg-blue-50' },
      '$$$': { text: 'Upscale', color: 'text-purple-600', bg: 'bg-purple-50' },
      '$$$$': { text: 'Premium', color: 'text-red-600', bg: 'bg-red-50' }
    };
    return ranges[priceRange as keyof typeof ranges] || ranges['$$'];
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      restaurants: 'bg-red-100 text-red-800',
      hotels: 'bg-blue-100 text-blue-800',
      activities: 'bg-green-100 text-green-800',
      transportation: 'bg-purple-100 text-purple-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const priceInfo = getPriceRangeDisplay(business.priceRange);
  const categoryColor = getCategoryColor(business.category);

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'} star-rating`}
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
    ));
  };

  return (
    <Link href={`/${business.city}/${business.category}/${business.slug}`} className="block group">
      <article 
        className={`
          bg-white rounded-2xl overflow-hidden 
          shadow-card hover:shadow-card-elevated
          card-hover border border-gray-100
          ${className}
        `}
        itemScope
        itemType="https://schema.org/LocalBusiness"
      >
        <div className="relative aspect-w-16 aspect-h-9 overflow-hidden">
          <Image
            src={`/images/businesses/${business.image}`}
            alt={`${business.name} - ${business.description}`}
            width={400}
            height={250}
            className="object-cover w-full h-48 transition-transform duration-500 group-hover:scale-110"
            itemProp="image"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <AuthorityBadge size="sm" variant="excellence" />
          </div>
          <div className="absolute top-3 right-3">
            <div className={`px-2 py-1 rounded-full text-xs font-semibold ${priceInfo.bg} ${priceInfo.color}`}>
              {business.priceRange}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 
                className="text-lg font-bold text-black group-hover:text-primary-600 transition-colors duration-200 mb-1"
                itemProp="name"
              >
                {business.name}
              </h3>
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex items-center">
                  {renderStars(business.rating)}
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {business.rating}
                </span>
                <span className="text-sm text-slate-600">
                  ({Math.floor(Math.random() * 500) + 50} reviews)
                </span>
              </div>
            </div>
          </div>

          <p 
            className="text-slate-700 text-sm mb-4 leading-relaxed line-clamp-2"
            itemProp="description"
          >
            {business.description}
          </p>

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
              <span className="text-sm" itemProp="address">
                {business.address}
              </span>
            </div>

            {showFullDetails && (
              <>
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
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" 
                    />
                  </svg>
                  <span className="text-sm" itemProp="telephone">
                    {business.phone}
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
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                    />
                  </svg>
                  <a 
                    href={business.website} 
                    className="text-sm text-primary-600 hover:text-primary-700 transition-colors duration-200"
                    itemProp="url"
                  >
                    Visit Website
                  </a>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColor}`}>
                {business.category.charAt(0).toUpperCase() + business.category.slice(1)}
              </span>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priceInfo.bg} ${priceInfo.color}`}>
                {priceInfo.text}
              </span>
            </div>

            <div className="flex items-center text-primary-600 font-semibold text-sm group-hover:text-primary-700 transition-colors duration-200">
              <span>View Details</span>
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

        <meta itemProp="priceRange" content={business.priceRange} />
        <div itemProp="aggregateRating" itemScope itemType="https://schema.org/AggregateRating">
          <meta itemProp="ratingValue" content={business.rating.toString()} />
          <meta itemProp="reviewCount" content={String(Math.floor(Math.random() * 500) + 50)} />
        </div>
      </article>
    </Link>
  );
};

export default BusinessCard;